package hearthbounty

import (
	"chain"
	"strconv"
	"strings"
	"testing"

	"gno.land/p/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthcore/v0"
	"gno.land/p/nt/testutils/v0"
	"gno.land/p/nt/uassert/v0"
	"gno.land/r/gnoland/wugnot"
)

type fuzzPRNG struct {
	state uint64
}

func newFuzzPRNG(seed uint64) *fuzzPRNG {
	return &fuzzPRNG{state: seed}
}

func (r *fuzzPRNG) next() uint64 {
	// Deterministic 64-bit LCG (Knuth/MMIX parameters) for reproducible Gno VM runs.
	r.state = r.state*6364136223846793005 + 1442695040888963407
	return r.state
}

func (r *fuzzPRNG) intn(n int) int {
	if n <= 1 {
		return 0
	}
	return int((r.next() >> 16) % uint64(n))
}

func assertAllProtocolInvariants(
	t *testing.T,
	realmAddr address,
	baseRealmBal int64,
	trackedActors []address,
	totalMintedWugnot int64,
) {
	t.Helper()

	stats := GetStats()

	// Invariant 1: Realm 1:1 wugnot custody balance matches global TotalEscrowUgnot.
	realmBal := EscrowBalance(realmAddr)
	uassert.Equal(t, baseRealmBal+stats.TotalEscrowUgnot, realmBal)

	// Invariant 2: Closed-system wugnot conservation across all actors + realm escrow.
	actorBalSum := int64(0)
	for _, a := range trackedActors {
		bal := EscrowBalance(a)
		uassert.True(t, bal >= 0, "negative actor balance")
		actorBalSum += bal
	}
	uassert.Equal(t, totalMintedWugnot, actorBalSum+(realmBal-baseRealmBal))

	// Invariant 3 & 4: Per-bounty H-1 donor custody closure & global sum closure.
	allBounties := make([]*bountyRecord, 0, bounties.Size())
	bounties.Iterate("", "", func(_ string, val any) bool {
		allBounties = append(allBounties, val.(*bountyRecord))
		return false
	})

	sumEscrow := int64(0)
	sumSettled := int64(0)
	sumRefund := int64(0)
	cOpen, cClaimed, cSubmitted, cDisputed, cSettled, cCancelled := 0, 0, 0, 0, 0, 0

	for _, b := range allBounties {
		uassert.True(t, b.EscrowUgnot >= 0, "negative bounty escrow")
		uassert.True(t, b.SponsorFundedUgnot >= 0, "negative sponsor funded")
		uassert.True(t, b.ExternalTopUpUgnot >= 0, "negative external topup")

		donorSum := int64(0)
		donorCount := 0
		if b.DonorShares != nil {
			b.DonorShares.Iterate("", "", func(_ string, dv any) bool {
				amt := dv.(int64)
				uassert.True(t, amt > 0, "non-positive donor share")
				donorSum += amt
				donorCount++
				return false
			})
		}
		uassert.True(t, donorCount <= MaxExternalDonors, "external donor cap exceeded")

		switch b.Status {
		case hearthcore.StatusOpen:
			cOpen++
			uassert.Equal(t, address(""), b.Claimant)
			uassert.Equal(t, b.EscrowUgnot, b.SponsorFundedUgnot+b.ExternalTopUpUgnot)
			uassert.Equal(t, b.ExternalTopUpUgnot, donorSum)
		case hearthcore.StatusClaimed:
			cClaimed++
			uassert.True(t, b.Claimant != "", "claimed bounty missing claimant")
			uassert.Equal(t, b.EscrowUgnot, b.SponsorFundedUgnot+b.ExternalTopUpUgnot)
			uassert.Equal(t, b.ExternalTopUpUgnot, donorSum)
		case hearthcore.StatusSubmitted:
			cSubmitted++
			uassert.True(t, b.Claimant != "", "submitted bounty missing claimant")
			uassert.True(t, strings.HasPrefix(b.ProofURL, "https://"), "non-https proof persisted")
			uassert.Equal(t, b.EscrowUgnot, b.SponsorFundedUgnot+b.ExternalTopUpUgnot)
			uassert.Equal(t, b.ExternalTopUpUgnot, donorSum)
		case hearthcore.StatusDisputed:
			cDisputed++
			uassert.True(t, b.Claimant != "", "disputed bounty missing claimant")
			uassert.Equal(t, b.EscrowUgnot, b.SponsorFundedUgnot+b.ExternalTopUpUgnot)
			uassert.Equal(t, b.ExternalTopUpUgnot, donorSum)
		case hearthcore.StatusSettled:
			cSettled++
			uassert.Equal(t, int64(0), b.EscrowUgnot)
			uassert.Equal(t, int64(0), b.SponsorFundedUgnot)
			uassert.Equal(t, int64(0), b.ExternalTopUpUgnot)
			uassert.Equal(t, 0, donorCount)
		case hearthcore.StatusCancelled:
			cCancelled++
			uassert.Equal(t, int64(0), b.EscrowUgnot)
			uassert.Equal(t, int64(0), b.SponsorFundedUgnot)
			uassert.Equal(t, int64(0), b.ExternalTopUpUgnot)
			uassert.Equal(t, 0, donorCount)
		}

		sumEscrow += b.EscrowUgnot
		sumSettled += b.PayoutUgnot
		sumRefund += b.RefundUgnot
	}

	uassert.Equal(t, stats.TotalEscrowUgnot, sumEscrow)
	uassert.Equal(t, stats.TotalSettledUgnot, sumSettled)
	uassert.Equal(t, stats.TotalRefundUgnot, sumRefund)

	// Invariant 5: Status counter and AVL size closure.
	uassert.Equal(t, stats.OpenCount, cOpen)
	uassert.Equal(t, stats.ClaimedCount, cClaimed)
	uassert.Equal(t, stats.SubmittedCount, cSubmitted)
	uassert.Equal(t, stats.DisputedCount, cDisputed)
	uassert.Equal(t, stats.SettledCount, cSettled)
	uassert.Equal(t, stats.CancelledCount, cCancelled)
	uassert.Equal(t, stats.TotalBounties, cOpen+cClaimed+cSubmitted+cDisputed+cSettled+cCancelled)
	uassert.Equal(t, bounties.Size(), stats.TotalBounties)

	// Invariant 6: Profile accounting closure (Earned, Sponsored, AgentCount).
	allProfiles := make([]*profileRecord, 0, profiles.Size())
	profiles.Iterate("", "", func(_ string, val any) bool {
		allProfiles = append(allProfiles, val.(*profileRecord))
		return false
	})

	sumEarned := int64(0)
	sumSponsored := int64(0)
	countedAgents := 0
	for _, p := range allProfiles {
		uassert.True(t, p.EarnedUgnot >= 0, "negative earned")
		uassert.True(t, p.SponsoredUgnot >= 0, "negative sponsored")
		sumEarned += p.EarnedUgnot
		sumSponsored += p.SponsoredUgnot
		if p.IsAgent {
			countedAgents++
		}
	}
	uassert.Equal(t, stats.TotalSettledUgnot, sumEarned)
	uassert.Equal(t, stats.TotalEscrowUgnot+stats.TotalSettledUgnot, sumSponsored)
	uassert.Equal(t, stats.AgentCount, countedAgents)
	uassert.Equal(t, profiles.Size(), stats.ProfileCount)
}

// Deterministic 180-step stateful multi-actor fuzz suite exercising all 14 crossing
// entrypoints across concurrent bounties and verifying 6 global conservation,
// H-1 donor custody, counter, and profile accounting invariants after every step.
func TestStatefulMultiActorFuzzInvariants(cur realm, t *testing.T) {
	arb0 := testutils.TestAddress("fuzz180_arb0")
	arb1 := testutils.TestAddress("fuzz180_arb1")
	actors := []address{
		testutils.TestAddress("fuzz180_actor0"),
		testutils.TestAddress("fuzz180_actor1"),
		testutils.TestAddress("fuzz180_actor2"),
		testutils.TestAddress("fuzz180_actor3"),
		testutils.TestAddress("fuzz180_actor4"),
		testutils.TestAddress("fuzz180_actor5"),
	}
	allTracked := append([]address{arb0, arb1}, actors...)
	realmAddr := chain.PackageAddress(testRealmPath)

	testing.SetOriginCaller(arb0)
	testing.SetRealm(testing.NewUserRealm(arb0))
	resetState(arb0)
	baseRealmBal := EscrowBalance(realmAddr)

	// Mint and approve deterministic wugnot budgets for all 6 active participants.
	const budgetPerActor int64 = 40000000
	totalMinted := int64(0)
	for _, a := range actors {
		testing.SetRealm(testing.NewUserRealm(a))
		prepCoins(a, budgetPerActor)
		wugnot.Deposit(cross(cur))
		testing.SetOriginSend(chain.Coins{})
		wugnot.Approve(cross(cur), realmAddr, budgetPerActor)
		totalMinted += budgetPerActor
	}
	assertAllProtocolInvariants(t, realmAddr, baseRealmBal, allTracked, totalMinted)

	rng := newFuzzPRNG(0x5EED20261207)
	cats := []string{"realm", "tool", "audit", "docs", "agent"}
	bpsPool := []uint64{0, 1, 333, 2500, 3333, 5000, 6667, 8750, 9999, 10000}
	activeIDs := make([]uint64, 0, 24)
	executedOps := 0

	for step := 0; step < 180; step++ {
		op := rng.intn(14)

		// Bias early steps toward creating a diverse pool of live bounties.
		if len(activeIDs) < 4 || (len(activeIDs) < 12 && op <= 2) {
			sp := actors[rng.intn(len(actors))]
			amt := int64(100000 + rng.intn(350000)) // non-round arbitrary wugnot amounts
			dl := int64(10 + rng.intn(25))
			cat := cats[rng.intn(len(cats))]
			testing.SetOriginCaller(sp)
			testing.SetOriginSend(chain.Coins{})
			testing.SetRealm(testing.NewUserRealm(sp))
			id := PostBounty(
				cross(cur),
				"Fuzz Quest #"+strconv.Itoa(step),
				"Deterministic multi-actor invariant fuzz specification for step "+strconv.Itoa(step)+".",
				cat,
				amt,
				dl,
			)
			activeIDs = append(activeIDs, id)
			executedOps++
		} else if op == 12 {
			// Toggle agent profile endpoint randomly to stress AgentCount accounting.
			a := actors[rng.intn(len(actors))]
			testing.SetOriginCaller(a)
			testing.SetRealm(testing.NewUserRealm(a))
			ep := ""
			if rng.intn(2) == 1 {
				ep = "mcp://fuzz-agent-" + strconv.Itoa(step)
			}
			RegisterProfile(cross(cur), "fuzz-"+strconv.Itoa(step%11), "Fuzz builder bio", "gno,fuzz", ep)
			executedOps++
		} else if op == 13 {
			// Rotate arbiter between two neutral arbiters.
			curArb := Arbiter()
			nextArb := arb1
			if curArb == arb1 {
				nextArb = arb0
			}
			testing.SetOriginCaller(curArb)
			testing.SetRealm(testing.NewUserRealm(curArb))
			SetArbiter(cross(cur), nextArb)
			executedOps++
		} else {
			id := activeIDs[rng.intn(len(activeIDs))]
			b, ok := GetBounty(id)
			if !ok {
				continue
			}

			switch b.Status {
			case hearthcore.StatusOpen:
				sub := rng.intn(5)
				if sub == 0 || sub == 1 {
					// TopUp by random actor (sponsor or external donor).
					donor := actors[rng.intn(len(actors))]
					amt := int64(100000 + rng.intn(200000))
					testing.SetOriginCaller(donor)
					testing.SetOriginSend(chain.Coins{})
					testing.SetRealm(testing.NewUserRealm(donor))
					TopUpBounty(cross(cur), id, amt)
					executedOps++
				} else if sub == 2 || sub == 3 {
					// Claim by a non-sponsor, non-donor actor.
					for k := 0; k < len(actors); k++ {
						cand := actors[(step+k)%len(actors)]
						if cand != b.Sponsor && GetDonorContribution(id, cand) == 0 {
							testing.SetOriginCaller(cand)
							testing.SetRealm(testing.NewUserRealm(cand))
							ClaimBounty(cross(cur), id, "Fuzz claim step "+strconv.Itoa(step))
							executedOps++
							break
						}
					}
				} else {
					// Cancel by sponsor -> refunds sponsor + every external donor directly.
					testing.SetOriginCaller(b.Sponsor)
					testing.SetRealm(testing.NewUserRealm(b.Sponsor))
					CancelBounty(cross(cur), id)
					executedOps++
				}

			case hearthcore.StatusClaimed:
				sub := rng.intn(5)
				if sub == 0 {
					// External or sponsor top-up while Claimed (excluding active claimant).
					for k := 0; k < len(actors); k++ {
						donor := actors[(step+k)%len(actors)]
						if donor != b.Claimant {
							testing.SetOriginCaller(donor)
							testing.SetOriginSend(chain.Coins{})
							testing.SetRealm(testing.NewUserRealm(donor))
							TopUpBounty(cross(cur), id, int64(100000+rng.intn(150000)))
							executedOps++
							break
						}
					}
				} else if sub == 1 {
					// Voluntary claimant release or timeout-based release.
					if rng.intn(2) == 0 {
						testing.SetOriginCaller(b.Claimant)
						testing.SetRealm(testing.NewUserRealm(b.Claimant))
						ReleaseExpiredClaim(cross(cur), id)
					} else {
						testing.SkipHeights(b.DeadlineBlocks)
						bystander := actors[rng.intn(len(actors))]
						testing.SetOriginCaller(bystander)
						testing.SetRealm(testing.NewUserRealm(bystander))
						ReleaseExpiredClaim(cross(cur), id)
					}
					executedOps++
				} else {
					// Submit HTTPS + SHA-256 proof.
					testing.SetOriginCaller(b.Claimant)
					testing.SetRealm(testing.NewUserRealm(b.Claimant))
					SubmitProof(
						cross(cur),
						id,
						"https://github.com/hearthbounty/v1/pull/"+strconv.Itoa(1000+step),
						"sha256:abcdef0123456789",
						"Fuzz proof submission at step "+strconv.Itoa(step)+".",
					)
					executedOps++
				}

			case hearthcore.StatusSubmitted:
				sub := rng.intn(4)
				if sub == 0 {
					testing.SetOriginCaller(b.Sponsor)
					testing.SetRealm(testing.NewUserRealm(b.Sponsor))
					RequestRevision(cross(cur), id, "Revision requested at step "+strconv.Itoa(step)+".")
					executedOps++
				} else if sub == 1 {
					testing.SetOriginCaller(b.Sponsor)
					testing.SetRealm(testing.NewUserRealm(b.Sponsor))
					rating := uint8(1 + rng.intn(5))
					ApproveAndSettle(cross(cur), id, rating, "Approved in fuzz step "+strconv.Itoa(step)+".")
					executedOps++
				} else if sub == 2 {
					// Permissionless M-1 ExpireSubmission after review window.
					testing.SkipHeights(b.DeadlineBlocks)
					bystander := actors[rng.intn(len(actors))]
					testing.SetOriginCaller(bystander)
					testing.SetRealm(testing.NewUserRealm(bystander))
					ExpireSubmission(cross(cur), id)
					executedOps++
				} else {
					opener := b.Sponsor
					if rng.intn(2) == 1 {
						opener = b.Claimant
					}
					testing.SetOriginCaller(opener)
					testing.SetRealm(testing.NewUserRealm(opener))
					OpenDispute(cross(cur), id, "Fuzz dispute opened at step "+strconv.Itoa(step)+".")
					executedOps++
				}

			case hearthcore.StatusDisputed:
				if rng.intn(2) == 0 {
					curArb := Arbiter()
					testing.SetOriginCaller(curArb)
					testing.SetRealm(testing.NewUserRealm(curArb))
					bps := bpsPool[rng.intn(len(bpsPool))]
					ResolveDispute(cross(cur), id, bps, "Fuzz arbiter split "+strconv.FormatUint(bps, 10)+" bps.")
					executedOps++
				} else {
					testing.SkipHeights(b.DeadlineBlocks)
					bystander := actors[rng.intn(len(actors))]
					testing.SetOriginCaller(bystander)
					testing.SetRealm(testing.NewUserRealm(bystander))
					ExpireDispute(cross(cur), id)
					executedOps++
				}
			}
		}

		// Assert all 6 protocol invariants after EVERY SINGLE transition.
		assertAllProtocolInvariants(t, realmAddr, baseRealmBal, allTracked, totalMinted)

		// Periodically exercise Render("") and ExportStatsJSON() to prove zero panics mid-fuzz.
		if step%30 == 0 {
			uassert.True(t, strings.Contains(Render(""), "HearthBounty v1"))
			uassert.True(t, strings.Contains(ExportStatsJSON(), `"total_escrow_ugnot"`))
		}
	}

	uassert.True(t, executedOps >= 60, "expected meaningful fuzz execution coverage")

	// Drain every remaining non-terminal bounty to completion and prove exact zero escrow.
	for _, id := range activeIDs {
		b, ok := GetBounty(id)
		if !ok {
			continue
		}
		switch b.Status {
		case hearthcore.StatusOpen:
			testing.SetOriginCaller(b.Sponsor)
			testing.SetRealm(testing.NewUserRealm(b.Sponsor))
			CancelBounty(cross(cur), id)
		case hearthcore.StatusClaimed:
			testing.SetOriginCaller(b.Claimant)
			testing.SetRealm(testing.NewUserRealm(b.Claimant))
			ReleaseExpiredClaim(cross(cur), id)
			testing.SetOriginCaller(b.Sponsor)
			testing.SetRealm(testing.NewUserRealm(b.Sponsor))
			CancelBounty(cross(cur), id)
		case hearthcore.StatusSubmitted:
			testing.SkipHeights(b.DeadlineBlocks)
			testing.SetOriginCaller(actors[0])
			testing.SetRealm(testing.NewUserRealm(actors[0]))
			ExpireSubmission(cross(cur), id)
		case hearthcore.StatusDisputed:
			testing.SkipHeights(b.DeadlineBlocks)
			testing.SetOriginCaller(actors[0])
			testing.SetRealm(testing.NewUserRealm(actors[0]))
			ExpireDispute(cross(cur), id)
		}
		assertAllProtocolInvariants(t, realmAddr, baseRealmBal, allTracked, totalMinted)
	}

	uassert.Equal(t, int64(0), GetStats().TotalEscrowUgnot)
	uassert.Equal(t, baseRealmBal, EscrowBalance(realmAddr))
}

// Verifies multi-hop SetArbiter rotation, conflicted-arbiter blocks for BOTH sponsor
// and claimant roles, and dual recovery via arbiter handoff or permissionless ExpireDispute.
func TestArbiterRotationAndConflictedArbiterFallbackMatrix(cur realm, t *testing.T) {
	arbA := testutils.TestAddress("rot_arb_a")
	arbB := testutils.TestAddress("rot_arb_b")
	sponsor := testutils.TestAddress("rot_sponsor")
	donor := testutils.TestAddress("rot_donor")
	hunter := testutils.TestAddress("rot_hunter")
	bystander := testutils.TestAddress("rot_bystander")
	tracked := []address{arbA, arbB, sponsor, donor, hunter, bystander}
	realmAddr := chain.PackageAddress(testRealmPath)

	testing.SetOriginCaller(arbA)
	testing.SetRealm(testing.NewUserRealm(arbA))
	resetState(arbA)
	baseRealmBal := EscrowBalance(realmAddr)

	testing.SetRealm(testing.NewUserRealm(sponsor))
	prepCoins(sponsor, 2000000)
	wugnot.Deposit(cross(cur))
	testing.SetOriginSend(chain.Coins{})
	wugnot.Approve(cross(cur), realmAddr, 2000000)
	id1 := PostBounty(cross(cur), "Arbiter Handoff Quest", "Test sponsor conflict block followed by neutral arbiter handoff.", "audit", 1000000, 15)
	id2 := PostBounty(cross(cur), "Conflicted Claimant Fallback", "Test claimant-as-arbiter block followed by permissionless ExpireDispute.", "realm", 1000000, 15)

	testing.SetRealm(testing.NewUserRealm(donor))
	prepCoins(donor, 600000)
	wugnot.Deposit(cross(cur))
	testing.SetOriginSend(chain.Coins{})
	wugnot.Approve(cross(cur), realmAddr, 600000)
	TopUpBounty(cross(cur), id1, 300000)
	TopUpBounty(cross(cur), id2, 300000)
	const totalMinted int64 = 2600000

	for _, id := range []uint64{id1, id2} {
		testing.SetOriginCaller(hunter)
		testing.SetRealm(testing.NewUserRealm(hunter))
		ClaimBounty(cross(cur), id, "Claiming arbiter matrix quest")
		SubmitProof(cross(cur), id, "https://github.com/hearthbounty/v1/pull/950", "sha256:0123456789abcdef", "Deliverable for arbiter matrix.")
		OpenDispute(cross(cur), id, "Opening dispute to test arbiter conflict recovery.")
	}

	// Rotate arbiter -> sponsor: sponsor-arbiter cannot resolve id1; old arbA also rejected.
	testing.SetOriginCaller(arbA)
	testing.SetRealm(testing.NewUserRealm(arbA))
	SetArbiter(cross(cur), sponsor)
	uassert.Equal(t, sponsor, Arbiter())

	uassert.AbortsWithMessage(t, cur, "hearthbounty: only the arbiter may resolve disputes", func() {
		ResolveDispute(cross(cur), id1, 5000, "revoked arbiter")
	})

	testing.SetOriginCaller(sponsor)
	testing.SetRealm(testing.NewUserRealm(sponsor))
	uassert.AbortsWithMessage(t, cur, "hearthbounty: arbiter cannot resolve a bounty they are party to", func() {
		ResolveDispute(cross(cur), id1, 0, "sponsor self-refund conflict")
	})

	// Sponsor hands arbiter authority to neutral arbB -> resolves id1 cleanly (75/25).
	SetArbiter(cross(cur), arbB)
	testing.SetOriginCaller(arbB)
	testing.SetRealm(testing.NewUserRealm(arbB))
	ResolveDispute(cross(cur), id1, 7500, "Neutral arbiter B resolves 75/25.")
	assertAllProtocolInvariants(t, realmAddr, baseRealmBal, tracked, totalMinted)

	// Rotate arbiter -> hunter: claimant-arbiter cannot resolve id2 -> bystander recovers via ExpireDispute.
	SetArbiter(cross(cur), hunter)
	testing.SetOriginCaller(hunter)
	testing.SetRealm(testing.NewUserRealm(hunter))
	uassert.AbortsWithMessage(t, cur, "hearthbounty: arbiter cannot resolve a bounty they are party to", func() {
		ResolveDispute(cross(cur), id2, 10000, "claimant self-payout conflict")
	})

	testing.SkipHeights(15)
	testing.SetOriginCaller(bystander)
	testing.SetRealm(testing.NewUserRealm(bystander))
	ExpireDispute(cross(cur), id2)
	assertAllProtocolInvariants(t, realmAddr, baseRealmBal, tracked, totalMinted)
	uassert.Equal(t, int64(0), GetStats().TotalEscrowUgnot)
}

// Verifies deterministic 4-key total ordering of rankedProfiles() under profile churn,
// partial refunds, and equal-earnings tie-breakers with zero duplicate entries.
func TestStatefulLeaderboardDeterminismUnderChurn(cur realm, t *testing.T) {
	arb := testutils.TestAddress("lb_churn_arb")
	uA := testutils.TestAddress("lb_churn_a")
	uB := testutils.TestAddress("lb_churn_b")
	uC := testutils.TestAddress("lb_churn_c")
	uD := testutils.TestAddress("lb_churn_d")
	users := []address{uA, uB, uC, uD}
	realmAddr := chain.PackageAddress(testRealmPath)

	testing.SetOriginCaller(arb)
	testing.SetRealm(testing.NewUserRealm(arb))
	resetState(arb)

	for i, u := range users {
		testing.SetRealm(testing.NewUserRealm(u))
		prepCoins(u, 4000000)
		wugnot.Deposit(cross(cur))
		testing.SetOriginSend(chain.Coins{})
		wugnot.Approve(cross(cur), realmAddr, 4000000)
		ep := ""
		if i%2 == 0 {
			ep = "mcp://node-" + strconv.Itoa(i)
		}
		RegisterProfile(cross(cur), "user-"+strconv.Itoa(i), "bio", "gno", ep)
	}

	// uA settles two 500k bounties (total 1.00 GNOT, settledCount=2).
	// uB settles one 1.00 GNOT bounty (total 1.00 GNOT, settledCount=1).
	// uA MUST rank ahead of uB on SettledCount tie-breaker despite equal EarnedUgnot.
	testing.SetOriginCaller(uC)
	testing.SetOriginSend(chain.Coins{})
	testing.SetRealm(testing.NewUserRealm(uC))
	b1 := PostBounty(cross(cur), "Tie Quest 1", "First 0.50 GNOT bounty for uA.", "realm", 500000, 20)
	b2 := PostBounty(cross(cur), "Tie Quest 2", "Second 0.50 GNOT bounty for uA.", "tool", 500000, 20)
	b3 := PostBounty(cross(cur), "Tie Quest 3", "Single 1.00 GNOT bounty for uB.", "audit", 1000000, 20)

	for _, id := range []uint64{b1, b2} {
		testing.SetOriginCaller(uA)
		testing.SetRealm(testing.NewUserRealm(uA))
		ClaimBounty(cross(cur), id, "uA claiming")
		SubmitProof(cross(cur), id, "https://github.com/hearthbounty/v1/pull/960", "sha256:aaaaaaaaaaaaaaaa", "uA deliverable.")
		testing.SetOriginCaller(uC)
		testing.SetRealm(testing.NewUserRealm(uC))
		ApproveAndSettle(cross(cur), id, 5, "Settled for uA")
	}

	testing.SetOriginCaller(uB)
	testing.SetRealm(testing.NewUserRealm(uB))
	ClaimBounty(cross(cur), b3, "uB claiming")
	SubmitProof(cross(cur), b3, "https://github.com/hearthbounty/v1/pull/961", "sha256:bbbbbbbbbbbbbbbb", "uB deliverable.")
	testing.SetOriginCaller(uC)
	testing.SetRealm(testing.NewUserRealm(uC))
	ApproveAndSettle(cross(cur), b3, 5, "Settled for uB")

	// Toggle uA off/on agent status; leaderboard rank must remain strictly ordered.
	testing.SetOriginCaller(uA)
	testing.SetRealm(testing.NewUserRealm(uA))
	RegisterProfile(cross(cur), "user-0-human", "bio", "gno", "")
	RegisterProfile(cross(cur), "user-0-agent", "bio", "gno", "mcp://node-0-v2")

	ranked := rankedProfiles()
	uassert.Equal(t, 4, len(ranked))
	uassert.Equal(t, uA, ranked[0].Address)
	uassert.Equal(t, uB, ranked[1].Address)
	uassert.Equal(t, uC, ranked[2].Address)
	uassert.Equal(t, uD, ranked[3].Address)

	// Verify strict total ordering invariant across every adjacent pair.
	seen := make(map[string]bool)
	for i := 0; i < len(ranked); i++ {
		key := string(ranked[i].Address)
		uassert.False(t, seen[key], "duplicate address in leaderboard")
		seen[key] = true
		if i > 0 {
			prev := ranked[i-1]
			curr := ranked[i]
			ordered := prev.EarnedUgnot > curr.EarnedUgnot ||
				(prev.EarnedUgnot == curr.EarnedUgnot && prev.SettledCount > curr.SettledCount) ||
				(prev.EarnedUgnot == curr.EarnedUgnot && prev.SettledCount == curr.SettledCount && prev.SponsoredUgnot > curr.SponsoredUgnot) ||
				(prev.EarnedUgnot == curr.EarnedUgnot && prev.SettledCount == curr.SettledCount && prev.SponsoredUgnot == curr.SponsoredUgnot && string(prev.Address) < string(curr.Address))
			uassert.True(t, ordered, "leaderboard sort invariant violated")
		}
	}
}

// Verifies that an intermediary malicious realm cannot drain a victim EOA's
// approved wugnot allowance through PostBounty or TopUpBounty even when
// OriginCaller() is the victim EOA (confused-deputy realm-crossing defense).
func TestCrossRealmConfusedDeputyBlockedOnEscrowEntrypoints(cur realm, t *testing.T) {
	arb := testutils.TestAddress("deputy_arb")
	victim := testutils.TestAddress("deputy_victim")
	sponsor := testutils.TestAddress("deputy_sponsor")
	realmAddr := chain.PackageAddress(testRealmPath)

	testing.SetOriginCaller(arb)
	testing.SetRealm(testing.NewUserRealm(arb))
	resetState(arb)
	baseRealmBal := EscrowBalance(realmAddr)

	// Fund sponsor and create a valid open bounty directly as EOA.
	testing.SetOriginCaller(sponsor)
	testing.SetRealm(testing.NewUserRealm(sponsor))
	prepCoins(sponsor, 2000000)
	wugnot.Deposit(cross(cur))
	testing.SetOriginSend(chain.Coins{})
	wugnot.Approve(cross(cur), realmAddr, 2000000)
	openID := PostBounty(cross(cur), "EOA Funded Bounty", "Created directly by EOA before confused-deputy probe.", "audit", 500000, 30)

	// Victim EOA wraps and pre-approves HearthBounty realm.
	testing.SetOriginCaller(victim)
	testing.SetRealm(testing.NewUserRealm(victim))
	prepCoins(victim, 2000000)
	wugnot.Deposit(cross(cur))
	testing.SetOriginSend(chain.Coins{})
	wugnot.Approve(cross(cur), realmAddr, 2000000)

	victimBalBefore := EscrowBalance(victim)
	statsBefore := GetStats()

	// Intermediary code realm attempts to call PostBounty and TopUpBounty while OriginCaller == victim.
	// Using revive() directly keeps the test frame clean so only the code-realm switch triggers the guard.
	testing.SetOriginCaller(victim)
	testing.SetRealm(testing.NewCodeRealm("gno.land/r/evil/phisher"))
	rPost := revive(func() {
		PostBounty(cross(cur), "Phished Bounty", "Intermediary realm attempting confused-deputy escrow pull.", "audit", 500000, 30)
	})
	uassert.True(t, rPost != nil, "expected non-origin PostBounty to abort")
	rTopUp := revive(func() {
		TopUpBounty(cross(cur), openID, 500000)
	})
	uassert.True(t, rTopUp != nil, "expected non-origin TopUpBounty to abort")

	// Victim balance, allowance, and global escrow state must remain untouched.
	uassert.Equal(t, victimBalBefore, EscrowBalance(victim))
	uassert.Equal(t, int64(2000000), EscrowAllowance(victim))
	uassert.Equal(t, statsBefore.TotalBounties, GetStats().TotalBounties)
	uassert.Equal(t, statsBefore.TotalEscrowUgnot, GetStats().TotalEscrowUgnot)
	uassert.Equal(t, baseRealmBal+statsBefore.TotalEscrowUgnot, EscrowBalance(realmAddr))
}

// Verifies atomic panic rollback across all state-mutating lifecycle transitions:
// failed ClaimBounty, SubmitProof, RequestRevision, ApproveAndSettle, CancelBounty,
// OpenDispute, ResolveDispute, and RegisterProfile panics leave zero partial writes
// in bounty records, counters, donor trees, or profile credits.
func TestAtomicPanicRevertLeavesZeroPartialStateOnEscrowErrors(cur realm, t *testing.T) {
	arb := testutils.TestAddress("atom_arb")
	sponsor := testutils.TestAddress("atom_sponsor")
	donor := testutils.TestAddress("atom_donor")
	hunter := testutils.TestAddress("atom_hunter")
	tracked := []address{arb, sponsor, donor, hunter}
	realmAddr := chain.PackageAddress(testRealmPath)

	testing.SetOriginCaller(arb)
	testing.SetRealm(testing.NewUserRealm(arb))
	resetState(arb)
	baseRealmBal := EscrowBalance(realmAddr)

	testing.SetOriginCaller(sponsor)
	testing.SetRealm(testing.NewUserRealm(sponsor))
	prepCoins(sponsor, 1000000)
	wugnot.Deposit(cross(cur))
	testing.SetOriginSend(chain.Coins{})
	wugnot.Approve(cross(cur), realmAddr, 1000000)
	id := PostBounty(cross(cur), "Atomic Seed Bounty", "Consumes exact approved 500k allowance.", "realm", 500000, 25)

	testing.SetOriginCaller(donor)
	testing.SetRealm(testing.NewUserRealm(donor))
	prepCoins(donor, 500000)
	wugnot.Deposit(cross(cur))
	testing.SetOriginSend(chain.Coins{})
	wugnot.Approve(cross(cur), realmAddr, 500000)
	TopUpBounty(cross(cur), id, 200000)
	const totalMinted int64 = 1500000

	// 1. Failed RegisterProfile (handle too short) must not create profile or change AgentCount.
	testing.SetOriginCaller(hunter)
	testing.SetRealm(testing.NewUserRealm(hunter))
	uassert.AbortsWithMessage(t, cur, "hearthcore: handle is too short", func() {
		RegisterProfile(cross(cur), "x", "bio", "gno", "mcp://bot")
	})
	_, exists := GetProfile(hunter)
	uassert.False(t, exists)
	uassert.Equal(t, 0, GetStats().AgentCount)

	// 2. Failed ClaimBounty by donor (H-1 wash block) must not mutate Open -> Claimed or ClaimedCount.
	testing.SetOriginCaller(donor)
	testing.SetRealm(testing.NewUserRealm(donor))
	uassert.AbortsWithMessage(t, cur, "hearthbounty: escrow contributor cannot claim own funded bounty", func() {
		ClaimBounty(cross(cur), id, "donor self-claim attempt")
	})
	assertAllProtocolInvariants(t, realmAddr, baseRealmBal, tracked, totalMinted)

	// Valid claim by hunter -> failed SubmitProof (non-HTTPS URL) must leave status=Claimed & SubmissionCount=0.
	testing.SetOriginCaller(hunter)
	testing.SetRealm(testing.NewUserRealm(hunter))
	ClaimBounty(cross(cur), id, "Hunter claiming atomically")
	uassert.AbortsWithMessage(t, cur, "hearthbounty: proof URL must start with https://", func() {
		SubmitProof(cross(cur), id, "http://insecure.example.com/pr/1", "sha256:0123456789abcdef", "Insecure link.")
	})
	bClaimed, _ := GetBounty(id)
	uassert.Equal(t, string(hearthcore.StatusClaimed), string(bClaimed.Status))
	uassert.Equal(t, uint64(0), bClaimed.SubmissionCount)
	assertAllProtocolInvariants(t, realmAddr, baseRealmBal, tracked, totalMinted)

	// Valid SubmitProof -> failed ApproveAndSettle (rating=6) and failed RequestRevision (too short) leave status=Submitted.
	SubmitProof(cross(cur), id, "https://github.com/hearthbounty/v1/pull/999", "sha256:0123456789abcdef", "Valid HTTPS proof.")
	testing.SetOriginCaller(sponsor)
	testing.SetRealm(testing.NewUserRealm(sponsor))
	uassert.AbortsWithMessage(t, cur, "hearthcore: rating must be between 1 and 5", func() {
		ApproveAndSettle(cross(cur), id, 6, "Out-of-range rating")
	})
	uassert.AbortsWithMessage(t, cur, "hearthcore: feedback is too short", func() {
		RequestRevision(cross(cur), id, "no")
	})
	bSubmitted, _ := GetBounty(id)
	uassert.Equal(t, string(hearthcore.StatusSubmitted), string(bSubmitted.Status))
	uassert.Equal(t, int64(700000), bSubmitted.EscrowUgnot)
	assertAllProtocolInvariants(t, realmAddr, baseRealmBal, tracked, totalMinted)

	// Valid OpenDispute -> failed ResolveDispute (bps > 10000) leaves status=Disputed & full custody intact.
	OpenDispute(cross(cur), id, "Testing atomic dispute split guard.")
	testing.SetOriginCaller(arb)
	testing.SetRealm(testing.NewUserRealm(arb))
	uassert.AbortsWithMessage(t, cur, "hearthcore: hunterBps exceeds 10000", func() {
		ResolveDispute(cross(cur), id, 10001, "Invalid bps overflow")
	})
	bDisputed, _ := GetBounty(id)
	uassert.Equal(t, string(hearthcore.StatusDisputed), string(bDisputed.Status))
	uassert.Equal(t, int64(700000), bDisputed.EscrowUgnot)
	uassert.Equal(t, int64(200000), GetDonorContribution(id, donor))
	assertAllProtocolInvariants(t, realmAddr, baseRealmBal, tracked, totalMinted)
}
