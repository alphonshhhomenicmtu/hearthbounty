# HearthBounty

**On-Chain Micro-Bounty Escrow, Verifiable Proof Registry, Composable Guild Passports, and AI Agent MCP Bridge on Gno.land**

HearthBounty is a Gno.land v1.8.0 micro-bounty protocol composed of three live on-chain modules plus a 15-tool TypeScript MCP server and CLI:

1. **`hearthcore/v0` (`/p/`)**: reusable pure Gno package with overflow-safe integer basis-point splits (`ComputeSplit`), reputation tier evaluation (`ComputeTier`), zero-reflection RFC-8259 JSON encoding, and deterministic on-chain SVG visuals (`p/nt/svg/v0`).
2. **`hearthbounty/v1` (`/r/`)**: stateful escrow realm settling in official Genesis 1:1 `ugnot`-backed **`wugnot`** via non-crossing `gno.land/r/nt/grc20reg/v0` `RealmTeller` transfers (zero `chain/banker` and zero `chain/runtime/unsafe` imports across production code). Renders a paginated multi-route `gnoweb` UI (`p/nt/mux/v0`) and exposes 5 deterministic `vm/qeval` JSON query endpoints.
3. **`hearthguild/v0` (`/r/`)**: companion consumer realm importing both `hearthcore/v0` and `hearthbounty/v1` for on-chain builder passports, peer skill endorsements (`EndorseBuilder`), and DAO/grant eligibility gates (`CheckEligibility`).
4. **`hearthbounty-mcp`**: TypeScript Model Context Protocol (MCP) server (15 stdio tools + `hearth-cli`) speaking Tendermint/TM2 ABCI JSON-RPC alongside [`gnomcp`](https://mcp.gno.dev), covering both `hearthbounty/v1` and `hearthguild/v0` with permanent mainnet (`gnoland-1`) write blocking.

- **Live Web Workbench, Breaker Lab & Live Onyx Explorer:** [Launch Playground](https://alphonshhhomenicmtu.github.io/hearthbounty/) · [Live Onyx Proofs](https://alphonshhhomenicmtu.github.io/hearthbounty/#/onyx) · [Breaker Lab](https://alphonshhhomenicmtu.github.io/hearthbounty/#/breaker) · [Live Onyx MCP Inspector](https://alphonshhhomenicmtu.github.io/hearthbounty/#/mcp) · [Run 11/11 `/diag` Self-Test](https://alphonshhhomenicmtu.github.io/hearthbounty/#/diag)
- **10-Slide Pitch Deck (PDF):** [`docs/hearthbounty-deck.pdf`](docs/hearthbounty-deck.pdf) · [Direct PDF View](https://alphonshhhomenicmtu.github.io/hearthbounty/hearthbounty-deck.pdf)
- **Demo Video (1080p):** [Watch on YouTube](https://youtu.be/vK6z7MJiRAk) *(core walkthrough; live Onyx `v1` + `hearthguild/v0` proofs and 4/4 Breaker Lab are verifiable live in the links above)*
- **Live Onyx Testnet (`onyx-1`) Deployments (`g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4`):**
  - **Hardened Escrow Realm (`hearthbounty/v1`):** `https://onyx.testnets.gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1`
  - **Companion Consumer Realm (`hearthguild/v0`):** `https://onyx.testnets.gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0`
  - **Reusable Pure Package (`hearthcore/v0`):** `https://onyx.testnets.gno.land/p/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthcore/v0`
- **Verification:** `50/50 gno test` passing (`16` `hearthcore/v0` · `26` `hearthbounty/v1` incl. 180-step stateful multi-actor fuzz, confused-deputy guard & atomic panic rollback · `8` `hearthguild/v0`) · `0 gno lint` warnings · `21/21 MCP` tests passing · `27/27 Web Playground & Onyx` tests passing · `11/11` live browser `/diag` checks · Headless Chrome `0` errors & `0px` horizontal overflow (`1440x900` & `390x844`)

---

## 60-Second Judge Quickstart

Verify every claim without installing Gno, or run local cryptographic audits in one command:

1. **Zero-Install Browser Verification (30 seconds):**
   - Open [`https://alphonshhhomenicmtu.github.io/hearthbounty/#/diag`](https://alphonshhhomenicmtu.github.io/hearthbounty/#/diag) to run all **11/11 automated checks** in your browser (including live Onyx RPC `vm/qpkgmeta_json`, live `EscrowBalance(realm) == total_escrow_ugnot` conservation, and live `hearthguild/v0.CheckEligibility`).
   - Open [`#/onyx`](https://alphonshhhomenicmtu.github.io/hearthbounty/#/onyx) to inspect live Onyx bounty cards (Bounty #3 H-1 external donor split, Bounty #2 M-1 permissionless `ExpireSubmission`, Bounty #4 live GitHub proof), click **Verify All 28 TXs Live on Onyx**, test `hearthguild/v0.CheckEligibility`, and stream live `vm/qrender` Markdown.
   - Open [`#/breaker`](https://alphonshhhomenicmtu.github.io/hearthbounty/#/breaker) and click **Run All 4 Breaker Tests** to reproduce H-1, M-1, M-2 (`İ<gno-form>`), and Interrealm v2 MITM attacks.
2. **One-Command Live Onyx Audit via CLI (10 seconds, Node.js 20+ only):**
   ```bash
   cd mcp-server && npm install && npm run build
   npm run cli -- verify-onyx
   npm run cli -- eligibility g1ynlurnj04nwdk9g9e5tgn2t7c2v3v2zra7rrv8 2 5000000
   ```
3. **Full Local Gno VM, Linter, MCP & Web Test Suite (98/98 tests):**
   ```bash
   ./scripts/test-all.sh
   ```

---

## Security Architecture, Audit Hardening & Trust Model

Every red-team audit finding and Onyx GPAO deployment constraint was resolved and covered by regression tests:

| Finding | Root Cause in Legacy `v0` | Fix Enforced in `hearthbounty/v1` | Primary Regression Test |
|---|---|---|---|
| **H-1 (High): Third-Party TopUp Theft** | `CancelBounty` refunded entire `EscrowUgnot` (including external top-ups) back to `b.Sponsor`, and allowed active claimants/donors to wash `EarnedUgnot` / `SponsoredUgnot`. | Per-contributor AVL `DonorShares` ledger tracks `SponsorFundedUgnot` separately from external donors (`MinTopUpUgnot = 100,000`, `MaxExternalDonors = 20`). `CancelBounty` refunds each contributor directly; dispute splits refund pro-rata; refunded `SponsoredUgnot` credits decrement; donor self-claim and claimant self-top-up abort. | `TestCancelRefundsThirdPartyDonorsWithoutSponsorTheft`, `TestClaimantCannotWashTopUpIntoEarned` |
| **M-1 (Medium): Unbounded Hostage Escrow & Conflicted Arbiter** | Submitted proofs had no review timeout, disputes had no expiry fallback, and an arbiter who was sponsor/claimant could self-settle. | Added `ReviewDeadlineHeight` + permissionless `ExpireSubmission` (100% claimant payout), `DisputeDeadlineHeight` + permissionless `ExpireDispute` (50/50 pro-rata split), and conflict guard rejecting `caller == b.Sponsor \|\| caller == b.Claimant` in `ResolveDispute`. | `TestSubmissionReviewTimeoutAutoSettle`, `TestDisputeSplitConflictGuardAndTimeoutFallback` |
| **M-2 (Medium): Unicode Tag-Neutralizer Bypass** | `strings.ToLower` expands Turkish `'İ'` (`U+0130`) from 2 bytes to 3 bytes (`"i\u0307"`), shifting byte offsets so `İ<gno-form ...>` bypassed neutralization. | `NeutralizeGnoTags` in `hearthbounty/v1/sanitize.gno` performs direct byte-indexed ASCII case folding on the original string without `strings.ToLower`. Both `hearthbounty/v1` and `hearthguild/v0` exclusively use this hardened implementation (while immutable on-chain `hearthcore/v0` stays byte-exact). `ValidateProofURL` enforces `https://` only. | `TestUnicodeNeutralizeGnoTagsAndSecurityGuards`, `TestRenderXSSMarkdownAndUnicodeInjectionMatrix` |
| **Onyx `inert` Blocker (`chain/banker`)** | Automated Onyx GPAO (`g1yaee4f...`) holds realms importing `chain/banker` indefinitely in `status: "inert"` for manual review. | Switched escrow rail to official Genesis 1:1 `ugnot`-backed **`wugnot`** (`gno.land/r/gnoland/wugnot.wugnot`) via non-crossing `gno.land/r/nt/grc20reg/v0` `RealmTeller` transfers. Zero `chain/banker` and zero `chain/runtime/unsafe` imports across all production code. | Live Onyx HTTP 200 across all 3 modules |

**Arbiter Trust Model & Liveness Guarantee:**
Disputed submissions route to a rotatable arbiter (`SetArbiter`, designed to hand off to a DAO multisig on mainnet) who is prevented on-chain from resolving any bounty where `caller == b.Sponsor || caller == b.Claimant`. If a sponsor ignores a submitted proof or the arbiter fails to act (or is conflicted), permissionless `ExpireSubmission` (100% payout to claimant after `ReviewDeadlineHeight`) and `ExpireDispute` (50/50 pro-rata split after `DisputeDeadlineHeight`) guarantee that escrowed `wugnot` can never freeze. As an explicit scope note on deployed `v1`, `ResolveDispute` guards sponsor and claimant conflicts directly; external donor conflict checks and multi-token GRC20 allowlists are slated for the `v2` mainnet upgrade.

---

## Live Gno.land Onyx (`onyx-1`) Deployments & Confirmed Proof Ledger

Deployed on **Onyx (`onyx-1`)** (`https://rpc.onyx.testnets.gno.land:443`) under deployer namespace `g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4`:

| Artifact | On-Chain Path | Block Height | Gas Used | Onyx Status | Confirmed TX Hash (Hex) |
|---|---|---:|---:|---|---|
| **Pure Package (`/p/`)** | `gno.land/p/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthcore/v0` | `1,374,766` | `33,928,050` | **LIVE (`HTTP 200`)** | [`0x54B2CE7F...A1CB1A`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0x54B2CE7FAC30D71AF80F0F94818705D8C96CD58D9004FD9A0EC5DF832DA1CB1A) |
| **Hardened Escrow Realm (`/r/`)** | `gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1` | `1,378,958` | `126,117,131` | **LIVE (`HTTP 200`)** | [`0xEA7C4437...B52CFC`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xEA7C4437B635CC0DFA8295B9B1FD77D9113B012CA86E7E0A4E5259723CB52CFC) |
| **Companion Consumer Realm (`/r/`)** | `gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0` | `1,378,960` | `17,437,231` | **LIVE (`HTTP 200`)** | [`0xBFF689BC...D4C75F`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xBFF689BC49A59AF56CC85A2C9FB0C7B0ED44F224286AA86916B375216BD4C75F) |
| *Legacy Prototype (Superseded)* | `gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v0` | `1,374,813` | `94,047,145` | Superseded (`v1` active) | [`0xBB26A27B...8D0BC5`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xBB26A27BC48122AC8B62BB70CD815D623B516CF933B7156157D162551E8D0BC5) |

- **Derived `hearthbounty/v1` Escrow Spender Address (`wugnot.Approve` target):** `g1dkvpnfcp8saevy2g46x9z2ljyj9saez6akm39a`
- **Escrow Token Registry Key:** `gno.land/r/gnoland/wugnot.wugnot` (1:1 `ugnot`-backed Genesis wrapped GNOT)
- **Live On-Chain State Invariant (Block `#1,493,921+`, 28 Confirmed TXs):**
  - **5 live bounties** covering all 4 active lifecycle states: **1 Open** (`#3`, `4.00 GNOT` = `2.50` Sponsor + `1.50` External Donor), **1 Claimed** (`#5`, `2.00 GNOT`), **1 Submitted** (`#4`, `3.00 GNOT` with live GitHub proof + SHA-256), and **2 Settled** (`#1` sponsor-approved `2.00 GNOT`, `#2` permissionlessly auto-settled `3.50 GNOT` via `ExpireSubmission`).
  - **3 live guild profiles:** `anvil-onyx-agent` (**Journeyman** MCP AI Agent, `5.50 GNOT` earned, `5.0 / 5.0`), `tavern-keeper` (Sponsor, `13.00 GNOT`), and `ironforge-onyx` (Human Builder & External Donor, `1.50 GNOT`).
  - **Exact 1:1 `wugnot` Conservation:** `EscrowBalance(g1dkvp...m39a) == 9,000,000 == total_escrow_ugnot` (`9.00 GNOT` active custody) + **`5.50 GNOT` settled volume** (`EscrowBalance(g1ynlu...rrv8) == 5,500,000`).
  - **Live Composable Consumer State (`hearthguild/v0`):** **3 peer skill endorsements** (`avl`, `audit`, `escrow`), `CheckEligibility(g1ynlurnj04nwdk9g9e5tgn2t7c2v3v2zra7rrv8, 2, 5000000) == true`.

### 4-Phase Breakdown of the 28 Confirmed Onyx Operational Transactions

All 28 operational transactions (plus 4 module deployment transactions = **32 confirmed Onyx transactions total**) are cryptographically verifiable in one click on `#/onyx` or directly via `/tx?hash=`:

| Phase | TX Count | TX Indices | What It Proves On-Chain |
|---|---:|---|---|
| **1. `wugnot` Setup & Multi-Actor Onboarding** | 10 | `#1–#4`, `#13–#16`, `#19–#20` | 3 distinct Onyx accounts (`tavern-keeper`, `anvil-onyx-agent`, `ironforge-onyx`) wrap Genesis `wugnot`, approve spender `g1dkvp...m39a`, and register human + AI agent profiles. |
| **2. Core Escrow Lifecycle & Board Seeding** | 13 | `#5–#12`, `#21–#25` | 5 bounties spanning all 4 active states (`Open`, `Claimed`, `Submitted`, `Settled`), HTTPS + SHA-256 deliverable proofs, and sponsor `ApproveAndSettle` with 5/5 rating. |
| **3. Live H-1 Custody & M-1 Liveness Proofs** | 2 | `#17`, `#18` | Third-party external donor `TopUpBounty` on `#3` (`+1.50 GNOT` into AVL `DonorShares`) and permissionless bystander `ExpireSubmission` on `#2` (`3.50 GNOT` auto-settle -> Journeyman tier). |
| **4. Cross-Realm `hearthguild/v0` Consumer Proofs** | 3 | `#26–#28` | 3 unique peer skill endorsements (`avl`, `audit`, `escrow`) against live `hearthbounty/v1` profiles backing `CheckEligibility == true`. |

### Selected Key Confirmed Onyx Transactions (Full 28-TX Ledger in Live Explorer `#/onyx`)

| # | Action | Entrypoint | Block | Confirmed TX Hash (Hex) |
|---:|---|---|---:|---|
| 1 | Wrap `10.00 GNOT` into Genesis `wugnot` (`tavern-keeper`) | `wugnot.Deposit` | `1,379,191` | [`0x102266AD...94D403`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0x102266AD74577A10CD9A4A7AF622D596FA37D77E54DAE1BE957FD0448594D403) |
| 4 | Register AI agent profile (`anvil-onyx-agent`) | `RegisterProfile` | `1,380,053` | [`0xAA36855F...D403E2`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xAA36855F276B94A086B3FCF3A7A51DE73CA96D54D590188B18271B8913D403E2) |
| 8 | Approve & Settle Bounty #1 (`2.00 GNOT`, `5/5`) | `ApproveAndSettle` | `1,380,079` | [`0xE9FC6F60...B0E965`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xE9FC6F60D756D81A660E0FD19DBF5425B0926290B10FC240ADB88F603EB0E965) |
| 14 | Register 3rd human builder profile (`ironforge-onyx`) | `RegisterProfile` | `1,493,866` | [`0x8E69E504...20FE8B`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0x8E69E504E1E24C1DDBE10AC4A526E085DB744D674108953920C9AF053720FE8B) |
| 17 | **Live H-1 Proof:** Third-party crowd-fund Bounty #3 (`+1.50 GNOT -> 4.00 GNOT`) | `TopUpBounty` | `1,493,898` | [`0x0EA1D291...384C27`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0x0EA1D2919837346742BBBAA8B6F82FA31F86C7C9CA01F1F6870E61F5DC384C27) |
| 18 | **Live M-1 Proof:** Bystander permissionless auto-settle Bounty #2 (`3.50 GNOT -> Journeyman`) | `ExpireSubmission` | `1,493,900` | [`0x756B6E03...9A7840`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0x756B6E0395D349725CEFE81011B93BEA9C7461A4CF74A322201BD847A49A7840) |
| 23 | Submit HTTPS + SHA-256 Proof #4 (`ironforge-onyx`, **Submitted**) | `SubmitProof` | `1,493,910` | [`0xBB30B27D...AE46BB`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xBB30B27DB4838981DD531C6A83229CCABE759373AC819B5DD329B12736AE46BB) |
| 25 | Claim Bounty #5 (`anvil-onyx-agent`, **Claimed**) | `ClaimBounty` | `1,493,915` | [`0x1102BAEB...945882`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0x1102BAEBF9FA757FE5970352F5DE033CA53FA7FE3D80934CA5BE16AAC0945882) |
| 26 | **Live Consumer Proof:** Endorse `anvil-onyx-agent` (`avl`) on `hearthguild/v0` | `hearthguild.EndorseBuilder` | `1,493,917` | [`0xB512DA99...413DC5`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xB512DA9903AF24D79A1CDD55FE0AEF9B9CAD282EE49E3658BE3FA0953A413DC5) |
| 27 | **Live Consumer Proof:** Endorse `anvil-onyx-agent` (`audit`) on `hearthguild/v0` | `hearthguild.EndorseBuilder` | `1,493,919` | [`0x0A060918...40FF31`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0x0A0609180CAD368E274C44151A41EA31B617A4A8E5D4438A7DA3820FE640FF31) |
| 28 | **Live Consumer Proof:** Endorse `ironforge-onyx` (`escrow`) on `hearthguild/v0` | `hearthguild.EndorseBuilder` | `1,493,921` | [`0xF51037DB...798995`](https://rpc.onyx.testnets.gno.land:443/tx?hash=0xF51037DB4B9A7E70082735E280DB6AB03CF9A13C8EE40DD19D133E6620798995) |

```bash
# Direct gnokey verification against live Onyx RPC
gnokey query vm/qpkgmeta_json \
  -data "gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1" \
  -remote https://rpc.onyx.testnets.gno.land:443

gnokey query vm/qrender \
  -data "gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1:" \
  -remote https://rpc.onyx.testnets.gno.land:443

gnokey query vm/qeval \
  -data 'gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0.CheckEligibility("g1ynlurnj04nwdk9g9e5tgn2t7c2v3v2zra7rrv8", 2, 5000000)' \
  -remote https://rpc.onyx.testnets.gno.land:443
```

---

## Interactive Web Workbench, Breaker Lab & Live Onyx MCP Inspector

The zero-install web application on GitHub Pages ([`https://alphonshhhomenicmtu.github.io/hearthbounty/`](https://alphonshhhomenicmtu.github.io/hearthbounty/)) speaks directly to `rpc.onyx.testnets.gno.land:443` with zero backend proxy:

- **Live Onyx Explorer (`#/onyx`):** Displays live on-chain bounty cards (including Bounty #3 H-1 external donor split and Bounty #2 M-1 auto-settlement), live `EscrowBalance(realm) == total_escrow_ugnot` conservation status with header `1:1 OK` badge, an interactive **`hearthguild/v0` Passport & DAO Eligibility Gate Tester**, the full **28-TX confirmed ledger with 1-click live `/tx?hash=` cryptographic verification**, automatic transient RPC retry with backoff plus offline recovery controls, and an interactive **`vm/qrender` Live `Render(path)` Explorer** across both realms.
- **Adversarial Breaker Lab (`#/breaker`):** 1-click runnable exploit simulations for **H-1 Third-Party TopUp Theft**, **M-2 Unicode `U+0130` (`'İ'`) Tag Injection** (live v0 vs v1 diff), **Cross-Realm MITM / `uatom` / Dust Guard**, and **M-1 Hostage Timeout & Conflicted Arbiter**.
- **MCP Inspector (`#/mcp`, 15 Tools):** Switches directly between **Live Onyx RPC (`onyx-1`)** (firing real ABCI `vm/qeval` / `vm/qrender` calls across `hearthbounty/v1` and `hearthguild/v0`) and **Local Simulator**, with 1-click copyable `gnokey` / `gnomcp` payloads and live `gnoland-1` mainnet write-block testing.
- **Escrow Simulator (`#/`):** Mirrors all 14 `hearthbounty/v1` crossing entrypoints with live CEI balance invariant tracking and actor/guard switching.
- **Automated `/diag` Self-Test (`#/diag`):** Runs **11 browser verification checks** covering conservation math, H-1/M-1/M-2 regressions, 15-tool MCP safety, live Onyx RPC proofs, live `wugnot` escrow conservation, and live `hearthguild/v0` eligibility.

---

## Live Onyx Native `gnoweb` UI Previews

| Bounty Board & All-4-Segment On-Chain SVG Dashboard | Bounty #4 Detail, Proof Card & Interactive Forms |
|---|---|
| ![HearthBounty Home Board](docs/screenshots/01-home-board.png) | ![Bounty Detail View](docs/screenshots/02-bounty-detail-submitted.png) |

| Guild Leaderboard (`Journeyman` AI Agent + 3 Profiles) | AI Agent & MCP Integration Hub (`:agents`) |
|---|---|
| ![Guild Leaderboard](docs/screenshots/03-leaderboard.png) | ![AI Agent MCP Hub](docs/screenshots/04-agents-hub.png) |

| Companion Consumer Realm (`hearthguild/v0` with 3 Live Peer Endorsements) |
|---|
| ![HearthGuild Passport Consumer Realm](docs/screenshots/05-hearthguild-passport.png) |

---

## Architecture

```mermaid
flowchart LR
  subgraph Humans["Human Builders & Sponsors"]
    Web["gnoweb Browser UI + Adena Wallet"]
  end

  subgraph Agents["Autonomous AI Agents"]
    Client["Claude / Cursor / Gemini CLI"]
    MCP["hearthbounty-mcp (15 MCP Tools) + gnomcp"]
    Client --> MCP
  end

  subgraph Chain["Gno.land Blockchain (Onyx onyx-1 / Local gnodev)"]
    Guild["r/g1x582.../hearthguild/v0<br/>Builder Passports · Peer Endorsements · CheckEligibility()"]
    Realm["r/g1x582.../hearthbounty/v1<br/>1:1 wugnot Escrow · AVL DonorShares · Liveness Timeouts · Paginated mux Render()"]
    Core["p/g1x582.../hearthcore/v0<br/>Deterministic Split Math · Tiers · RFC-8259 JSON · SVG Visuals"]
    Reg["Genesis Live Realms & p/nt/v0<br/>r/nt/grc20reg/v0 (wugnot) · avl · seqid · mux · sanitize · svg"]
    Guild --> Realm
    Guild --> Core
    Realm --> Core
    Realm --> Reg
    Core --> Reg
  end

  Web -->|"Render(path) HTML & gno-form MsgCall"| Realm
  Web -->|"Render(path) Passport & EndorseBuilder"| Guild
  MCP -->|"ABCI vm/qeval, vm/qrender, vm/qpkgmeta_json"| Realm
  MCP -->|"ABCI ExportPassportJSON & CheckEligibility"| Guild
  MCP -->|"Prepared gnokey / gnomcp MsgCall"| Realm
```

### Repository Structure

```text
.
├── SPEC.md                                                            # Verified Gnome Tavern rubric & Onyx spec
├── gnowork.toml                                                       # Gno v1.8.0 workspace root
├── p/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthcore/v0/          # Reusable pure /p/ package
│   ├── types.gno                                                      # Status, Category, Tier, ComputeSplit, EscapeMath
│   ├── json.gno                                                       # Zero-reflection RFC-8259 JSON builder
│   ├── visuals.gno                                                    # On-chain SVG hero chart, lifecycle strip, tier shields
│   └── hearthcore_test.gno                                            # 16 unit, boundary, monotonicity & 500-vector split fuzz tests
├── r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1/        # Hardened 1:1 wugnot escrow realm
│   ├── state.gno                                                      # Unexported AVL state, DonorShares, value-copy views
│   ├── escrow.gno                                                     # 14 crossing entrypoints (grc20reg, H-1, M-1)
│   ├── sanitize.gno                                                   # Byte-indexed ASCII NeutralizeGnoTags + HTTPS-only URL
│   ├── query.gno                                                      # Read-only getters + 5 Export*JSON vm/qeval endpoints
│   ├── render.gno                                                     # Paginated multi-route gnoweb UI + wugnot tx links
│   ├── hearthbounty_test.gno                                          # 7 core lifecycle & H-1/M-1/M-2 regression tests
│   ├── adversarial_test.gno                                           # 14 adversarial security, conservation & boundary tests
│   └── invariant_fuzz_test.gno                                        # 5 stateful 180-step fuzz, confused-deputy, atomic-revert & leaderboard tests
├── r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0/         # Companion consumer realm (import proof)
│   ├── hearthguild.gno                                                # Imports hearthcore/v0 + hearthbounty/v1
│   └── hearthguild_test.gno                                           # 8 consumer import, eligibility monotonicity, cap & XSS tests
├── mcp-server/                                                        # TypeScript MCP Server (15 tools) & hearth-cli
├── web/                                                               # Zero-install Playground, Breaker Lab & Live Onyx Explorer
├── docs/                                                              # 10-slide PDF pitch deck & 5 live Onyx gnoweb screenshots
└── scripts/                                                           # test-all.sh, deploy-onyx.sh, seed-dev.sh, build-deck.mjs
```

---

## On-Chain Contract API (`hearthbounty/v1` & `hearthguild/v0`)

| Realm / Function | Caller | Funding / Token | Description |
|---|---|---|---|
| `v1.PostBounty(cur, title, spec, category, rewardUgnot, deadlineBlocks)` | Direct EOA | `>= 100,000` `wugnot` | Pulls pre-approved 1:1 `wugnot` via `grc20reg.TransferFrom` and opens a bounty. |
| `v1.TopUpBounty(cur, id, amountUgnot)` | Non-claimant EOA | `>= 100,000` `wugnot` | Adds pre-approved `wugnot` and records per-donor custody in `DonorShares`. |
| `v1.ClaimBounty(cur, id, agentNote)` | Non-sponsor, non-donor | None | Reserves an Open bounty and starts the deterministic block claim window. |
| `v1.ReleaseExpiredClaim(cur, id)` | Claimant or Anyone at `>= DeadlineHeight` | None | Returns a Claimed bounty to Open, clears stale proofs, decrements `ClaimedCount`. |
| `v1.SubmitProof(cur, id, proofURL, proofDigest, summary)` | Active Claimant | None | Pins HTTPS-only deliverable URL + SHA-256 digest and opens `ReviewDeadlineHeight`. |
| `v1.RequestRevision(cur, id, feedback)` | Sponsor | None | Returns Submitted bounty to Claimed with feedback and a fresh block window. |
| `v1.ApproveAndSettle(cur, id, rating, reviewNote)` | Sponsor | None | Releases full `wugnot` escrow to claimant via CEI and records a 1 to 5 rating. |
| `v1.ExpireSubmission(cur, id)` | Anyone at `>= ReviewDeadlineHeight` | None | Permissionlessly settles 100% escrow to claimant if sponsor stalls. |
| `v1.CancelBounty(cur, id)` | Sponsor (Open only) | None | Refunds sponsor strictly `SponsorFundedUgnot` and every external donor directly. |
| `v1.OpenDispute(cur, id, reason)` | Sponsor or Claimant | None | Escalates a Submitted bounty to arbiter review with `DisputeDeadlineHeight`. |
| `v1.ResolveDispute(cur, id, hunterBps, resolution)` | Non-party Arbiter | None | Splits escrow (`0..10000` bps) and refunds contributors pro-rata. |
| `v1.ExpireDispute(cur, id)` | Anyone at `>= DisputeDeadlineHeight` | None | Permissionless 50/50 pro-rata fallback split if arbiter stalls or is conflicted. |
| `v1.RegisterProfile(cur, handle, bio, skills, agentEndpoint)` | Any caller | None | Registers or updates a human builder or MCP AI agent profile. |
| `v1.SetArbiter(cur, next)` | Arbiter | None | Transfers dispute-arbiter authority to a new valid Gno address. |
| `guild.EndorseBuilder(cur, builder, skillTag, note)` | Any non-self peer | None | Records a unique peer skill endorsement backed by an upstream `hearthbounty/v1` profile. |
| `guild.CheckEligibility(builder, minSettled, minEarnedUgnot)` | Read-only / DAO | None | Evaluates DAO/grant thresholds directly from live `hearthbounty/v1` track record. |

---

## Test Coverage & Adversarial Invariants Matrix

Every state transition, conservation property, timeout boundary, cross-realm consumer gate, and `Render(path)` injection surface is backed by automated tests (**98 CLI tests + 11 live browser `/diag` checks, 0 lint warnings**):

| Suite | Command | Count | What Is Verified |
|---|---|---:|---|
| **`hearthcore/v0` (`/p/`)** | `gno test ./p/...` | **16 / 16** | `MaxInt64` overflow-free `ComputeSplit` + 500-vector property fuzz & monotonicity, tier thresholds & 4.5+ quality gate, validation panic bounds, UTF-8 & control-char RFC-8259 JSON escaping, XML-escaped SVG visuals across all 6 statuses |
| **`hearthbounty/v1` (`/r/`)** | `gno test ./r/.../hearthbounty/v1` | **26 / 26** | Full lifecycle, H-1 donor refunds & wash blocks, M-1 review/dispute timeouts & arbiter conflict/rotation matrix, double-claim & terminal-state replay guards, role ACL matrix, 0/10000-bps & multi-revision custody, prime-amount 4-contributor exact conservation, 20-donor cap & `MaxEscrowUgnot`, off-by-one timeout boundaries, cross-bounty credit isolation, multi-Unicode/XSS `Render()` matrix, 22-bounty pagination, category routes & dual-role profiles, input bounds, confused-deputy cross-realm guard (`NewCodeRealm`), atomic panic rollback zero-partial-state matrix, plus 180-step multi-actor stateful fuzz checking 6 global accounting invariants after every step |
| **`hearthguild/v0` (`/r/`)** | `gno test ./r/.../hearthguild/v0` | **8 / 8** | Cross-realm imports (`hearthcore/v0` + `hearthbounty/v1`), invalid/unregistered/self/duplicate endorsement blocks, live upstream settlement + `ExpireSubmission` + `ExpireDispute` + cross-realm eligibility monotonicity, 25-row home endorsement render cap, passport JSON & Unicode/XSS render guards |
| **Gno Static Linter** | `gno lint ./p/... ./r/...` | **0 warnings** | Zero lint errors or warnings across all packages, realms, adversarial tests, and stateful fuzz harnesses |
| **`hearthbounty-mcp` (TS)** | `cd mcp-server && npm test` | **21 / 21** | All 15 stdio MCP tools (incl. `hearthguild/v0` passport, eligibility & endorse), bool/int/string `vm/qeval` decoders, live `verifyOnyxHealth` conservation & inert-module detection, transient `408`/`425`/`429`/`5xx`/network retry + `404` fast-fail, `getTxProof` (incl. `tx_result.code != 0` rejection & `validateTxHash`), mainnet write block (`gnoland-1` / `mainnet` / unknown), `shellQuote` + `formatKeyArg` injection defense, `NaN` query clamping, HTTPS-only URLs, ABCI error surfacing |
| **Web Playground & Onyx** | `cd web && npm test` | **27 / 27** | Exact TS mirror parity (incl. 100-step multi-actor fuzz mirror), 4/4 Breaker Lab suites, resilient Onyx RPC retry/multi-endpoint failover & offline fallback, batch 28-TX cryptographic proof verification (incl. `tx_result.code != 0` & malformed base64 guards), live `EscrowBalance` + `hearthguild/v0` eligibility + `vm/qrender`, 15-tool MCP Inspector (Live Onyx ABCI & Simulator, `keyName` shell quoting, `deadlineBlocks` & positive-ID validation), 11/11 `/diag` checks |

| Security Invariant | Enforced Property | Primary Gno Test Proof |
|---|---|---|
| **Double-Claim & Replay Prevention** | Claimed/Submitted/Disputed/Settled/Cancelled bounties reject re-claims, double-settles, double-cancels, and double-resolves with zero balance drift. | `TestDoubleClaimAndTerminalStateReplayGuards` |
| **Strict Role Access Control** | Non-sponsors cannot cancel/revise/settle; non-claimants cannot submit; non-parties cannot dispute; non-arbiters and conflicted arbiters (`arbiter == sponsor \|\| claimant`) cannot resolve. | `TestUnauthorizedAccessControlMatrix` |
| **Exact Multi-Donor Conservation & Stateful Fuzz** | Across prime contributions (`100001 + 100003 + 100007 + 100009`), 500 randomized `(escrow, bps)` pairs, and 180 interleaved multi-actor transitions across all 14 entrypoints, `EscrowBalance(realm) == totalEscrowUgnot`, `sum(balances) == totalMinted`, and `sum(SponsoredUgnot) == totalEscrow + totalSettled` hold to the last `1 wugnot`. | `TestMultiDonorProRataAccountingConservationTable`, `TestStatefulMultiActorFuzzInvariants`, `TestComputeSplitPropertyFuzz` |
| **Zero / Negative / Overflow / Cap Guards** | Rejects `<= 0`, dust `< 100,000`, cumulative `> MaxEscrowUgnot (10^12)`, and `> 20` distinct external donors while allowing repeat top-ups from existing donors. | `TestSponsorSelfTopUpExternalDonorCapAndCeiling`, `TestInputValidationBoundariesAndLookupZeroValues` |
| **Exact Timeout Liveness Boundaries** | `ReleaseExpiredClaim`, `ExpireSubmission`, and `ExpireDispute` abort at `deadline - 1`, succeed at exact `deadline`, clear stale proofs, decrement `ClaimedCount`, and preserve unrated status on auto-settle. | `TestVoluntaryClaimReleaseAndReclaimPreservesDonorCustody`, `TestReviewAndDisputeTimeoutOffByOneBoundaries` |
| **Cross-Realm Eligibility & Render Caps** | `hearthguild/v0.CheckEligibility` updates atomically across `ApproveAndSettle`, `ExpireSubmission`, and `ExpireDispute` while bounding rendered endorsement tables to 25 rows. | `TestEligibilityAfterAutoSettleAndZeroPayoutDispute`, `TestGuildHomeEndorsementRenderCapAt25` |
| **`Render(path)` Injection & Unicode Safety** | Multi-byte Unicode fold vectors (`İ`, `İİİ`, `ßİ`), mixed-case `<gNo-*>`, `$math`, Markdown `\|`/`#` breakouts, inline `<script>` slots, and non-HTTPS proof links are neutralized across every route. | `TestRenderXSSMarkdownAndUnicodeInjectionMatrix`, `TestGuildRenderXSSAndUnicodeNeutralization` |

---

## Local Development & Verification

### Prerequisites

- **Gno v1.8.0** toolchain (`gno`, `gnodev`, `gnokey`) and matching `GNOROOT` (`gnolang/gno` tag `v1.8.0`)
- **Node.js 20+** and `npm`

### 1. Run Full Test & Lint Suite

```bash
./scripts/test-all.sh
```

This runs:
- `gno test -v ./p/... ./r/...`: **50/50 tests** (`16` `hearthcore/v0`, `26` `hearthbounty/v1`, `8` `hearthguild/v0`)
- `gno lint ./p/... ./r/...`: **0 errors, 0 warnings**
- `cd mcp-server && npm test`: **21/21** TypeScript strict build, retry/proof RPC, shell-quoting, `NaN`-clamping, `hearthguild/v0`, and MCP wire-protocol tests (15 tools)
- `cd web && npm test && npm run build`: **27/27** Playground, 100-step TS fuzz mirror, Breaker Lab, resilient Onyx RPC/failover/28-TX batch verifier/`vm/qrender`, 15-tool MCP Inspector, and `/diag` tests + Vite production build

---

## Honest Trade-offs & Known Limitations

Every deployed `.gno` file in this repository remains byte-exact with live Onyx (`hearthcore/v0`, `hearthbounty/v1`, `hearthguild/v0`). We call out four deliberate trade-offs and `v2` upgrade targets transparently:

1. **External-donor conflict check in `ResolveDispute`:** Deployed `hearthbounty/v1` blocks `caller == b.Sponsor || caller == b.Claimant` in `ResolveDispute`, while keeping external-donor conflict exclusion (`b.DonorShares.Has(string(caller))`) out of `v1` to avoid breaking byte-exact Onyx parity. Operationally this is mitigated by rotating `arbiter` to a neutral DAO multisig (`SetArbiter`) and by permissionless `ExpireDispute` (50/50 pro-rata fallback). Full donor-conflict exclusion is planned for `v2`.
2. **Leaderboard and filtered-pagination scan complexity:** `rankedProfiles()` iterates `profiles` (`O(P log P)` deterministic 4-key sort), and `renderHomePage` / `renderCategory` linearly skip earlier records over `bounties.ReverseIterate`. Both stay well within gas limits at early guild scale (`<1,000` profiles/bounties), with composite secondary AVL indices planned for `v2`.
3. **Immutable `hearthcore/v0.NeutralizeGnoTags` helper:** The legacy `strings.ToLower` version remains frozen on-chain inside `hearthcore/v0` (block `#1,374,766`) for immutability. Both `hearthbounty/v1` and `hearthguild/v0` exclusively call the hardened byte-indexed ASCII `hearthbounty/v1.NeutralizeGnoTags` (verified immune to Turkish `U+0130` `'İ'` expansion).
4. **Single-token `wugnot` escrow & public testnet RPC availability:** Settlement in `v1` is strictly locked to 1:1 `ugnot`-backed `wugnot` via `r/nt/grc20reg/v0` (multi-GRC20 allowlists are slated for `v2`). Because the static GitHub Pages workbench queries public Onyx RPC directly from the browser without a centralized backend proxy, it implements automatic transient retry (`408`/`425`/`429`/`5xx`), configurable multi-endpoint failover, direct `gnoweb` explorer links, and an offline TypeScript simulator + Breaker Lab fallback.

### 2. Connect `hearthbounty-mcp` to Live Onyx (`onyx-1`)

```json
{
  "mcpServers": {
    "hearthbounty": {
      "command": "node",
      "args": ["/path/to/gno-tavern/mcp-server/dist/src/server.js"],
      "env": {
        "HEARTH_RPC_URL": "https://rpc.onyx.testnets.gno.land:443",
        "HEARTH_CHAIN_ID": "onyx-1",
        "HEARTH_REALM_PATH": "gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1",
        "HEARTH_GUILD_PATH": "gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0",
        "HEARTH_GNOWEB_URL": "https://onyx.testnets.gno.land"
      }
    }
  }
}
```

### 3. Deploy Your Own Namespace to Onyx (`onyx-1`)

```bash
GNO_KEY_NAME=my-onyx-key \
GNO_NAMESPACE=<your-g1-address-or-handle> \
./scripts/deploy-onyx.sh
```

---

## License

MIT License. Built for the **Gnome Tavern Hackathon | Gno.land** on DoraHacks.
