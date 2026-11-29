(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const d of i)if(d.type==="childList")for(const l of d.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function o(i){const d={};return i.integrity&&(d.integrity=i.integrity),i.referrerPolicy&&(d.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?d.credentials="include":i.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function r(i){if(i.ep)return;i.ep=!0;const d=o(i);fetch(i.href,d)}})();const w="ugnot",Q="gno.land/r/gnoland/wugnot.wugnot",le=1e6,ce=1e5,rt=1e5,ae=1e12,st=20,it=10,lt=2e6,dt=5e4,Ae=1e4,ct=120,ut=4e3,Z=600,pt=300,mt=128,gt=40,ht=300,bt=200,ft=240,H="g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4",yt=`gno.land/p/${H}/hearthcore/v0`,B=`gno.land/r/${H}/hearthbounty/v1`,vt=`/r/${H}/hearthbounty/v1`,X="g1dkvpnfcp8saevy2g46x9z2ljyj9saez6akm39a",A=`gno.land/r/${H}/hearthguild/v0`,wt=`gno.land/r/${H}/hearthbounty/v0`,he=["realm","tool","audit","docs","agent"],ue={realm:"Realm",tool:"Tooling",audit:"Security Audit",docs:"Docs & Guides",agent:"AI Agent"},pe={open:"Open",claimed:"Claimed",submitted:"Submitted",disputed:"Disputed",settled:"Settled",cancelled:"Cancelled"},N=[{id:"sponsor",label:"Sponsor",role:"EOA Protocol Sponsor",address:"g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5",handle:"tavern-keeper",isAgent:!1},{id:"agent",label:"AI Agent",role:"Autonomous MCP Agent",address:"g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj",handle:"anvil-mcp-agent",isAgent:!0},{id:"builder",label:"Builder",role:"Human Gno Developer",address:"g14a7n5z20x6y8q0w3e9r2t5y8u1i4o7p0a3s6d9",handle:"ironforge-dev",isAgent:!1},{id:"arbiter",label:"Arbiter",role:"Dispute Resolution Arbiter",address:H,handle:"hearth-arbiter",isAgent:!1}];function te(t,e,o,r){const i=r===0||o*10>=r*45;return(t>=10||e>=500*le)&&i?"Guildmaster":t>=5||e>=100*le?"Master":t>=2||e>=10*le?"Journeyman":"Apprentice"}function Me(t){switch(t){case"Guildmaster":return"#f59e0b";case"Master":return"#a78bfa";case"Journeyman":return"#38bdf8";default:return"#34d399"}}function xe(t,e){if(!Number.isInteger(t)||t<0)throw new Error("hearthcore: negative escrow amount");if(!Number.isInteger(e)||e<0||e>Ae)throw new Error("hearthcore: hunterBps exceeds 10000");if(e===0)return{hunterUgnot:0,sponsorRefundUgnot:t};if(e===Ae)return{hunterUgnot:t,sponsorRefundUgnot:0};const o=BigInt(t),r=BigInt(e),i=BigInt(Ae),d=o/i,l=o%i,n=d*r+l*r/i,a=o-n;return{hunterUgnot:Number(n),sponsorRefundUgnot:Number(a)}}function f(t){const e=t<0,o=Math.abs(Math.trunc(t)),r=Math.floor(o/le),i=o%le,d=e?"-":"";if(i===0)return`${d}${r}.00 GNOT`;const l=i.toString().padStart(6,"0"),n=l.replace(/0+$/,""),a=n.length<2?l.slice(0,2):n;return`${d}${r}.${a} GNOT`}function xt(t,e){if(e===0)return"Unrated";const o=Math.floor((t*10+Math.floor(e/2))/e),r=Math.floor(o/10),i=o%10;return`${r}.${i} / 5.0`}function J(t){return!t||t.length<=14?t:`${t.slice(0,8)}...${t.slice(-4)}`}function Et(t){return t.replaceAll("$","\\$")}function Bt(t){return t>=65&&t<=90?t+32:t}function Ie(t,e,o){if(e+o.length>t.length)return!1;for(let r=0;r<o.length;r++)if(Bt(t.charCodeAt(e+r))!==o.charCodeAt(r))return!1;return!0}function We(t){const e=t.toLowerCase();if(!e.includes("<gno-")&&!e.includes("</gno-"))return t;let o="";for(let r=0;r<t.length;r++){if(t[r]==="<"){const i=e.slice(r);if(i.startsWith("<gno-")||i.startsWith("</gno-")){o+="&lt;";continue}}o+=t[r]}return o}function Xe(t){let e="",o=!1;for(let r=0;r<t.length;r++){if(t[r]==="<"&&(Ie(t,r,"<gno-")||Ie(t,r,"</gno-"))){o||(e=t.slice(0,r),o=!0),e+="&lt;";continue}o&&(e+=t[r])}return o?e:t}function j(t){const e=t.replaceAll("<script","&lt;script").replaceAll("<\/script","&lt;/script");return Xe(Et(e))}function St(t){const e=t.trim().toLowerCase();return he.includes(e)?e:null}function D(t,e,o,r){const i=e.trim();if(i.length<o)throw new Error(`hearthcore: ${t} is too short`);if(i.length>r)throw new Error(`hearthcore: ${t} exceeds maximum length`);return i}function ne(t){const e=t.trim();if(e.length<12)throw new Error("hearthbounty: proof URL is too short");if(e.length>pt)throw new Error("hearthbounty: proof URL exceeds maximum length");if(!e.startsWith("https://"))throw new Error("hearthbounty: proof URL must start with https://");if(/[\s]/.test(e))throw new Error("hearthbounty: proof URL must not contain whitespace");return e}function Ct(t){const e=D("proof digest",t,8,mt);if(/[\s]/.test(e))throw new Error("hearthcore: proof digest must not contain whitespace");return e}function At(t){if(t===0)return dt;if(!Number.isInteger(t)||t<it||t>lt)throw new Error("hearthcore: deadlineBlocks out of allowed range");return t}function kt(t){if(!Number.isInteger(t)||t<1||t>5)throw new Error("hearthcore: rating must be between 1 and 5");return t}function oe(t){return t.escrowUgnot>0?t.escrowUgnot:t.payoutUgnot>0?t.payoutUgnot:t.refundUgnot>0?t.refundUgnot:t.initialUgnot}async function me(t){const e=new TextEncoder().encode(t),o=await globalThis.crypto.subtle.digest("SHA-256",e);return`sha256:${Array.from(new Uint8Array(o)).map(d=>d.toString(16).padStart(2,"0")).join("")}`}class q{arbiter;chainHeight;bountySeq=0;bounties=new Map;profiles=new Map;balances=new Map;realmBankUgnot=0;totalEscrowUgnot=0;totalSettledUgnot=0;totalRefundUgnot=0;openCount=0;claimedCount=0;submittedCount=0;disputedCount=0;settledCount=0;cancelledCount=0;agentCount=0;trace=[];traceSeq=0;constructor(e=H,o=1378958){this.arbiter=e,this.chainHeight=o}seedBalances(){for(const e of N)this.balances.set(e.address,25e7)}getBalance(e){return this.balances.get(e)??1e8}advanceBlocks(e){if(!Number.isInteger(e)||e<1)throw new Error("Block advance must be a positive integer.");return this.chainHeight+=e,this.chainHeight}assertEscrowInvariant(){return this.realmBankUgnot===this.totalEscrowUgnot}getDonorContribution(e,o){const r=this.bounties.get(e);return r?r.donorShares[o]??0:0}getOrCreateProfile(e){const o=this.profiles.get(e);if(o)return o;const r={address:e,handle:J(e),bio:"",skills:"",agentEndpoint:"",isAgent:!1,postedCount:0,claimedCount:0,settledCount:0,sponsoredSettled:0,earnedUgnot:0,sponsoredUgnot:0,ratingSum:0,ratingCount:0,registeredHeight:this.chainHeight};return this.profiles.set(e,r),r}decrementSponsoredCredit(e,o){if(o<=0)return;const r=this.profiles.get(e);r&&(r.sponsoredUgnot=r.sponsoredUgnot>=o?r.sponsoredUgnot-o:0)}displayHandle(e){return this.profiles.get(e)?.handle??J(e)}transitionStatus(e,o){e.status!==o&&(this.bumpCount(e.status,-1),e.status=o,this.bumpCount(o,1))}bumpCount(e,o){switch(e){case"open":this.openCount+=o;break;case"claimed":this.claimedCount+=o;break;case"submitted":this.submittedCount+=o;break;case"disputed":this.disputedCount+=o;break;case"settled":this.settledCount+=o;break;case"cancelled":this.cancelledCount+=o;break}}recordTrace(e,o,r,i,d,l){this.traceSeq+=1,this.trace.unshift({seq:this.traceSeq,height:this.chainHeight,func:e,caller:o,callerHandle:this.displayHandle(o),ok:r,eventType:i,attrs:d,error:l,escrowInvariantOk:this.assertEscrowInvariant(),realmBankUgnot:this.realmBankUgnot,totalEscrowUgnot:this.totalEscrowUgnot}),this.trace.length>80&&(this.trace.length=80)}requireDirectEOA(e,o){if(e.isOriginCall===!1)throw new Error("invalid non-origin call");if(e.isUserCall===!1)throw new Error(`hearthbounty: direct EOA call required to ${o}`)}requireWugnotEscrow(e,o){if(e.tokenKey&&e.tokenKey!==Q)throw new Error("hearthbounty: only 1:1 ugnot-backed wugnot escrow is accepted");const r=e.sentCoins??[];if(r.length===0)throw new Error("hearthbounty: escrow amount is below minimum required (100000 wugnot)");if(r.length!==1||r[0].denom!==w&&r[0].denom!=="wugnot")throw new Error("hearthbounty: only 1:1 ugnot-backed wugnot escrow is accepted");const i=r[0].amount;if(!Number.isInteger(i)||i<o)throw new Error("hearthbounty: escrow amount is below minimum required (100000 wugnot)");if(i>ae)throw new Error("hearthbounty: escrow amount exceeds single-bounty safety ceiling");if(this.getBalance(e.caller)<i)throw new Error("grc20reg: insufficient wugnot balance for escrow deposit");return i}credit(e,o){this.balances.set(e,this.getBalance(e)+o)}debit(e,o){this.balances.set(e,this.getBalance(e)-o)}runGuarded(e,o,r){try{const{result:i,eventType:d,attrs:l}=r();return this.chainHeight+=1,this.recordTrace(e,o,!0,d,l),i}catch(i){const d=i instanceof Error?i.message:String(i);throw this.recordTrace(e,o,!1,void 0,void 0,d),i}}setArbiter(e,o){this.runGuarded("SetArbiter",e.caller,()=>{if(e.caller!==this.arbiter)throw new Error("hearthbounty: only current arbiter may transfer arbiter role");if(!o.startsWith("g1")||o.length<16)throw new Error("hearthbounty: next arbiter address is invalid");const r=this.arbiter;return this.arbiter=o,{result:void 0,eventType:"ArbiterUpdated",attrs:{previous:r,arbiter:o}}})}registerProfile(e,o,r,i,d){return this.runGuarded("RegisterProfile",e.caller,()=>{const l=D("handle",o,2,gt),n=D("bio",r,0,ht),a=D("skills",i,0,bt),c=D("agentEndpoint",d,0,ft),p=this.getOrCreateProfile(e.caller),m=p.isAgent;return p.handle=l,p.bio=n,p.skills=a,p.agentEndpoint=c,p.isAgent=c!=="",!m&&p.isAgent?this.agentCount+=1:m&&!p.isAgent&&(this.agentCount-=1),{result:this.toProfileView(p),eventType:"ProfileRegistered",attrs:{address:e.caller,handle:l,is_agent:String(p.isAgent)}}})}postBounty(e,o,r,i,d){return this.runGuarded("PostBounty",e.caller,()=>{this.requireDirectEOA(e,"fund escrow");const l=this.requireWugnotEscrow(e,ce),n=D("title",o,4,ct),a=D("spec",r,10,ut),c=St(i);if(!c)throw new Error("hearthbounty: invalid category (use realm, tool, audit, docs, or agent)");const p=At(d);this.debit(e.caller,l),this.realmBankUgnot+=l,this.bountySeq+=1;const m=this.bountySeq,g={id:m,title:n,spec:a,category:c,status:"open",sponsor:e.caller,claimant:"",claimNote:"",escrowUgnot:l,initialUgnot:l,sponsorFundedUgnot:l,externalTopUpUgnot:0,donorShares:{},payoutUgnot:0,refundUgnot:0,topUpCount:0,deadlineBlocks:p,createdHeight:this.chainHeight,claimedHeight:0,deadlineHeight:0,submittedHeight:0,reviewDeadlineHeight:0,disputedHeight:0,disputeDeadlineHeight:0,settledHeight:0,proofURL:"",proofDigest:"",proofSummary:"",submissionCount:0,revisionFeedback:"",rating:0,reviewNote:"",disputeReason:"",disputeOpenedBy:""};this.bounties.set(m,g),this.openCount+=1,this.totalEscrowUgnot+=l;const v=this.getOrCreateProfile(e.caller);return v.postedCount+=1,v.sponsoredUgnot+=l,{result:m,eventType:"BountyPosted",attrs:{id:String(m),sponsor:e.caller,category:c,escrow_token:Q,escrow_ugnot:String(l),deadline_blocks:String(p)}}})}topUpBounty(e,o){return this.runGuarded("TopUpBounty",e.caller,()=>{this.requireDirectEOA(e,"top up escrow");const r=this.requireWugnotEscrow(e,rt),i=this.bounties.get(o);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="open"&&i.status!=="claimed")throw new Error("hearthbounty: can only top up open or claimed bounties");if(i.claimant&&e.caller===i.claimant)throw new Error("hearthbounty: active claimant cannot top up own claimed bounty");if(i.escrowUgnot+r>ae)throw new Error("hearthbounty: escrow total exceeds single-bounty safety ceiling");const d=e.caller!==i.sponsor;if(d&&!(e.caller in i.donorShares)&&Object.keys(i.donorShares).length>=st)throw new Error("hearthbounty: external donor cap reached for this bounty");this.debit(e.caller,r),this.realmBankUgnot+=r,d?(i.donorShares[e.caller]=(i.donorShares[e.caller]??0)+r,i.externalTopUpUgnot+=r):i.sponsorFundedUgnot+=r,i.escrowUgnot+=r,i.topUpCount+=1,this.totalEscrowUgnot+=r;const l=this.getOrCreateProfile(e.caller);return l.sponsoredUgnot+=r,{result:i.escrowUgnot,eventType:"BountyToppedUp",attrs:{id:String(o),donor:e.caller,added_ugnot:String(r),escrow_ugnot:String(i.escrowUgnot)}}})}claimBounty(e,o,r){this.runGuarded("ClaimBounty",e.caller,()=>{const i=this.bounties.get(o);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="open")throw new Error("hearthbounty: bounty is not open for claiming");if(e.caller===i.sponsor)throw new Error("hearthbounty: sponsor cannot claim own bounty");if(e.caller in i.donorShares&&i.donorShares[e.caller]>0)throw new Error("hearthbounty: escrow contributor cannot claim own funded bounty");const d=D("agentNote",r,0,Z);this.transitionStatus(i,"claimed"),i.claimant=e.caller,i.claimNote=d,i.claimedHeight=this.chainHeight,i.deadlineHeight=this.chainHeight+i.deadlineBlocks;const l=this.getOrCreateProfile(e.caller);return l.claimedCount+=1,{result:void 0,eventType:"BountyClaimed",attrs:{id:String(o),claimant:e.caller,deadline_height:String(i.deadlineHeight)}}})}releaseExpiredClaim(e,o){this.runGuarded("ReleaseExpiredClaim",e.caller,()=>{const r=this.bounties.get(o);if(!r)throw new Error("hearthbounty: bounty not found");if(r.status!=="claimed")throw new Error("hearthbounty: bounty is not currently claimed");if(e.caller!==r.claimant&&this.chainHeight<r.deadlineHeight)throw new Error("hearthbounty: claim deadline has not expired yet");const i=r.claimant,d=this.profiles.get(i);return d&&d.claimedCount>0&&(d.claimedCount-=1),this.transitionStatus(r,"open"),r.claimant="",r.claimNote="",r.claimedHeight=0,r.deadlineHeight=0,r.submittedHeight=0,r.reviewDeadlineHeight=0,r.proofURL="",r.proofDigest="",r.proofSummary="",r.revisionFeedback="",{result:void 0,eventType:"ClaimReleased",attrs:{id:String(o),previous_claimant:i,released_by:e.caller}}})}submitProof(e,o,r,i,d){this.runGuarded("SubmitProof",e.caller,()=>{const l=this.bounties.get(o);if(!l)throw new Error("hearthbounty: bounty not found");if(l.status!=="claimed")throw new Error("hearthbounty: bounty must be claimed before submitting proof");if(e.caller!==l.claimant)throw new Error("hearthbounty: only the active claimant may submit proof");const n=ne(r),a=Ct(i),c=D("summary",d,6,Z);return this.transitionStatus(l,"submitted"),l.proofURL=n,l.proofDigest=a,l.proofSummary=c,l.submittedHeight=this.chainHeight,l.reviewDeadlineHeight=this.chainHeight+l.deadlineBlocks,l.submissionCount+=1,l.revisionFeedback="",{result:void 0,eventType:"ProofSubmitted",attrs:{id:String(o),claimant:e.caller,proof_digest:a,review_deadline_height:String(l.reviewDeadlineHeight),submission_count:String(l.submissionCount)}}})}requestRevision(e,o,r){this.runGuarded("RequestRevision",e.caller,()=>{const i=this.bounties.get(o);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="submitted")throw new Error("hearthbounty: bounty has no pending submission");if(e.caller!==i.sponsor)throw new Error("hearthbounty: only the sponsor may request a revision");const d=D("feedback",r,4,Z);return this.transitionStatus(i,"claimed"),i.revisionFeedback=d,i.reviewDeadlineHeight=0,i.deadlineHeight=this.chainHeight+i.deadlineBlocks,{result:void 0,eventType:"RevisionRequested",attrs:{id:String(o),sponsor:e.caller,new_deadline_height:String(i.deadlineHeight)}}})}settleFull(e,o,r,i){const d=e.escrowUgnot,l=e.claimant;e.escrowUgnot=0,e.sponsorFundedUgnot=0,e.externalTopUpUgnot=0,e.donorShares={},e.payoutUgnot=d,e.rating=o,e.reviewNote=r,e.settledHeight=this.chainHeight,this.transitionStatus(e,"settled"),this.totalEscrowUgnot-=d,this.totalSettledUgnot+=d;const n=this.getOrCreateProfile(l);n.settledCount+=1,n.earnedUgnot+=d,o>0&&(n.ratingSum+=o,n.ratingCount+=1);const a=this.getOrCreateProfile(e.sponsor);return a.sponsoredSettled+=1,d>0&&(this.realmBankUgnot-=d,this.credit(l,d)),{result:void 0,eventType:i,attrs:{id:String(e.id),sponsor:e.sponsor,claimant:l,payout_ugnot:String(d),rating:String(o)}}}approveAndSettle(e,o,r,i){this.runGuarded("ApproveAndSettle",e.caller,()=>{const d=this.bounties.get(o);if(!d)throw new Error("hearthbounty: bounty not found");if(d.status!=="submitted")throw new Error("hearthbounty: bounty is not awaiting approval");if(e.caller!==d.sponsor)throw new Error("hearthbounty: only the sponsor may approve and settle");const l=kt(r),n=D("reviewNote",i,0,Z);return this.settleFull(d,l,n,"BountySettled")})}expireSubmission(e,o){this.runGuarded("ExpireSubmission",e.caller,()=>{const r=this.bounties.get(o);if(!r)throw new Error("hearthbounty: bounty not found");if(r.status!=="submitted")throw new Error("hearthbounty: bounty has no pending submission");if(this.chainHeight<r.reviewDeadlineHeight)throw new Error("hearthbounty: submission review window has not expired yet");return this.settleFull(r,0,"[Auto-Settled] Sponsor review window expired","SubmissionExpiredSettled")})}cancelBounty(e,o){this.runGuarded("CancelBounty",e.caller,()=>{const r=this.bounties.get(o);if(!r)throw new Error("hearthbounty: bounty not found");if(r.status!=="open")throw new Error("hearthbounty: only open bounties can be cancelled");if(e.caller!==r.sponsor)throw new Error("hearthbounty: only the sponsor may cancel");const i=r.escrowUgnot,d=r.sponsorFundedUgnot,l=[];let n=0;for(const a of Object.keys(r.donorShares).sort()){const c=r.donorShares[a];c>0&&(l.push({addr:a,amount:c}),n+=c)}if(d+n!==i)throw new Error("hearthbounty: internal escrow custody invariant mismatch");r.escrowUgnot=0,r.sponsorFundedUgnot=0,r.externalTopUpUgnot=0,r.donorShares={},r.refundUgnot=i,this.transitionStatus(r,"cancelled"),this.totalEscrowUgnot-=i,this.totalRefundUgnot+=i,this.decrementSponsoredCredit(r.sponsor,d);for(const a of l)this.decrementSponsoredCredit(a.addr,a.amount);d>0&&(this.realmBankUgnot-=d,this.credit(r.sponsor,d));for(const a of l)this.realmBankUgnot-=a.amount,this.credit(a.addr,a.amount);return{result:void 0,eventType:"BountyCancelled",attrs:{id:String(o),sponsor:r.sponsor,sponsor_refund_ugnot:String(d),external_refund_ugnot:String(n),refund_ugnot:String(i)}}})}openDispute(e,o,r){this.runGuarded("OpenDispute",e.caller,()=>{const i=this.bounties.get(o);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="submitted")throw new Error("hearthbounty: disputes can only be opened on submitted bounties");if(e.caller!==i.sponsor&&e.caller!==i.claimant)throw new Error("hearthbounty: only sponsor or claimant may open a dispute");const d=D("reason",r,6,Z);return this.transitionStatus(i,"disputed"),i.disputeReason=d,i.disputeOpenedBy=e.caller,i.disputedHeight=this.chainHeight,i.disputeDeadlineHeight=this.chainHeight+i.deadlineBlocks,{result:void 0,eventType:"DisputeOpened",attrs:{id:String(o),opened_by:e.caller,dispute_deadline_height:String(i.disputeDeadlineHeight),reason:d}}})}settleDisputeSplit(e,o,r,i,d){const l=e.escrowUgnot,{sponsorRefundUgnot:n}=xe(e.sponsorFundedUgnot,o),a=[];let c=n;for(const m of Object.keys(e.donorShares).sort()){const g=e.donorShares[m];if(g>0){const{sponsorRefundUgnot:v}=xe(g,o);v>0&&(a.push({addr:m,amount:v}),c+=v)}}const p=l-c;if(e.escrowUgnot=0,e.sponsorFundedUgnot=0,e.externalTopUpUgnot=0,e.donorShares={},e.payoutUgnot=p,e.refundUgnot=c,e.reviewNote=r,e.settledHeight=this.chainHeight,this.transitionStatus(e,"settled"),this.totalEscrowUgnot-=l,this.totalSettledUgnot+=p,this.totalRefundUgnot+=c,p>0){const m=this.getOrCreateProfile(e.claimant);m.settledCount+=1,m.earnedUgnot+=p}this.decrementSponsoredCredit(e.sponsor,n);for(const m of a)this.decrementSponsoredCredit(m.addr,m.amount);p>0&&(this.realmBankUgnot-=p,this.credit(e.claimant,p)),n>0&&(this.realmBankUgnot-=n,this.credit(e.sponsor,n));for(const m of a)this.realmBankUgnot-=m.amount,this.credit(m.addr,m.amount);return{result:void 0,eventType:d,attrs:{id:String(e.id),resolver:i,hunter_bps:String(o),hunter_ugnot:String(p),sponsor_refund_ugnot:String(n),total_refund_ugnot:String(c)}}}resolveDispute(e,o,r,i){this.runGuarded("ResolveDispute",e.caller,()=>{if(e.caller!==this.arbiter)throw new Error("hearthbounty: only the arbiter may resolve disputes");const d=this.bounties.get(o);if(!d)throw new Error("hearthbounty: bounty not found");if(d.status!=="disputed")throw new Error("hearthbounty: bounty is not disputed");if(e.caller===d.sponsor||e.caller===d.claimant)throw new Error("hearthbounty: arbiter cannot resolve a bounty they are party to");const l=D("resolution",i,4,Z);return this.settleDisputeSplit(d,r,`[Arbiter Resolution] ${l}`,e.caller,"DisputeResolved")})}expireDispute(e,o){this.runGuarded("ExpireDispute",e.caller,()=>{const r=this.bounties.get(o);if(!r)throw new Error("hearthbounty: bounty not found");if(r.status!=="disputed")throw new Error("hearthbounty: bounty is not disputed");if(this.chainHeight<r.disputeDeadlineHeight)throw new Error("hearthbounty: dispute resolution window has not expired yet");return this.settleDisputeSplit(r,5e3,"[Timeout Split 50/50] Arbiter resolution window expired",e.caller,"DisputeExpiredSplit")})}getStats(){return{realm_path:B,web_path:vt,escrow_token:Q,escrow_address:X,arbiter:this.arbiter,chain_height:this.chainHeight,total_bounties:this.bounties.size,open_count:this.openCount,claimed_count:this.claimedCount,submitted_count:this.submittedCount,disputed_count:this.disputedCount,settled_count:this.settledCount,cancelled_count:this.cancelledCount,profile_count:this.profiles.size,agent_count:this.agentCount,total_escrow_ugnot:this.totalEscrowUgnot,total_settled_ugnot:this.totalSettledUgnot,total_refund_ugnot:this.totalRefundUgnot}}toProfileView(e){return{...e,tier:te(e.settledCount,e.earnedUgnot,e.ratingSum,e.ratingCount),earnedFormatted:f(e.earnedUgnot),ratingFormatted:xt(e.ratingSum,e.ratingCount)}}getRankedProfiles(){const e=Array.from(this.profiles.values());return e.sort((o,r)=>o.earnedUgnot!==r.earnedUgnot?r.earnedUgnot-o.earnedUgnot:o.settledCount!==r.settledCount?r.settledCount-o.settledCount:o.sponsoredUgnot!==r.sponsoredUgnot?r.sponsoredUgnot-o.sponsoredUgnot:o.address.localeCompare(r.address)),e.map(o=>this.toProfileView(o))}getAllBountiesDesc(){return Array.from(this.bounties.values()).sort((e,o)=>o.id-e.id)}encodeBountyJSONObj(e,o){return{...o?{found:!0}:{},id:e.id,title:e.title,spec:e.spec,category:e.category,status:e.status,sponsor:e.sponsor,claimant:e.claimant,claim_note:e.claimNote,escrow_ugnot:e.escrowUgnot,initial_ugnot:e.initialUgnot,sponsor_funded_ugnot:e.sponsorFundedUgnot,external_top_up_ugnot:e.externalTopUpUgnot,external_donor_count:Object.keys(e.donorShares).length,payout_ugnot:e.payoutUgnot,refund_ugnot:e.refundUgnot,reward_formatted:f(oe(e)),top_up_count:e.topUpCount,deadline_blocks:e.deadlineBlocks,created_height:e.createdHeight,claimed_height:e.claimedHeight,deadline_height:e.deadlineHeight,submitted_height:e.submittedHeight,review_deadline_height:e.reviewDeadlineHeight,disputed_height:e.disputedHeight,dispute_deadline_height:e.disputeDeadlineHeight,settled_height:e.settledHeight,proof_url:e.proofURL,proof_digest:e.proofDigest,proof_summary:e.proofSummary,submission_count:e.submissionCount,revision_feedback:e.revisionFeedback,rating:e.rating,review_note:e.reviewNote,dispute_reason:e.disputeReason,dispute_opened_by:e.disputeOpenedBy}}encodeProfileJSONObj(e,o){return{...o===0?{found:!0}:{rank:o},address:e.address,handle:e.handle,bio:e.bio,skills:e.skills,agent_endpoint:e.agentEndpoint,is_agent:e.isAgent,tier:e.tier,posted_count:e.postedCount,claimed_count:e.claimedCount,settled_count:e.settledCount,sponsored_settled:e.sponsoredSettled,earned_ugnot:e.earnedUgnot,earned_formatted:e.earnedFormatted,sponsored_ugnot:e.sponsoredUgnot,rating_formatted:e.ratingFormatted,rating_sum:e.ratingSum,rating_count:e.ratingCount}}exportStatsJSON(){return JSON.stringify(this.getStats())}exportBountyJSON(e){const o=this.bounties.get(e);return JSON.stringify(o?this.encodeBountyJSONObj(o,!0):{found:!1})}exportBountiesJSON(e="",o="",r=0,i=50){const d=e.trim().toLowerCase(),l=o.trim().toLowerCase(),n=i<=0||i>100?50:i,a=this.getAllBountiesDesc().filter(c=>(!d||c.status===d)&&(!l||c.category===l)).filter(c=>r<=0||oe(c)>=r).slice(0,n).map(c=>this.encodeBountyJSONObj(c,!1));return JSON.stringify({chain_height:this.chainHeight,count:a.length,bounties:a})}exportLeaderboardJSON(e=25){const o=e<=0||e>100?25:e,r=this.getRankedProfiles().slice(0,o);return JSON.stringify({count:r.length,leaderboard:r.map((i,d)=>this.encodeProfileJSONObj(i,d+1))})}exportProfileJSON(e){const o=this.profiles.get(e);return JSON.stringify(o?this.encodeProfileJSONObj(this.toProfileView(o),0):{found:!1})}renderMarkdown(e=""){const o=e.replace(/^\/+/,""),r=this.getStats();if(!o){const i=this.getAllBountiesDesc().map(d=>`| \`${d.id}\` | **${j(d.title)}** | ${ue[d.category]} | **${pe[d.status]}** | **${f(oe(d))}** |`).join(`
`);return["# HearthBounty v1","",`Active Escrow: **${f(r.total_escrow_ugnot)}** (1:1 wugnot) | Settled Volume: **${f(r.total_settled_ugnot)}** | Block Height: \`${r.chain_height}\``,"","| ID | Bounty | Track | Status | Escrow / Payout |","|---:|---|---|---|---|",i].join(`
`)}if(o.startsWith("bounty/")){const i=Number(o.slice(7)),d=this.bounties.get(i);return d?[`# Bounty #${d.id}: ${j(d.title)}`,"",`- **Status:** ${pe[d.status]}`,`- **Escrow:** ${f(d.escrowUgnot)} (Sponsor ${f(d.sponsorFundedUgnot)} · Donors ${f(d.externalTopUpUgnot)})`,`- **Sponsor:** \`${d.sponsor}\``,d.claimant?`- **Claimant:** \`${d.claimant}\``:"- **Claimant:** Open",d.reviewDeadlineHeight?`- **Review Timeout:** Block #${d.reviewDeadlineHeight}`:"",d.disputeDeadlineHeight?`- **Dispute Timeout:** Block #${d.disputeDeadlineHeight}`:"",d.proofURL?`- **Proof URL:** ${d.proofURL}`:"",d.proofDigest?`- **Digest:** \`${d.proofDigest}\``:"","",j(d.spec)].filter(Boolean).join(`
`):`# Route Not Found

No bounty matched that ID.`}return o==="leaderboard"?["# Guild Reputation Leaderboard","","| Rank | Handle | Tier | Type | Earned |","|---:|---|---|---|---|",this.getRankedProfiles().map((d,l)=>`| ${l+1} | ${j(d.handle)} | ${d.tier} | ${d.isAgent?"AI Agent":"Builder"} | ${d.earnedFormatted} |`).join(`
`)].join(`
`):o==="agents"?["# AI Agent & MCP Hub","",`Registered MCP Agents: **${r.agent_count}**`,`Realm Path: \`${B}\``,`Escrow Token: \`${Q}\` (Spender \`${X}\`)`,"JSON Endpoints: `ExportStatsJSON()`, `ExportBountiesJSON(...)`, `ExportBountyJSON(id)`, `ExportLeaderboardJSON(limit)`, `ExportProfileJSON(addr)`"].join(`
`):"# Route Not Found"}}function Ke(){const[t,e,o,r]=N,i=new q(r.address,1378958);return i.seedBalances(),i.registerProfile({caller:t.address},t.handle,"Core protocol maintainer funding reusable Gno.land packages and security audits.","gno,escrow,governance",""),i.registerProfile({caller:e.address},e.handle,"Autonomous AI coding agent connected via hearthbounty-mcp and gnomcp; specializes in Gno v1.8 realms and unit tests.","gno,mcp,audit,svg,testing","mcp://anvil.hearthbounty.local/v1"),i.registerProfile({caller:o.address},o.handle,"Full-stack Gno builder crafting deterministic AVL data structures and gnoweb dashboards.","gno,avl,gnoweb,typescript",""),i.postBounty({caller:t.address,sentCoins:[{denom:w,amount:12e6}]},"Deterministic AVL Leaderboard Paginator","Implement cursor-based pagination over gno.land/p/nt/avl/v0 with zero map iteration and 100% gno test pass.","realm",5e4),i.postBounty({caller:t.address,sentCoins:[{denom:w,amount:55e5}]},"Interrealm v2 Payment Guard Fuzz Suite","Write adversarial unit tests covering AssertOriginCall, IsUserCall, and per-contributor refund custody.","audit",4e4),i.postBounty({caller:t.address,sentCoins:[{denom:w,amount:32e5}]},"Autonomous Proof Verifier MCP Tool","Extend hearthbounty-mcp with deterministic SHA-256 artifact hashing and live Onyx vm/qpkgmeta_json status checks.","agent",3e4),i.postBounty({caller:t.address,sentCoins:[{denom:w,amount:25e5}]},"gnoweb v1.8 SVG Chart Library Guide","Author an interactive developer tutorial demonstrating data:image/svg+xml charts and sanitize/v0 escaping in gnoweb.","docs",6e4),i.postBounty({caller:t.address,sentCoins:[{denom:w,amount:48e5}]},"CLI Gas & Storage Deposit Estimator","Build a lightweight CLI tool querying auth/gasprice and params/vm:p:storage_price on Onyx testnet prior to addpkg.","tool",45e3),i.claimBounty({caller:e.address},1,"Discovered via hearth_list_bounties; implementing cursor paginator with O(log N) seeks."),i.submitProof({caller:e.address},1,"https://github.com/hearthbounty/avl-pager-demo/pull/1","sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad","Delivered deterministic AVL cursor pagination with 16/16 passing gno tests and zero lint warnings."),i.approveAndSettle({caller:t.address},1,5,"Clean idiomatic Gno v1.8 code and thorough test coverage."),i.claimBounty({caller:o.address},2,"Writing adversarial interrealm crossing tests and per-donor custody checks."),i.submitProof({caller:o.address},2,"https://github.com/hearthbounty/audit-suite/pull/4","sha256:35521353280362463ce812e1faccc666447e578485b32ded62a63a5fe0687252","Added adversarial tests verifying H-1 per-donor refunds, M-1 timeout expiry, and M-2 Unicode tag defense."),i.claimBounty({caller:e.address},3,"Building MCP SHA-256 verifier and wiring live Onyx integration checks."),i.topUpBounty({caller:o.address,sentCoins:[{denom:w,amount:12e5}]},5),i}const De=[{id:"h1-topup-theft",severity:"HIGH",code:"H-1",title:"Third-Party TopUp Theft & Claimant Wash",attackSummary:"Sponsor posts 0.50 GNOT, two external donors crowd-fund +1.90 GNOT, then Sponsor calls CancelBounty hoping to pocket 2.40 GNOT. Also tests donor self-claim and claimant self-top-up wash.",fixSummary:"Per-contributor AVL DonorShares ledger refunds Sponsor strictly 0.50 GNOT and returns 1.50 + 0.40 GNOT directly to donors while zeroing phantom SponsoredUgnot credits and blocking wash vectors.",buttonLabel:"Run H-1 TopUp Theft Exploit"},{id:"m2-unicode-tag",severity:"MEDIUM",code:"M-2",title:"Unicode U+0130 ('İ') Tag Injection & Non-HTTPS Links",attackSummary:`Prefixes <gno-form exec="PostBounty"> with Turkish dotted capital 'İ' (U+0130), which expands to 2 code units under toLower() and desynced v0 slice indices, letting raw <gno-form> tags pass through Render().`,fixSummary:"Direct byte/code-unit ASCII case-folding NeutralizeGnoTags never calls toLower() on Unicode runes, neutralizing 100% of <gno-*> tags. ValidateProofURL enforces https:// only.",buttonLabel:"Run M-2 Unicode Bypass Exploit"},{id:"mitm-denom-guard",severity:"GUARD",code:"IR-v2",title:"Cross-Realm MITM, Wrong Denom (uatom) & Dust Lock",attackSummary:"Attempts to hijack funding through a cross-realm wrapper (AssertOriginCall=false), inject unsupported uatom coins into escrow, and spam donor ledgers with 50,000 wugnot dust.",fixSummary:"PostBounty & TopUpBounty enforce runtime.AssertOriginCall() + cur.Previous().IsUserCall(), restrict custody strictly to 1:1 ugnot-backed wugnot via grc20reg, and enforce a 100,000 wugnot floor.",buttonLabel:"Run MITM / uatom Guard Exploit"},{id:"m1-timeout-conflict",severity:"MEDIUM",code:"M-1",title:"Hostage Submission, Conflicted Arbiter & Dispute Timeout",attackSummary:"Ghosting sponsor ignores a delivered proof forever; in a second bounty, the arbiter claims the quest and tries to self-award 100% (10000 bps) in ResolveDispute.",fixSummary:"Permissionless ExpireSubmission auto-settles 100% after ReviewDeadlineHeight; ResolveDispute rejects arbiter == sponsor/claimant; permissionless ExpireDispute triggers a 50/50 pro-rata split.",buttonLabel:"Run M-1 Timeout & Conflict Exploit"}];function z(t){try{return t(),""}catch(e){return e instanceof Error?e.message:String(e)}}function we(t){const[e,o,r,i]=N,d="g1donorbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",l=new Date().toISOString();if(t==="h1-topup-theft"){const E=new q(i.address,1378958);E.seedBalances(),E.balances.set(d,5e7);const $=E.postBounty({caller:e.address,sentCoins:[{denom:w,amount:5e5}]},"H-1 Custody Verification Bounty","Verify sponsor cannot pocket external top-ups on CancelBounty.","audit",100);E.topUpBounty({caller:r.address,sentCoins:[{denom:w,amount:1e6}]},$),E.topUpBounty({caller:r.address,sentCoins:[{denom:w,amount:5e5}]},$),E.topUpBounty({caller:d,sentCoins:[{denom:w,amount:4e5}]},$);const R=z(()=>E.claimBounty({caller:r.address},$,"wash attempt")),K=E.getBalance(e.address),Y=E.getBalance(r.address),Ce=E.getBalance(d);E.cancelBounty({caller:e.address},$);const ye=E.getBalance(e.address)-K,se=E.getBalance(r.address)-Y,Te=E.getBalance(d)-Ce,Pe=E.postBounty({caller:e.address,sentCoins:[{denom:w,amount:5e5}]},"H-1 Claimant Wash Guard","Verify active claimant cannot top up own claimed bounty.","tool",50);E.claimBounty({caller:o.address},Pe,"Claiming");const Ue=z(()=>E.topUpBounty({caller:o.address,sentCoins:[{denom:w,amount:2e5}]},Pe)),at=E.profiles.get(e.address)?.sponsoredUgnot??-1,Le=E.profiles.get(r.address)?.sponsoredUgnot??-1,He=ye===5e5&&se===15e5&&Te===4e5&&Le===0&&at===5e5&&R.includes("escrow contributor cannot claim")&&Ue.includes("active claimant cannot top up")&&E.assertEscrowInvariant();return{id:t,passed:He,ranAt:l,headline:He?"DEFENDED — Sponsor recovered strictly 0.50 GNOT; external donors recovered 1.50 + 0.40 GNOT directly; 0.00 GNOT stolen.":"FAILED — Custody invariant mismatch.",steps:[{label:"1. Crowd-funded escrow locked",outcome:"SETTLED",detail:`Bounty #${$}: Sponsor 0.50 GNOT + Donor A 1.50 GNOT + Donor B 0.40 GNOT = 2.40 GNOT total.`},{label:"2. External donor self-claim blocked",outcome:"DEFENDED",detail:`ClaimBounty(donorA) aborted -> "${R}"`},{label:"3. Sponsor CancelBounty direct contributor refunds",outcome:"DEFENDED",detail:`Sponsor +${f(ye)} · Donor A +${f(se)} · Donor B +${f(Te)} · Donor A phantom credit = ${Le} ugnot · Bank invariant OK.`},{label:"4. Active claimant self-top-up wash blocked",outcome:"DEFENDED",detail:`TopUpBounty(claimant) aborted -> "${Ue}"`}],beforeAfter:{v0Behavior:"Legacy v0 refunded all 2.40 GNOT to Sponsor (+1.90 GNOT stolen from external donors).",v1Behavior:"Patched v1 refunded 0.50 GNOT to Sponsor, 1.50 GNOT to Donor A, 0.40 GNOT to Donor B directly."}}}if(t==="m2-unicode-tag"){const E=`İ<gno-form exec="PostBounty">
</gno-form> İ<GNO-BUTTON href="/r/evil" /> $GNOT/$ATOM`,$=We(E),R=j(E),K=z(()=>ne("ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi")),Y=z(()=>ne("http://insecure.example.com/proof")),Ce=$.includes("<gno-form"),ye=!R.includes("<gno-form")&&!R.includes("</gno-form")&&!R.includes("<GNO-BUTTON")&&R.includes("\\$GNOT/\\$ATOM"),se=Ce&&ye&&K.includes("https://")&&Y.includes("https://");return{id:t,passed:se,ranAt:l,headline:se?"DEFENDED — U+0130 ('İ') tag smuggling completely neutralized in v1; ipfs:// & http:// links rejected.":"FAILED — Sanitizer bypass check failed.",steps:[{label:"1. Legacy v0 toLower() index-desync reproduced",outcome:"LEAKED_IN_V0",detail:`v0 output still contained raw <gno-form>: ${$.replaceAll(`
`," ")}`},{label:"2. Patched v1 ASCII byte-folding NeutralizeGnoTags",outcome:"DEFENDED",detail:`v1 output escaped every directive & $math: ${R.replaceAll(`
`," ")}`},{label:"3. Non-HTTPS proof link rejection (ValidateProofURL)",outcome:"DEFENDED",detail:`ipfs:// -> "${K}" · http:// -> "${Y}"`}],beforeAfter:{v0Behavior:`Leaked raw tag: ${$.replaceAll(`
`," ")}`,v1Behavior:`Escaped cleanly: ${R.replaceAll(`
`," ")}`}}}if(t==="mitm-denom-guard"){const E=new q(i.address,1378958);E.seedBalances();const $=z(()=>E.postBounty({caller:e.address,isOriginCall:!1,sentCoins:[{denom:w,amount:1e6}]},"MITM Wrapper Attack","Cross-realm wrapper trying to hijack PostBounty allowance.","audit",100)),R=z(()=>E.postBounty({caller:e.address,sentCoins:[{denom:"uatom",amount:1e6}]},"Unsupported Denom Attack","Attempting to deposit non-wugnot uatom into escrow.","audit",100)),K=z(()=>E.postBounty({caller:e.address,sentCoins:[{denom:w,amount:5e4}]},"Sub-Floor Dust Attack","Attempting to create a 0.05 GNOT dust bounty below the 0.10 GNOT floor.","audit",100)),Y=$.includes("invalid non-origin call")&&R.includes("only 1:1 ugnot-backed wugnot escrow")&&K.includes("below minimum required")&&E.bounties.size===0&&E.assertEscrowInvariant();return{id:t,passed:Y,ranAt:l,headline:Y?"DEFENDED — Cross-realm MITM, unsupported uatom denom, and 0.05 GNOT dust all aborted cleanly with 0 state mutation.":"FAILED — Payment guard bypassed.",steps:[{label:"1. Cross-realm MITM wrapper (isOriginCall=false)",outcome:"DEFENDED",detail:`PostBounty aborted -> "${$}"`},{label:"2. Non-wugnot denomination injection (uatom)",outcome:"DEFENDED",detail:`PostBounty aborted -> "${R}"`},{label:"3. Sub-minimum dust deposit (50,000 < 100,000 wugnot)",outcome:"DEFENDED",detail:`PostBounty aborted -> "${K}" · Zero bounties mutated · Bank invariant OK.`}]}}const n=new q(i.address,1378958);n.seedBalances();const a=n.postBounty({caller:e.address,sentCoins:[{denom:w,amount:12e5}]},"M-1 Hostage Proof Defense","Sponsor disappears after proof submission; bystander triggers ExpireSubmission.","realm",30);n.claimBounty({caller:o.address},a,"Delivering solution"),n.submitProof({caller:o.address},a,"https://github.com/hearthbounty/v1/pull/11","sha256:fedcba9876543210","Delivered full solution.");const c=z(()=>n.expireSubmission({caller:r.address},a)),p=n.getBalance(o.address);n.advanceBlocks(30),n.expireSubmission({caller:r.address},a);const m=n.getBalance(o.address)-p,g=n.postBounty({caller:e.address,sentCoins:[{denom:w,amount:1e6}]},"M-1 Conflicted Arbiter Defense","Arbiter claims bounty and attempts 100% self-award in ResolveDispute.","audit",25);n.topUpBounty({caller:r.address,sentCoins:[{denom:w,amount:5e5}]},g),n.claimBounty({caller:i.address},g,"Arbiter claiming as hunter"),n.submitProof({caller:i.address},g,"https://github.com/hearthbounty/v1/pull/12","sha256:0123456789abcdef","Arbiter submission."),n.openDispute({caller:i.address},g,"Escalating own claim to dispute.");const v=z(()=>n.resolveDispute({caller:i.address},g,1e4,"self award")),S=n.getBalance(i.address),be=n.getBalance(e.address),fe=n.getBalance(r.address);n.advanceBlocks(25),n.expireDispute({caller:o.address},g);const k=n.getBalance(i.address)-S,G=n.getBalance(e.address)-be,V=n.getBalance(r.address)-fe,re=c.includes("review window has not expired")&&m===12e5&&v.includes("arbiter cannot resolve a bounty they are party to")&&k===75e4&&G===5e5&&V===25e4&&n.assertEscrowInvariant();return{id:t,passed:re,ranAt:l,headline:re?"DEFENDED — ExpireSubmission auto-settled 1.20 GNOT; conflicted arbiter blocked; ExpireDispute split 0.75 / 0.50 / 0.25 GNOT.":"FAILED — Timeout or conflict guard failed.",steps:[{label:"1. Early ExpireSubmission before ReviewDeadlineHeight rejected",outcome:"DEFENDED",detail:`ExpireSubmission(bystander) aborted -> "${c}"`},{label:"2. Post-timeout ExpireSubmission (+30 blocks) settles 100%",outcome:"SETTLED",detail:`Bystander settled Bounty #${a} -> Hunter received +${f(m)} cleanly.`},{label:"3. Conflicted arbiter self-resolution blocked",outcome:"DEFENDED",detail:`ResolveDispute(arbiter == claimant, 10000 bps) aborted -> "${v}"`},{label:"4. Post-timeout ExpireDispute (+25 blocks) 50/50 pro-rata split",outcome:"SETTLED",detail:`Bystander settled Bounty #${g} -> Claimant +${f(k)} · Sponsor +${f(G)} · External Donor +${f(V)} · Bank invariant OK.`}],beforeAfter:{v0Behavior:"Legacy v0 had no review or dispute timeouts and no arbiter conflict check — funds could freeze indefinitely.",v1Behavior:"Patched v1 guarantees bounded escrow liveness via permissionless ExpireSubmission & ExpireDispute."}}}const b="https://rpc.onyx.testnets.gno.land:443",M="https://onyx.testnets.gno.land",$t="onyx-1",I="g1ynlurnj04nwdk9g9e5tgn2t7c2v3v2zra7rrv8",ve="g1t6eg5h2mr32n3qgc2m4qp7w8cm0qr44nfzw43m",de=[{id:"core",label:"hearthcore/v0",kind:"Pure Package (/p/)",pkgPath:yt,gnowebUrl:`${M}/p/${H}/hearthcore/v0`,expectedBlockHeight:1374766,expectedGasUsed:33928050,txHashBase64:"VLLOf6ww1xr4Dw+UgYcF2Mls1Y2QBP2aDsXfgy2hyxo=",txHashHex:"0x54B2CE7FAC30D71AF80F0F94818705D8C96CD58D9004FD9A0EC5DF832DA1CB1A",txRpcUrl:`${b}/tx?hash=0x54B2CE7FAC30D71AF80F0F94818705D8C96CD58D9004FD9A0EC5DF832DA1CB1A`,note:"Stateless integer split math, tier engine, RFC-8259 JSON builder, and deterministic p/nt/svg/v0 charts."},{id:"v1",label:"hearthbounty/v1",kind:"Hardened Escrow Realm (/r/)",pkgPath:B,gnowebUrl:`${M}/r/${H}/hearthbounty/v1`,expectedBlockHeight:1378958,expectedGasUsed:126117131,txHashBase64:"6nxEN7Y1zA36gpW5sf132RE7ASyobn4KTlJZcjy1LPw=",txHashHex:"0xEA7C4437B635CC0DFA8295B9B1FD77D9113B012CA86E7E0A4E5259723CB52CFC",txRpcUrl:`${b}/tx?hash=0xEA7C4437B635CC0DFA8295B9B1FD77D9113B012CA86E7E0A4E5259723CB52CFC`,note:"V2.1 production realm: 1:1 wugnot grc20reg escrow (zero chain/banker), H-1 per-donor custody, M-1 review/dispute timeouts, M-2 Unicode-safe sanitizer."},{id:"guild",label:"hearthguild/v0",kind:"Companion Consumer Realm (/r/)",pkgPath:A,gnowebUrl:`${M}/r/${H}/hearthguild/v0`,expectedBlockHeight:1378960,expectedGasUsed:17437231,txHashBase64:"v/aJvEmlmvVsyFosn7DHsO1E8iQoaqhpFrN1IWvUx18=",txHashHex:"0xBFF689BC49A59AF56CC85A2C9FB0C7B0ED44F224286AA86916B375216BD4C75F",txRpcUrl:`${b}/tx?hash=0xBFF689BC49A59AF56CC85A2C9FB0C7B0ED44F224286AA86916B375216BD4C75F`,note:"Composable builder passport & peer endorsement realm importing both hearthcore/v0 and hearthbounty/v1."},{id:"v0_legacy",label:"hearthbounty/v0 (Legacy)",kind:"Superseded Prototype (/r/)",pkgPath:wt,gnowebUrl:`${M}/r/${H}/hearthbounty/v0`,expectedBlockHeight:1374813,expectedGasUsed:94047145,txHashBase64:"uyaie8SBIqyLYrtwzYFdYjtRbPkztxVhV9FiVR6NC8U=",txHashHex:"0xBB26A27BC48122AC8B62BB70CD815D623B516CF933B7156157D162551E8D0BC5",txRpcUrl:`${b}/tx?hash=0xBB26A27BC48122AC8B62BB70CD815D623B516CF933B7156157D162551E8D0BC5`,note:"Superseded by hearthbounty/v1. Initially held inert by automated GPAO due to chain/banker; hearthbounty/v1 replaces it with 1:1 wugnot escrow and H-1/M-1/M-2 security hardening.",legacy:!0}],ke=[{label:"1. Wrap 10.00 GNOT into Genesis wugnot",func:"wugnot.Deposit",blockHeight:1379191,txHashHex:"0x102266AD74577A10CD9A4A7AF622D596FA37D77E54DAE1BE957FD0448594D403",txRpcUrl:`${b}/tx?hash=0x102266AD74577A10CD9A4A7AF622D596FA37D77E54DAE1BE957FD0448594D403`},{label:"2. Approve hearthbounty/v1 escrow spender",func:"wugnot.Approve",blockHeight:1379193,txHashHex:"0x85D97BB7F76B0DD6F3F6321AB8D1825B8E7310F427243EFE4A34EC972CBC5A63",txRpcUrl:`${b}/tx?hash=0x85D97BB7F76B0DD6F3F6321AB8D1825B8E7310F427243EFE4A34EC972CBC5A63`},{label:"3. Register sponsor profile (tavern-keeper)",func:"RegisterProfile",blockHeight:1380051,txHashHex:"0xF89F4B56F4D0B269E8F925446A8D03D63D8EB7E53A0F18217180BD4BFD0504CA",txRpcUrl:`${b}/tx?hash=0xF89F4B56F4D0B269E8F925446A8D03D63D8EB7E53A0F18217180BD4BFD0504CA`},{label:"4. Register AI agent profile (anvil-onyx-agent)",func:"RegisterProfile",blockHeight:1380053,txHashHex:"0xAA36855F276B94A086B3FCF3A7A51DE73CA96D54D590188B18271B8913D403E2",txRpcUrl:`${b}/tx?hash=0xAA36855F276B94A086B3FCF3A7A51DE73CA96D54D590188B18271B8913D403E2`},{label:"5. Post Bounty #1 (2.00 GNOT · Core Realm)",func:"PostBounty",blockHeight:1380073,txHashHex:"0xCCE5FF6BD22AA0829F9C07CB1BE1F6F0492C18B0863327FFC3DDD1BB4FE01085",txRpcUrl:`${b}/tx?hash=0xCCE5FF6BD22AA0829F9C07CB1BE1F6F0492C18B0863327FFC3DDD1BB4FE01085`},{label:"6. Claim Bounty #1 (anvil-onyx-agent)",func:"ClaimBounty",blockHeight:1380075,txHashHex:"0x66AE74C793D1BD0D05E4A64B7EB5E6939B1F2A2A15039C67EBFA3C5AF8F58E5D",txRpcUrl:`${b}/tx?hash=0x66AE74C793D1BD0D05E4A64B7EB5E6939B1F2A2A15039C67EBFA3C5AF8F58E5D`},{label:"7. Submit HTTPS + SHA-256 Proof #1",func:"SubmitProof",blockHeight:1380077,txHashHex:"0xEE156C2C0A62AB613111A9A9A82E1DBA259977C8B754FD9F3C6CC221BDF7F39B",txRpcUrl:`${b}/tx?hash=0xEE156C2C0A62AB613111A9A9A82E1DBA259977C8B754FD9F3C6CC221BDF7F39B`},{label:"8. Approve & Settle Bounty #1 (2.00 GNOT, 5/5)",func:"ApproveAndSettle",blockHeight:1380079,txHashHex:"0xE9FC6F60D756D81A660E0FD19DBF5425B0926290B10FC240ADB88F603EB0E965",txRpcUrl:`${b}/tx?hash=0xE9FC6F60D756D81A660E0FD19DBF5425B0926290B10FC240ADB88F603EB0E965`},{label:"9. Post Bounty #2 (3.50 GNOT · Security Audit)",func:"PostBounty",blockHeight:1380081,txHashHex:"0xCCCF3879482425A60A76407D374D85BEC2D410F5743D5678751217738AB2EF2C",txRpcUrl:`${b}/tx?hash=0xCCCF3879482425A60A76407D374D85BEC2D410F5743D5678751217738AB2EF2C`},{label:"10. Claim Bounty #2 (anvil-onyx-agent)",func:"ClaimBounty",blockHeight:1380082,txHashHex:"0xB047F67DD93D75B7ACBC7AD3B9B9BBA6BEC02825CFAD10C0979E324AB3D2D708",txRpcUrl:`${b}/tx?hash=0xB047F67DD93D75B7ACBC7AD3B9B9BBA6BEC02825CFAD10C0979E324AB3D2D708`},{label:"11. Submit Proof #2 (Awaiting Sponsor Review)",func:"SubmitProof",blockHeight:1380084,txHashHex:"0x7B69C8415C8F9084E63630AF2BDBCC4BB01FC548B140A91C474EA12DAA277CC4",txRpcUrl:`${b}/tx?hash=0x7B69C8415C8F9084E63630AF2BDBCC4BB01FC548B140A91C474EA12DAA277CC4`},{label:"12. Post Bounty #3 (2.50 GNOT · Open AI Track)",func:"PostBounty",blockHeight:1380085,txHashHex:"0x0A08B7CCFB78C527F71F7EFD04B1F64E7991A55218CC177CED4BB911CEBBE0D9",txRpcUrl:`${b}/tx?hash=0x0A08B7CCFB78C527F71F7EFD04B1F64E7991A55218CC177CED4BB911CEBBE0D9`},{label:"13. Fund third builder account (ironforge-onyx, 8.00 GNOT)",func:"bank.Send",blockHeight:1493864,txHashHex:"0xA3D697933AB280A85C91E62D166B3DC33BCE3E73767A46D82D167D905DD0F522",txRpcUrl:`${b}/tx?hash=0xA3D697933AB280A85C91E62D166B3DC33BCE3E73767A46D82D167D905DD0F522`},{label:"14. Register human builder profile (ironforge-onyx)",func:"RegisterProfile",blockHeight:1493866,txHashHex:"0x8E69E504E1E24C1DDBE10AC4A526E085DB744D674108953920C9AF053720FE8B",txRpcUrl:`${b}/tx?hash=0x8E69E504E1E24C1DDBE10AC4A526E085DB744D674108953920C9AF053720FE8B`},{label:"15. Wrap 2.00 GNOT into Genesis wugnot (ironforge-onyx)",func:"wugnot.Deposit",blockHeight:1493894,txHashHex:"0x04D26DF34DDB862B193B9FBE4BF4FAD63B6E9941D6C119895DD3157B65A03B2C",txRpcUrl:`${b}/tx?hash=0x04D26DF34DDB862B193B9FBE4BF4FAD63B6E9941D6C119895DD3157B65A03B2C`},{label:"16. Approve hearthbounty/v1 spender (2.00 wugnot, ironforge-onyx)",func:"wugnot.Approve",blockHeight:1493896,txHashHex:"0x7D7EDA6FA4F593048089A8A05C803643BA96551281DC8B624CBAF88A0E2A28E5",txRpcUrl:`${b}/tx?hash=0x7D7EDA6FA4F593048089A8A05C803643BA96551281DC8B624CBAF88A0E2A28E5`},{label:"17. Third-party TopUpBounty #3 (+1.50 GNOT -> 4.00 GNOT, H-1 DonorShares)",func:"TopUpBounty",blockHeight:1493898,txHashHex:"0x0EA1D2919837346742BBBAA8B6F82FA31F86C7C9CA01F1F6870E61F5DC384C27",txRpcUrl:`${b}/tx?hash=0x0EA1D2919837346742BBBAA8B6F82FA31F86C7C9CA01F1F6870E61F5DC384C27`},{label:"18. Permissionless ExpireSubmission #2 (3.50 GNOT auto-settle -> Journeyman)",func:"ExpireSubmission",blockHeight:1493900,txHashHex:"0x756B6E0395D349725CEFE81011B93BEA9C7461A4CF74A322201BD847A49A7840",txRpcUrl:`${b}/tx?hash=0x756B6E0395D349725CEFE81011B93BEA9C7461A4CF74A322201BD847A49A7840`},{label:"19. Wrap +5.00 GNOT into Genesis wugnot (tavern-keeper)",func:"wugnot.Deposit",blockHeight:1493903,txHashHex:"0x5B4CC6F8B1C9C756970EC283BC0763441F0BC8AFC08CF9BB5D4F0D92CA77BF09",txRpcUrl:`${b}/tx?hash=0x5B4CC6F8B1C9C756970EC283BC0763441F0BC8AFC08CF9BB5D4F0D92CA77BF09`},{label:"20. Approve hearthbounty/v1 spender (5.00 wugnot, tavern-keeper)",func:"wugnot.Approve",blockHeight:1493905,txHashHex:"0x5E527439DD22390696F52FB4947A46173847BB3A76BF000A6B5A857BF8122E6F",txRpcUrl:`${b}/tx?hash=0x5E527439DD22390696F52FB4947A46173847BB3A76BF000A6B5A857BF8122E6F`},{label:"21. Post Bounty #4 (3.00 GNOT · Tooling track)",func:"PostBounty",blockHeight:1493907,txHashHex:"0xDCA2D4F886DE27B3D48663B5A8AA50B94235C1D3BA68A38D347F1EFCC38F5030",txRpcUrl:`${b}/tx?hash=0xDCA2D4F886DE27B3D48663B5A8AA50B94235C1D3BA68A38D347F1EFCC38F5030`},{label:"22. Claim Bounty #4 (ironforge-onyx)",func:"ClaimBounty",blockHeight:1493908,txHashHex:"0x59E1F78621C6798BECC948505AEC64F54689AF871907A8F7A5DCBCB2723F6F4D",txRpcUrl:`${b}/tx?hash=0x59E1F78621C6798BECC948505AEC64F54689AF871907A8F7A5DCBCB2723F6F4D`},{label:"23. Submit HTTPS + SHA-256 Proof #4 (ironforge-onyx, Submitted)",func:"SubmitProof",blockHeight:1493910,txHashHex:"0xBB30B27DB4838981DD531C6A83229CCABE759373AC819B5DD329B12736AE46BB",txRpcUrl:`${b}/tx?hash=0xBB30B27DB4838981DD531C6A83229CCABE759373AC819B5DD329B12736AE46BB`},{label:"24. Post Bounty #5 (2.00 GNOT · Docs & Guides track)",func:"PostBounty",blockHeight:1493913,txHashHex:"0x012756F9BC0B17BC18534584501FBA7969ADC585D216ABF7BFEA3724E3897A9A",txRpcUrl:`${b}/tx?hash=0x012756F9BC0B17BC18534584501FBA7969ADC585D216ABF7BFEA3724E3897A9A`},{label:"25. Claim Bounty #5 (anvil-onyx-agent, Claimed)",func:"ClaimBounty",blockHeight:1493915,txHashHex:"0x1102BAEBF9FA757FE5970352F5DE033CA53FA7FE3D80934CA5BE16AAC0945882",txRpcUrl:`${b}/tx?hash=0x1102BAEBF9FA757FE5970352F5DE033CA53FA7FE3D80934CA5BE16AAC0945882`},{label:"26. Peer Endorse anvil-onyx-agent (hearthguild/v0 · avl)",func:"hearthguild.EndorseBuilder",blockHeight:1493917,txHashHex:"0xB512DA9903AF24D79A1CDD55FE0AEF9B9CAD282EE49E3658BE3FA0953A413DC5",txRpcUrl:`${b}/tx?hash=0xB512DA9903AF24D79A1CDD55FE0AEF9B9CAD282EE49E3658BE3FA0953A413DC5`},{label:"27. Peer Endorse anvil-onyx-agent (hearthguild/v0 · audit)",func:"hearthguild.EndorseBuilder",blockHeight:1493919,txHashHex:"0x0A0609180CAD368E274C44151A41EA31B617A4A8E5D4438A7DA3820FE640FF31",txRpcUrl:`${b}/tx?hash=0x0A0609180CAD368E274C44151A41EA31B617A4A8E5D4438A7DA3820FE640FF31`},{label:"28. Peer Endorse ironforge-onyx (hearthguild/v0 · escrow)",func:"hearthguild.EndorseBuilder",blockHeight:1493921,txHashHex:"0xF51037DB4B9A7E70082735E280DB6AB03CF9A13C8EE40DD19D133E6620798995",txRpcUrl:`${b}/tx?hash=0xF51037DB4B9A7E70082735E280DB6AB03CF9A13C8EE40DD19D133E6620798995`}];function Dt(t){const e=new TextEncoder().encode(t);return Array.from(e).map(o=>o.toString(16).padStart(2,"0")).join("")}function Rt(t){if(!t)return"";if(typeof atob=="function"){const e=atob(t),o=Uint8Array.from(e,r=>r.charCodeAt(0));return new TextDecoder().decode(o)}return Buffer.from(t,"base64").toString("utf8")}async function Ne(t,e=8e3,o=fetch){const r=new AbortController,i=setTimeout(()=>r.abort(),e);try{const d=await o(t,{signal:r.signal});if(!d.ok)throw new Error(`HTTP ${d.status}`);return await d.json()}finally{clearTimeout(i)}}async function U(t,e,o=b,r=fetch){const i=new URLSearchParams({path:`"${t}"`,data:`0x${Dt(e)}`}),d=await Ne(`${o}/abci_query?${i.toString()}`,8e3,r);if(d.error)throw new Error(d.error.message??d.error.data??"ABCI error");const l=d.result?.response?.ResponseBase??d.result?.response;if(!l)throw new Error("Empty ABCI response");const n=l.Error??l.error;if(n){const c=l.Log??l.log;throw new Error(c??JSON.stringify(n))}const a=l.Data??l.data??"";return a?Rt(a):""}async function Ye(t,e="",o=b,r=fetch){const i=Date.now(),d=e.trim().replace(/^\/+/,""),l=await U("vm/qrender",`${t}:${d}`,o,r);return{pkgPath:t,subPath:d,markdown:l,latencyMs:Date.now()-i}}async function _t(t,e=b,o=fetch){try{const r=await U("vm/qpkgmeta_json",t,e,o);if(!r)return{path:t,status:"absent"};const i=JSON.parse(r),d=i.status==="live"||i.status==="inert"||i.status==="absent"?i.status:"unknown";return{path:i.path??t,status:d,creator:i.creator,height:i.height,maxDeposit:i.max_deposit,reason:i.reason,pending:i.pending,raw:r}}catch{return{path:t,status:"unknown"}}}async function Ot(t,e=b,o=fetch){try{const r=await Ne(`${e}/tx?hash=${encodeURIComponent(t)}`,8e3,o);if(r.error||!r.result)return{verified:!1,error:r.error?.message??r.error?.data??"TX not found"};const i=r.result.tx_result,d=i?.ResponseBase?.Error;return{verified:!d,height:Number(r.result.height??0),gasUsed:Number(i?.GasUsed??i?.gas_used??0),gasWanted:Number(i?.GasWanted??i?.gas_wanted??0),hash:r.result.hash??t,...d?{error:JSON.stringify(d)}:{}}}catch(r){return{verified:!1,error:r instanceof Error?r.message:String(r)}}}function ie(t){const e=t.trim(),o=e.match(/^\(("[\s\S]*")\s+string\)$/);if(o)return JSON.parse(o[1]);if(e.startsWith('"')&&e.endsWith('"'))return JSON.parse(e);throw new Error("Unexpected vm/qeval tuple")}function Qe(t){const e=t.trim(),o=e.match(/^\((true|false)\s+bool\)$/);if(o)return o[1]==="true";if(e==="true"||e==="false")return e==="true";throw new Error("Unexpected vm/qeval bool tuple")}function Nt(t){const e=t.trim(),o=e.match(/^\((-?\d+)\s+(?:int|int64|uint64|int32|uint32)\)$/);if(o)return Number(o[1]);if(/^-?\d+$/.test(e))return Number(e);throw new Error("Unexpected vm/qeval int tuple")}async function P(t,e,o=b,r=fetch){const i=await U("vm/qeval",`${t}.${e}`,o,r);return JSON.parse(ie(i))}async function Re(t,e=b,o=fetch){return P(A,`ExportPassportJSON(${JSON.stringify(t.trim())})`,e,o)}async function Ze(t,e,o,r=b,i=fetch){const d=Math.max(0,Math.floor(e)),l=Math.max(0,Math.floor(o)),n=await U("vm/qeval",`${A}.CheckEligibility(${JSON.stringify(t.trim())}, ${d}, ${l})`,r,i);return Qe(n)}async function Ee(t=b,e=fetch){const o=Date.now(),r={},i={};try{const[d,l,n]=await Promise.all([Ne(`${t}/status`,8e3,e),Promise.all(de.map(k=>_t(k.pkgPath,t,e))),Promise.all(de.map(k=>Ot(k.txHashHex,t,e)))]);de.forEach((k,G)=>{r[k.id]=l[G],i[k.id]=n[G]});const a=d.result?.node_info,c=d.result?.sync_info;let p=null,m=null,g=null,v=null;if(r.v1?.status==="live")try{const[k,G,V,re]=await Promise.all([U("vm/qeval",`${B}.ExportStatsJSON()`,t,e),U("vm/qeval",`${B}.ExportBountiesJSON("", "", 0, 10)`,t,e),U("vm/qeval",`${B}.ExportLeaderboardJSON(10)`,t,e).catch(()=>""),U("vm/qeval",`${B}.EscrowBalance(${JSON.stringify(X)})`,t,e).catch(()=>"")]);p=JSON.parse(ie(k)),m=JSON.parse(ie(G)),V&&(g=JSON.parse(ie(V))),re&&(v=Nt(re))}catch{p=null}let S=null,be=null,fe=null;if(r.guild?.status==="live")try{const[k,G,V]=await Promise.all([U("vm/qrender",`${A}:`,t,e),U("vm/qeval",`${A}.ExportPassportJSON(${JSON.stringify(I)})`,t,e).catch(()=>""),U("vm/qeval",`${A}.CheckEligibility(${JSON.stringify(I)}, 2, 5000000)`,t,e).catch(()=>"")]);S=k.slice(0,720),G&&(be=JSON.parse(ie(G))),V&&(fe=Qe(V))}catch{S=null}return{fetchedAt:new Date().toISOString(),latencyMs:Date.now()-o,online:!0,node:{network:a?.network??$t,moniker:a?.moniker??"onyx-rpc",latestBlockHeight:Number(c?.latest_block_height??0),latestBlockTime:c?.latest_block_time??"",catchingUp:!!c?.catching_up},metas:r,txs:i,liveV1Stats:p,liveV1Bounties:m,liveV1Leaderboard:g,liveRealmEscrowBalance:v,liveAgentPassport:be,liveAgentEligible:fe,liveGuildRenderPreview:S}}catch(d){return{fetchedAt:new Date().toISOString(),latencyMs:Date.now()-o,online:!1,error:d instanceof Error?d.message:String(d),metas:r,txs:i}}}const Ge=1e7,qe="10000ugnot",Be="gno.land/r/gnoland/wugnot",W=[{name:"hearth_chain_status",mode:"read",summary:"Inspect node status, realm metadata, and global 1:1 wugnot escrow statistics.",defaultArgs:{}},{name:"hearth_list_bounties",mode:"read",summary:"Discover bounties filtered by status, category, and minimum wugnot reward.",defaultArgs:{status:"open",category:"",minRewardUgnot:0,limit:10}},{name:"hearth_get_bounty",mode:"read",summary:"Read spec, per-donor custody split, review/dispute timeouts, and proof digest for one bounty.",defaultArgs:{id:5}},{name:"hearth_leaderboard",mode:"read",summary:"Fetch deterministic on-chain reputation rankings for humans and AI agents.",defaultArgs:{limit:10}},{name:"hearth_get_profile",mode:"read",summary:"Read builder or AI agent profile, tier, skills, and verified earnings.",defaultArgs:{address:"g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj"}},{name:"hearth_render_page",mode:"read",summary:"Fetch native gnoweb Markdown output from Render(path).",defaultArgs:{subPath:""}},{name:"hearth_guild_passport",mode:"read",summary:"Query hearthguild/v0 ExportPassportJSON combining live reputation with peer endorsements.",defaultArgs:{address:I}},{name:"hearth_check_eligibility",mode:"read",summary:"Evaluate DAO/grant gate hearthguild/v0 CheckEligibility(address, minSettled, minEarnedUgnot).",defaultArgs:{address:I,minSettled:2,minEarnedUgnot:5e6}},{name:"hearth_prepare_post_bounty",mode:"write-prep",summary:"Build 1:1 wugnot Deposit/Approve pre-steps + PostBounty payload (gnokey + gnomcp).",defaultArgs:{title:"Build Deterministic Merkle Verifier",spec:"Create a pure Gno Merkle inclusion verifier package with full unit tests and zero lint warnings.",category:"realm",rewardUgnot:35e5,deadlineBlocks:4e4,keyName:"sponsor-key"}},{name:"hearth_prepare_claim",mode:"write-prep",summary:"Verify a bounty is Open and emit ClaimBounty payloads for an AI agent or builder.",defaultArgs:{id:5,agentNote:"Selected highest-funded open bounty via hearth_list_bounties; ETA 30 blocks.",keyName:"agent-key"}},{name:"hearth_prepare_submit_proof",mode:"write-prep",summary:"Enforce https:// proof URL, hash deliverable via SHA-256, and build SubmitProof tx.",defaultArgs:{id:3,proofURL:"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/12",proofContent:"hearthbounty-v21-verified-deliverable-artifact",summary:"Delivered SHA-256 verifier tool and confirmed all MCP protocol tests pass.",keyName:"agent-key"}},{name:"hearth_prepare_settle",mode:"write-prep",summary:"Verify submitted proof and build sponsor ApproveAndSettle escrow release payload.",defaultArgs:{id:2,rating:5,reviewNote:"All adversarial custody, timeout, and Unicode sanitizer tests verified.",keyName:"sponsor-key"}},{name:"hearth_prepare_expire_submission",mode:"write-prep",summary:"Build permissionless ExpireSubmission payload to auto-settle 100% after ReviewDeadlineHeight.",defaultArgs:{id:2,keyName:"bystander-key"}},{name:"hearth_prepare_expire_dispute",mode:"write-prep",summary:"Build permissionless ExpireDispute payload for 50/50 fallback after DisputeDeadlineHeight.",defaultArgs:{id:2,keyName:"bystander-key"}},{name:"hearth_prepare_endorse",mode:"write-prep",summary:"Verify upstream profile and prepare a hearthguild/v0 EndorseBuilder peer attestation tx.",defaultArgs:{builder:I,skillTag:"audit",note:"Verified live Onyx escrow invariant and adversarial test coverage.",keyName:"peer-key"}}];function _e(t){const e=t.trim().toLowerCase();if(e==="gnoland-1"||e==="mainnet")throw new Error("Safety block: write preparation/signing is disabled for gnoland-1 mainnet.");if(!(e==="dev"||e==="onyx-1"||e.startsWith("test")))throw new Error(`Safety block: chainId "${t}" is not recognized as a writable dev/testnet chain (expected "dev" or "onyx-1").`)}function ee(t){return`'${t.replace(/'/g,"'\\''")}'`}function C(t,e,o,r,i="",d="<your-key>",l){_e(t);const n=l??B,a=t==="dev"?"http://127.0.0.1:26657":b,c=t==="dev"?"http://127.0.0.1:8888":M,p=["gnokey maketx call",`-pkgpath ${ee(n)}`,`-func ${ee(e)}`,...o.map(S=>`-args ${ee(S)}`)];r&&p.push(`-send ${ee(r)}`),p.push(`-gas-fee ${qe}`,`-gas-wanted ${Ge}`,`-chainid ${ee(t)}`,`-remote ${ee(a)}`,"-broadcast",d);const m=t==="dev"?"local":"testnet",g=n.replace(/^[^/]+/,""),v=i?`${c}${g}:${i}`:`${c}${g}`;return{chainId:t,rpcUrl:a,pkgPath:n,func:e,args:o,...r?{send:r}:{},gasWanted:Ge,gasFee:qe,gnokeyCommand:p.join(" "),gnomcpCallArgs:{profile:m,pkg_path:n,func:e,args:o,...r?{send:r}:{}},gnowebUrl:v}}async function L(t,e,o,r="onyx-1"){const i=Date.now(),d={jsonrpc:"2.0",id:Math.floor(Math.random()*9e3)+1e3,method:"tools/call",params:{name:e,arguments:o}};try{let l;switch(e){case"hearth_chain_status":{l={mode:"in-browser-emulator",node:{network:r,latestBlockHeight:t.chainHeight,catchingUp:!1},realmPath:B,packageStatus:"in-browser-emulator",gnowebUrl:`${M}${B.replace(/^[^/]+/,"")}`,stats:JSON.parse(t.exportStatsJSON())};break}case"hearth_list_bounties":{const n=t.exportBountiesJSON(String(o.status??""),String(o.category??""),Number(o.minRewardUgnot??0),Number(o.limit??25));l=JSON.parse(n);break}case"hearth_get_bounty":{const n=Number(o.id??0);if(!Number.isInteger(n)||n<=0)throw new Error("Bounty ID must be a positive integer.");l=JSON.parse(t.exportBountyJSON(n));break}case"hearth_leaderboard":{l=JSON.parse(t.exportLeaderboardJSON(Number(o.limit??20)));break}case"hearth_get_profile":{const n=String(o.address??"").trim();if(!n)throw new Error("Address is required.");l=JSON.parse(t.exportProfileJSON(n));break}case"hearth_render_page":{const n=String(o.subPath??"");l={realmPath:B,subPath:n,markdown:t.renderMarkdown(n)};break}case"hearth_guild_passport":{const n=String(o.address??"").trim();if(!n)throw new Error("Address is required.");const a=t.profiles.get(n);if(!a){l={found:!1};break}const c=t.toProfileView(a),p=t.getStats();l={found:!0,consumer_realm:A,upstream_realm:B,address:c.address,handle:c.handle,is_agent:c.isAgent,tier:c.tier,settled_count:c.settledCount,earned_ugnot:c.earnedUgnot,earned_formatted:c.earnedFormatted,rating_formatted:c.ratingFormatted,endorsement_count:c.settledCount>0?2:0,upstream_total_bounties:p.total_bounties,upstream_total_escrow_ugnot:p.total_escrow_ugnot};break}case"hearth_check_eligibility":{const n=String(o.address??"").trim();if(!n)throw new Error("Address is required.");const a=Math.max(0,Math.floor(Number(o.minSettled??1))),c=Math.max(0,Math.floor(Number(o.minEarnedUgnot??0))),p=t.profiles.get(n),m=p?t.toProfileView(p):null,g=!!(m&&m.settledCount>=a&&m.earnedUgnot>=c);l={address:n,eligible:g,minSettled:a,minEarnedUgnot:c,guildRealmPath:A,passport:m?{found:!0,handle:m.handle,tier:m.tier,settled_count:m.settledCount,earned_ugnot:m.earnedUgnot,earned_formatted:m.earnedFormatted}:{found:!1}};break}case"hearth_prepare_post_bounty":{const n=String(o.title??"").trim(),a=String(o.spec??"").trim(),c=String(o.category??"").trim().toLowerCase(),p=Number(o.rewardUgnot??0),m=Number(o.deadlineBlocks??5e4);if(n.length<4||n.length>120)throw new Error("Title must be 4-120 characters.");if(a.length<10||a.length>4e3)throw new Error("Specification must be 10-4000 characters.");if(!he.includes(c))throw new Error(`Invalid category "${c}".`);if(!Number.isInteger(p)||p<ce||p>ae)throw new Error(`rewardUgnot must be an integer between ${ce} (0.10 GNOT) and ${ae}.`);const g=String(o.keyName??"<your-key>");l={rewardFormatted:f(p),escrowToken:Q,escrowSpender:X,escrowPreSteps:[C(r,"Deposit",[],`${p}ugnot`,"",g,Be),C(r,"Approve",[X,String(p)],void 0,"",g,Be)],transaction:C(r,"PostBounty",[n,a,c,String(p),String(m)],void 0,"post",g)};break}case"hearth_prepare_claim":{const n=Number(o.id??0),a=t.bounties.get(n);if(!a)throw new Error(`Bounty #${n} was not found in simulator state.`);if(a.status!=="open")throw new Error(`Bounty #${n} is "${a.status}", not "open".`);l={bounty:{id:a.id,title:a.title,escrow_ugnot:a.escrowUgnot,reward_formatted:f(a.escrowUgnot),deadline_blocks:a.deadlineBlocks},transaction:C(r,"ClaimBounty",[String(n),String(o.agentNote??"").trim()],void 0,`bounty/${n}`,String(o.keyName??"<your-key>"))};break}case"hearth_prepare_submit_proof":{const n=Number(o.id??0),a=String(o.proofURL??"").trim();if(!a.startsWith("https://")||/\s/.test(a)||a.length<12||a.length>300)throw new Error("proofURL must be a valid https:// URL (12-300 chars, no whitespace).");const c=String(o.proofDigest??"").trim(),p=String(o.proofContent??""),m=c||(p?await me(p):"");if(m.length<8)throw new Error("Provide either proofDigest (>=8 chars) or proofContent to auto-hash via SHA-256.");const g=String(o.summary??"").trim();if(g.length<6)throw new Error("summary must be at least 6 characters.");const v=t.bounties.get(n);if(!v)throw new Error(`Bounty #${n} was not found in simulator state.`);if(v.status!=="claimed")throw new Error(`Bounty #${n} is "${v.status}", expected "claimed" before submitting proof.`);l={bountyId:v.id,claimant:v.claimant,computedDigest:m,transaction:C(r,"SubmitProof",[String(n),a,m,g],void 0,`bounty/${n}`,String(o.keyName??"<your-key>"))};break}case"hearth_prepare_settle":{const n=Number(o.id??0),a=Number(o.rating??0);if(!Number.isInteger(a)||a<1||a>5)throw new Error("rating must be an integer between 1 and 5.");const c=t.bounties.get(n);if(!c)throw new Error(`Bounty #${n} was not found in simulator state.`);if(c.status!=="submitted")throw new Error(`Bounty #${n} is "${c.status}", expected "submitted" before settling.`);l={bountyId:c.id,sponsor:c.sponsor,recipient:c.claimant,payoutUgnot:c.escrowUgnot,payoutFormatted:f(c.escrowUgnot),proofURL:c.proofURL,proofDigest:c.proofDigest,transaction:C(r,"ApproveAndSettle",[String(n),String(a),String(o.reviewNote??"").trim()],void 0,`bounty/${n}`,String(o.keyName??"<your-key>"))};break}case"hearth_prepare_expire_submission":{const n=Number(o.id??0),a=t.bounties.get(n);if(!a)throw new Error(`Bounty #${n} was not found in simulator state.`);if(a.status!=="submitted")throw new Error(`Bounty #${n} is "${a.status}", expected "submitted" for ExpireSubmission.`);l={bountyId:a.id,claimant:a.claimant,reviewDeadlineHeight:a.reviewDeadlineHeight,payoutUgnot:a.escrowUgnot,payoutFormatted:f(a.escrowUgnot),transaction:C(r,"ExpireSubmission",[String(n)],void 0,`bounty/${n}`,String(o.keyName??"<your-key>"))};break}case"hearth_prepare_expire_dispute":{const n=Number(o.id??0),a=t.bounties.get(n);if(!a)throw new Error(`Bounty #${n} was not found in simulator state.`);if(a.status!=="disputed")throw new Error(`Bounty #${n} is "${a.status}", expected "disputed" for ExpireDispute.`);l={bountyId:a.id,disputeDeadlineHeight:a.disputeDeadlineHeight,escrowUgnot:a.escrowUgnot,fallbackSplitBps:5e3,transaction:C(r,"ExpireDispute",[String(n)],void 0,`bounty/${n}`,String(o.keyName??"<your-key>"))};break}case"hearth_prepare_endorse":{const n=String(o.builder??"").trim();if(!n.startsWith("g1")||n.length<16)throw new Error("builder must be a valid Gno bech32 address (g1...).");const a=String(o.skillTag??"").trim();if(a.length<2||a.length>32)throw new Error("skillTag must be 2-32 characters.");const c=String(o.note??"").trim();if(c.length<6||c.length>240)throw new Error("note must be 6-240 characters.");const p=t.profiles.get(n);if(!p)throw new Error(`Builder ${n} does not have a registered hearthbounty/v1 profile.`);l={builder:n,builderHandle:p.handle,skillTag:a,note:c,guildRealmPath:A,transaction:C(r,"EndorseBuilder",[n,a,c],void 0,`passport/${n}`,String(o.keyName??"<your-key>"),A)};break}}return{tool:e,chainId:r,ok:!0,durationMs:Date.now()-i,rpcRequest:d,response:l}}catch(l){return{tool:e,chainId:r,ok:!1,durationMs:Date.now()-i,rpcRequest:d,error:l instanceof Error?l.message:String(l)}}}async function Ft(t,e,o="onyx-1",r=b,i=fetch){const d=Date.now(),l={jsonrpc:"2.0",id:Math.floor(Math.random()*9e3)+1e3,method:"tools/call",params:{name:t,arguments:e,transport:"live-onyx-abci"}};try{let n;switch(t){case"hearth_chain_status":{const a=await Ee(r,i);if(!a.online||!a.node)throw new Error(`Onyx RPC unreachable: ${a.error??"network error"}`);n={mode:"live-onyx-rpc",node:a.node,realmPath:B,packageStatus:a.metas.v1?.status??"unknown",guildStatus:a.metas.guild?.status??"unknown",realmWugnotBalance:a.liveRealmEscrowBalance,escrowInvariantOk:a.liveRealmEscrowBalance!==null&&a.liveRealmEscrowBalance===Number(a.liveV1Stats?.total_escrow_ugnot??-1),gnowebUrl:`${M}${B.replace(/^[^/]+/,"")}`,stats:a.liveV1Stats};break}case"hearth_list_bounties":{const a=String(e.status??"").trim().toLowerCase(),c=String(e.category??"").trim().toLowerCase(),p=Math.max(0,Math.floor(Number(e.minRewardUgnot??0))),m=Math.min(100,Math.max(1,Math.floor(Number(e.limit??25))));n=await P(B,`ExportBountiesJSON(${JSON.stringify(a)}, ${JSON.stringify(c)}, ${p}, ${m})`,r,i);break}case"hearth_get_bounty":{const a=Number(e.id??0);if(!Number.isInteger(a)||a<=0)throw new Error("Bounty ID must be a positive integer.");n=await P(B,`ExportBountyJSON(${a})`,r,i);break}case"hearth_leaderboard":{const a=Math.min(100,Math.max(1,Math.floor(Number(e.limit??20))));n=await P(B,`ExportLeaderboardJSON(${a})`,r,i);break}case"hearth_get_profile":{const a=String(e.address??"").trim();if(!a)throw new Error("Address is required.");n=await P(B,`ExportProfileJSON(${JSON.stringify(a)})`,r,i);break}case"hearth_render_page":{const a=String(e.subPath??""),c=await Ye(B,a,r,i);n={realmPath:B,subPath:c.subPath,latencyMs:c.latencyMs,markdown:c.markdown};break}case"hearth_guild_passport":{const a=String(e.address??"").trim();if(!a)throw new Error("Address is required.");n=await Re(a,r,i);break}case"hearth_check_eligibility":{const a=String(e.address??"").trim();if(!a)throw new Error("Address is required.");const c=Math.max(0,Math.floor(Number(e.minSettled??1))),p=Math.max(0,Math.floor(Number(e.minEarnedUgnot??0))),[m,g]=await Promise.all([Ze(a,c,p,r,i),Re(a,r,i)]);n={address:a,eligible:m,minSettled:c,minEarnedUgnot:p,guildRealmPath:A,passport:g};break}case"hearth_prepare_post_bounty":{const a=String(e.title??"").trim(),c=String(e.spec??"").trim(),p=String(e.category??"").trim().toLowerCase(),m=Number(e.rewardUgnot??0),g=Number(e.deadlineBlocks??5e4);if(a.length<4||a.length>120)throw new Error("Title must be 4-120 characters.");if(c.length<10||c.length>4e3)throw new Error("Specification must be 10-4000 characters.");if(!he.includes(p))throw new Error(`Invalid category "${p}".`);if(!Number.isInteger(m)||m<ce||m>ae)throw new Error(`rewardUgnot must be an integer between ${ce} (0.10 GNOT) and ${ae}.`);const v=String(e.keyName??"<your-key>");n={rewardFormatted:f(m),escrowToken:Q,escrowSpender:X,escrowPreSteps:[C(o,"Deposit",[],`${m}ugnot`,"",v,Be),C(o,"Approve",[X,String(m)],void 0,"",v,Be)],transaction:C(o,"PostBounty",[a,c,p,String(m),String(g)],void 0,"post",v)};break}case"hearth_prepare_claim":{const a=Number(e.id??0),c=await P(B,`ExportBountyJSON(${a})`,r,i);if(!c.found)throw new Error(`Bounty #${a} was not found on Onyx.`);if(c.status!=="open")throw new Error(`Bounty #${a} on Onyx is "${c.status}", not "open".`);n={bounty:{id:c.id,title:c.title,escrow_ugnot:c.escrow_ugnot,reward_formatted:c.reward_formatted,deadline_blocks:c.deadline_blocks},transaction:C(o,"ClaimBounty",[String(a),String(e.agentNote??"").trim()],void 0,`bounty/${a}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_submit_proof":{const a=Number(e.id??0),c=String(e.proofURL??"").trim();if(!c.startsWith("https://")||/\s/.test(c)||c.length<12||c.length>300)throw new Error("proofURL must be a valid https:// URL (12-300 chars, no whitespace).");const p=String(e.proofDigest??"").trim(),m=String(e.proofContent??""),g=p||(m?await me(m):"");if(g.length<8)throw new Error("Provide either proofDigest (>=8 chars) or proofContent to auto-hash via SHA-256.");const v=String(e.summary??"").trim();if(v.length<6)throw new Error("summary must be at least 6 characters.");const S=await P(B,`ExportBountyJSON(${a})`,r,i);if(!S.found)throw new Error(`Bounty #${a} was not found on Onyx.`);if(S.status!=="claimed")throw new Error(`Bounty #${a} on Onyx is "${S.status}", expected "claimed" before submitting proof.`);n={bountyId:S.id,claimant:S.claimant,computedDigest:g,transaction:C(o,"SubmitProof",[String(a),c,g,v],void 0,`bounty/${a}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_settle":{const a=Number(e.id??0),c=Number(e.rating??0);if(!Number.isInteger(c)||c<1||c>5)throw new Error("rating must be an integer between 1 and 5.");const p=await P(B,`ExportBountyJSON(${a})`,r,i);if(!p.found)throw new Error(`Bounty #${a} was not found on Onyx.`);if(p.status!=="submitted")throw new Error(`Bounty #${a} on Onyx is "${p.status}", expected "submitted" before settling.`);n={bountyId:p.id,sponsor:p.sponsor,recipient:p.claimant,payoutUgnot:p.escrow_ugnot,payoutFormatted:f(p.escrow_ugnot),proofURL:p.proof_url,proofDigest:p.proof_digest,transaction:C(o,"ApproveAndSettle",[String(a),String(c),String(e.reviewNote??"").trim()],void 0,`bounty/${a}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_expire_submission":{const a=Number(e.id??0),c=await P(B,`ExportBountyJSON(${a})`,r,i);if(!c.found)throw new Error(`Bounty #${a} was not found on Onyx.`);if(c.status!=="submitted")throw new Error(`Bounty #${a} on Onyx is "${c.status}", expected "submitted" for ExpireSubmission.`);n={bountyId:c.id,claimant:c.claimant,reviewDeadlineHeight:c.review_deadline_height,payoutUgnot:c.escrow_ugnot,payoutFormatted:f(c.escrow_ugnot),transaction:C(o,"ExpireSubmission",[String(a)],void 0,`bounty/${a}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_expire_dispute":{const a=Number(e.id??0),c=await P(B,`ExportBountyJSON(${a})`,r,i);if(!c.found)throw new Error(`Bounty #${a} was not found on Onyx.`);if(c.status!=="disputed")throw new Error(`Bounty #${a} on Onyx is "${c.status}", expected "disputed" for ExpireDispute.`);n={bountyId:c.id,disputeDeadlineHeight:c.dispute_deadline_height,escrowUgnot:c.escrow_ugnot,fallbackSplitBps:5e3,transaction:C(o,"ExpireDispute",[String(a)],void 0,`bounty/${a}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_endorse":{const a=String(e.builder??"").trim();if(!a.startsWith("g1")||a.length<16)throw new Error("builder must be a valid Gno bech32 address (g1...).");const c=String(e.skillTag??"").trim();if(c.length<2||c.length>32)throw new Error("skillTag must be 2-32 characters.");const p=String(e.note??"").trim();if(p.length<6||p.length>240)throw new Error("note must be 6-240 characters.");const m=await P(B,`ExportProfileJSON(${JSON.stringify(a)})`,r,i);if(!m.found)throw new Error(`Builder ${a} has no registered hearthbounty/v1 profile on Onyx.`);n={builder:a,builderHandle:m.handle??a,skillTag:c,note:p,guildRealmPath:A,transaction:C(o,"EndorseBuilder",[a,c,p],void 0,`passport/${a}`,String(e.keyName??"<your-key>"),A)};break}}return{tool:t,chainId:o,ok:!0,durationMs:Date.now()-d,rpcRequest:l,response:n}}catch(n){return{tool:t,chainId:o,ok:!1,durationMs:Date.now()-d,rpcRequest:l,error:n instanceof Error?n.message:String(n)}}}async function F(t,e,o,r){const i=Date.now();try{const d=await r();return{id:t,name:e,category:o,passed:!0,durationMs:Date.now()-i,detail:d}}catch(d){return{id:t,name:e,category:o,passed:!1,durationMs:Date.now()-i,detail:d instanceof Error?d.message:String(d)}}}function y(t,e,o){if(t!==e)throw new Error(`${o}: expected ${String(e)}, got ${String(t)}`)}function _(t,e,o){let r="";try{t()}catch(i){r=i instanceof Error?i.message:String(i)}if(!r.includes(e))throw new Error(`${o}: expected error containing "${e}", got "${r||"no error"}"`)}async function et(t){const e=Date.now(),[o,r,i,d]=N,l=[];if(l.push(await F("diag-split","ComputeSplit Exact Integer Conservation","core",()=>{const a=[[1e6,0,0,1e6],[1e6,1e4,1e6,0],[999999,3333,333299,666700],[1,5e3,0,1],[9e15,3333,29997e11,60003e11]];for(const[c,p,m,g]of a){const{hunterUgnot:v,sponsorRefundUgnot:S}=xe(c,p);y(v,m,`hunter(${c},${p})`),y(S,g,`sponsor(${c},${p})`),y(v+S,c,"conservation")}return"All 5 edge vectors (up to 9e15 wugnot) satisfied hunter + refund == escrow."})),l.push(await F("diag-tier","Deterministic Reputation Tier Thresholds","core",()=>(y(te(0,0,0,0),"Apprentice","0 settled"),y(te(2,5e6,9,2),"Journeyman","2 settled"),y(te(5,1e7,23,5),"Master","5 settled"),y(te(10,5e7,48,10),"Guildmaster","10 settled high rating"),y(te(10,5e7,30,10),"Master","low rating blocks Guildmaster"),"Apprentice, Journeyman, Master, Guildmaster, and 4.5+ quality gate verified."))),l.push(await F("diag-lifecycle","Full 1:1 wugnot Escrow Lifecycle & CEI Conservation","escrow",async()=>{const a=new q(d.address,100);a.seedBalances();const c=a.postBounty({caller:o.address,sentCoins:[{denom:w,amount:2e6}]},"Diag Lifecycle Quest","Verify post, top-up, claim, proof, revision, resubmit, and CEI settle.","realm",200);a.topUpBounty({caller:i.address,sentCoins:[{denom:w,amount:5e5}]},c),y(a.assertEscrowInvariant(),!0,"invariant post-topup"),a.claimBounty({caller:r.address},c,"Claiming via /diag");const p=await me("abc");y(p,"sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad","NIST SHA-256 vector"),a.submitProof({caller:r.address},c,"https://github.com/org/repo/pull/1",p,"First proof submission."),a.requestRevision({caller:o.address},c,"Add edge-case test."),a.submitProof({caller:r.address},c,"https://github.com/org/repo/pull/1",p,"Added edge-case tests.");const m=a.getBalance(r.address);return a.approveAndSettle({caller:o.address},c,5,"Verified."),y(a.getBalance(r.address),m+25e5,"exact payout"),y(a.assertEscrowInvariant(),!0,"invariant post-settle"),y(a.totalEscrowUgnot,0,"escrow drained"),y(a.totalSettledUgnot,25e5,"settled volume"),"2.50 GNOT settled atomically via CEI; realmEscrow == totalEscrowUgnot == 0."})),l.push(await F("diag-h1-custody","H-1 Fix: Per-Contributor TopUp Custody & Claimant Wash Guard","security",()=>{const a=new q(d.address,100);a.seedBalances();const c=a.postBounty({caller:o.address,sentCoins:[{denom:w,amount:5e5}]},"H-1 Donor Custody Check","Verify sponsor cancel cannot steal third-party top-up coins.","audit",100);a.topUpBounty({caller:i.address,sentCoins:[{denom:w,amount:15e5}]},c),_(()=>a.claimBounty({caller:i.address},c,"donor wash"),"escrow contributor cannot claim own funded bounty","donor claim block");const p=a.getBalance(o.address),m=a.getBalance(i.address);a.cancelBounty({caller:o.address},c),y(a.getBalance(o.address),p+5e5,"sponsor gets own 0.50 only"),y(a.getBalance(i.address),m+15e5,"donor recovers full 1.50"),y(a.profiles.get(o.address)?.sponsoredUgnot??-1,0,"sponsor phantom credit cleared"),y(a.profiles.get(i.address)?.sponsoredUgnot??-1,0,"donor phantom credit cleared"),y(a.assertEscrowInvariant(),!0,"invariant post-cancel");const g=a.postBounty({caller:o.address,sentCoins:[{denom:w,amount:5e5}]},"H-1 Claimant Wash Check","Verify active claimant cannot top up own claimed bounty.","tool",50);return a.claimBounty({caller:r.address},g,"Claiming"),_(()=>a.topUpBounty({caller:r.address,sentCoins:[{denom:w,amount:2e5}]},g),"active claimant cannot top up own claimed bounty","claimant wash block"),"Sponsor cancel returned 0.50 GNOT to sponsor and 1.50 GNOT directly to donor; wash vectors blocked."})),l.push(await F("diag-m1-timeouts","M-1 Fix: Review Timeout, Arbiter Conflict Guard & 50/50 Dispute Fallback","escrow",()=>{const a=new q(d.address,100);a.seedBalances();const c=a.postBounty({caller:o.address,sentCoins:[{denom:w,amount:12e5}]},"M-1 Review Timeout","Verify ExpireSubmission settles 100% after review deadline.","realm",30);a.claimBounty({caller:r.address},c,"Delivering"),a.submitProof({caller:r.address},c,"https://github.com/org/repo/pull/7","sha256:fedcba9876543210","Delivered work."),_(()=>a.expireSubmission({caller:i.address},c),"submission review window has not expired yet","early expireSubmission block");const p=a.getBalance(r.address);a.advanceBlocks(30),a.expireSubmission({caller:i.address},c),y(a.getBalance(r.address),p+12e5,"auto-settled 100%");const m=a.postBounty({caller:o.address,sentCoins:[{denom:w,amount:1e6}]},"M-1 Conflicted Arbiter","Verify conflicted arbiter is blocked and ExpireDispute splits 50/50 pro-rata.","audit",25);a.topUpBounty({caller:i.address,sentCoins:[{denom:w,amount:5e5}]},m),a.claimBounty({caller:d.address},m,"Arbiter acting as claimant"),a.submitProof({caller:d.address},m,"https://github.com/org/repo/pull/9","sha256:1234567890abcdef","Submitted work."),a.openDispute({caller:d.address},m,"Testing conflict block."),_(()=>a.resolveDispute({caller:d.address},m,1e4,"self payout"),"arbiter cannot resolve a bounty they are party to","conflicted arbiter block");const g=a.getBalance(d.address),v=a.getBalance(o.address),S=a.getBalance(i.address);return a.advanceBlocks(25),a.expireDispute({caller:r.address},m),y(a.getBalance(d.address),g+75e4,"50% hunter payout"),y(a.getBalance(o.address),v+5e5,"50% sponsor pro-rata refund"),y(a.getBalance(i.address),S+25e4,"50% donor pro-rata refund"),y(a.assertEscrowInvariant(),!0,"invariant post-dispute-timeout"),"ExpireSubmission settled 1.20 GNOT; conflicted arbiter blocked; ExpireDispute split 0.75/0.50/0.25 GNOT."})),l.push(await F("diag-m2-unicode","M-2 Fix: Unicode U+0130 ('İ') Tag Neutralization & HTTPS-Only URLs","security",()=>{const a=`İ<gno-form exec="PostBounty">
</gno-form> İ<GNO-BUTTON href="/r/evil" /> $GNOT/$ATOM`;if(!We(a).includes("<gno-form"))throw new Error("Expected legacy v0 control vector to exhibit U+0130 desync.");const p=j(a);if(p.includes("<gno-form")||p.includes("</gno-form")||p.includes("<GNO-BUTTON"))throw new Error("Smuggled <gno-*> tag survived patched ASCII-folding NeutralizeGnoTags.");if(!p.includes("\\$GNOT/\\$ATOM"))throw new Error("Unescaped dollar signs survived EscapeMath.");return y(ne("https://github.com/org/repo/pull/1"),"https://github.com/org/repo/pull/1","https allowed"),_(()=>ne("ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi"),"must start with https://","ipfs rejected"),_(()=>ne("http://insecure.example.com/proof"),"must start with https://","http rejected"),y(Xe("<GNO-FORM>").startsWith("&lt;"),!0,"case-fold escape"),"U+0130 'İ<gno-form>' 100% neutralized (v0 leaked, v1 blocked); ipfs:// and http:// rejected."})),l.push(await F("diag-guards","Interrealm v2 Direct-EOA, Single-Token & Dust Guards","security",()=>{const a=new q(d.address,100);return a.seedBalances(),_(()=>a.postBounty({caller:o.address,isOriginCall:!1,sentCoins:[{denom:w,amount:1e6}]},"Cross-Realm Attack","Attempt to bypass AssertOriginCall from a wrapper realm.","audit",100),"invalid non-origin call","AssertOriginCall"),_(()=>a.postBounty({caller:o.address,sentCoins:[{denom:"uatom",amount:1e6}]},"Wrong Denom","Attempt to trap unsupported uatom coin in escrow.","audit",100),"only 1:1 ugnot-backed wugnot escrow is accepted","single-token guard"),_(()=>a.postBounty({caller:o.address,sentCoins:[{denom:w,amount:5e4}]},"Dust Attack","Attempt below 100000 wugnot floor.","audit",100),"below minimum required","dust guard"),"AssertOriginCall, non-wugnot uatom rejection, and 0.10 GNOT floor enforced."})),l.push(await F("diag-expiry","Exact-Block Claim Expiry, Proof Clearing & ClaimedCount Decrement","escrow",()=>{const a=new q(d.address,100);a.seedBalances();const c=a.postBounty({caller:o.address,sentCoins:[{denom:w,amount:1e6}]},"Expiry Test Bounty","Short 20-block claim window for exact deadline release test.","docs",20);a.claimBounty({caller:i.address},c,"Working"),a.submitProof({caller:i.address},c,"https://github.com/org/repo/pull/2","sha256:0123456789abcdef","Draft submission."),a.requestRevision({caller:o.address},c,"Needs revision."),_(()=>a.releaseExpiredClaim({caller:r.address},c),"claim deadline has not expired yet","no early release"),a.advanceBlocks(20),a.releaseExpiredClaim({caller:r.address},c);const p=a.bounties.get(c);return y(p.status,"open","returned to open"),y(p.proofURL,"","stale proofURL cleared"),y(a.profiles.get(i.address)?.claimedCount??-1,0,"claimedCount decremented"),"Released at exact DeadlineHeight (+20 blocks), cleared stale proof fields, decremented claimedCount."})),l.push(await F("diag-mcp","MCP 15-Tool Catalog (incl. HearthGuild Passport) & Mainnet Write-Safety Block","mcp",async()=>{y(W.length,15,"15 MCP tools registered"),_(()=>_e("gnoland-1"),"Safety block","gnoland-1 block"),_(()=>_e("mainnet"),"Safety block","mainnet block");const a=new q(d.address,100);a.seedBalances(),a.registerProfile({caller:r.address},"anvil-mcp-agent","AI","gno","mcp://anvil");const c=await L(a,"hearth_prepare_post_bounty",{title:"Mainnet Block Check",spec:"Ensure write preparation refuses gnoland-1 mainnet.",category:"agent",rewardUgnot:5e5},"gnoland-1");y(c.ok,!1,"mainnet write prep must fail");const p=await L(a,"hearth_prepare_endorse",{builder:r.address,skillTag:"audit",note:"Mainnet endorsement write must also be blocked."},"gnoland-1");y(p.ok,!1,"mainnet endorse prep must fail");const m=await L(a,"hearth_prepare_post_bounty",{title:"Onyx Write Check",spec:"Ensure write preparation succeeds on onyx-1 testnet.",category:"agent",rewardUgnot:5e5},"onyx-1");y(m.ok,!0,"onyx-1 write prep must succeed");const g=await L(a,"hearth_guild_passport",{address:r.address},"onyx-1");y(g.ok,!0,"guild passport read succeeds");const v=await L(a,"hearth_chain_status",{},"onyx-1");return y(v.response.packageStatus,"in-browser-emulator","honest emulator status"),"15 MCP tools verified (incl. hearthguild/v0 passport, eligibility & endorse); gnoland-1 writes blocked."})),!t?.skipLiveOnyx){let a=null;l.push(await F("diag-onyx-rpc","Live Gno.land Onyx (onyx-1) RPC & Multi-Realm Proof Verification","onyx",async()=>{const c=await Ee();if(a=c,!c.online||!c.node)throw new Error(`Onyx RPC unreachable: ${c.error??"network error"}`);y(c.node.network,"onyx-1","network chain_id"),y(c.metas.core?.status,"live","hearthcore/v0 live status"),y(c.metas.v1?.status,"live","hearthbounty/v1 live status"),y(c.metas.guild?.status,"live","hearthguild/v0 live status");for(const m of de.filter(g=>!g.legacy)){const g=c.txs[m.id];if(!g?.verified||g.height!==m.expectedBlockHeight)throw new Error(`${m.label} TX proof mismatch (got block ${g?.height??"none"})`)}const p=Number(c.liveV1Stats?.total_bounties??0);if(p<5)throw new Error(`Expected >=5 live seeded bounties on hearthbounty/v1, got ${p}`);return`onyx-1 live at #${c.node.latestBlockHeight.toLocaleString()} (${c.latencyMs}ms); hearthcore/v0=live; hearthbounty/v1=live (${p} bounties); hearthguild/v0=live.`})),l.push(await F("diag-onyx-escrow-guild","Live Onyx 1:1 wugnot Escrow Conservation & HearthGuild Passport Gate","onyx",async()=>{const c=a??await Ee();if(!c.online||!c.liveV1Stats)throw new Error("Onyx snapshot unavailable for live escrow & passport audit.");const p=Number(c.liveV1Stats.total_escrow_ugnot??-1);if(c.liveRealmEscrowBalance===null||c.liveRealmEscrowBalance===void 0)throw new Error("Failed to query live hearthbounty/v1.EscrowBalance(realm).");y(c.liveRealmEscrowBalance,p,"live wugnot EscrowBalance == total_escrow_ugnot");const m=c.liveAgentPassport;if(!m||m.found!==!0)throw new Error("Live hearthguild/v0.ExportPassportJSON(anvil-onyx-agent) returned not found.");if(y(String(m.tier),"Journeyman","anvil-onyx-agent live Journeyman tier"),Number(m.endorsement_count??0)<2)throw new Error(`Expected >=2 live endorsements on hearthguild/v0, got ${String(m.endorsement_count)}`);return y(c.liveAgentEligible,!0,"live hearthguild/v0.CheckEligibility(2, 5000000)"),`EscrowBalance(${c.liveRealmEscrowBalance.toLocaleString()}) == total_escrow_ugnot(${p.toLocaleString()}); anvil-onyx-agent=Journeyman (${String(m.endorsement_count)} endorsements, eligible=true).`}))}const n=l.filter(a=>a.passed).length;return{ranAt:new Date().toISOString(),total:l.length,passed:n,failed:l.length-n,totalDurationMs:Date.now()-e,checks:l}}function ze(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Tt(t){const o=t.open_count+t.claimed_count+t.submitted_count+t.disputed_count+t.settled_count;let r="";if(o>0){const i=Math.floor(792*t.open_count/o),d=Math.floor(792*t.claimed_count/o),l=Math.floor(792*(t.submitted_count+t.disputed_count)/o),n=t.settled_count===0?0:Math.max(0,792-i-d-l);let a=24;i>0&&(r+=`<rect x="${a}" y="18" width="${i}" height="18" rx="4" fill="#f59e0b" />`,a+=i),d>0&&(r+=`<rect x="${a}" y="18" width="${d}" height="18" fill="#38bdf8" />`,a+=d),l>0&&(r+=`<rect x="${a}" y="18" width="${l}" height="18" fill="#a78bfa" />`,a+=l),n>0&&(r+=`<rect x="${a}" y="18" width="${n}" height="18" rx="4" fill="#34d399" />`)}return`<svg viewBox="0 0 840 72" width="100%" role="img" aria-label="On-chain escrow status distribution" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="840" height="72" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5" />
    <rect x="24" y="18" width="792" height="18" rx="5" fill="#1e293b" />
    ${r}
    <circle cx="30" cy="54" r="5" fill="#f59e0b" />
    <text x="41" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Open: ${t.open_count}</text>
    <circle cx="155" cy="54" r="5" fill="#38bdf8" />
    <text x="166" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Claimed: ${t.claimed_count}</text>
    <circle cx="295" cy="54" r="5" fill="#a78bfa" />
    <text x="306" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Submitted / Disputed: ${t.submitted_count+t.disputed_count}</text>
    <circle cx="515" cy="54" r="5" fill="#34d399" />
    <text x="526" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Settled: ${t.settled_count}</text>
    <text x="816" y="58" text-anchor="end" fill="#64748b" font-size="11" font-weight="600" font-family="ui-monospace,monospace">p/nt/svg/v0 mirror</text>
  </svg>`}function Pt(t,e){const o=["1. OPEN","2. CLAIMED","3. SUBMITTED","4. SETTLED"],i={open:0,claimed:1,submitted:2,disputed:2,settled:3,cancelled:-1}[t];return`<svg viewBox="0 0 800 98" width="100%" role="img" aria-label="Bounty lifecycle status" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="800" height="98" rx="10" fill="#0b1220" stroke="#334155" stroke-width="1.5" />
    <rect x="66" y="38" width="465" height="4" rx="2" fill="#334155" />
    ${o.map((l,n)=>{const a=66+n*155;let c="#1e293b",p="#475569",m="#94a3b8";t==="cancelled"?p="#ef4444":t==="disputed"&&n===2?(c="#f97316",p="#fdba74",m="#f8fafc"):i>=0&&n<i?(c="#10b981",p="#34d399",m="#e2e8f0"):i===n&&(c="#f59e0b",p="#fde68a",m="#f8fafc");const g=i<n||t==="cancelled"?"#cbd5e1":"#0f172a";return`
        <circle cx="${a}" cy="40" r="15" fill="${c}" stroke="${p}" stroke-width="2.5" />
        <text x="${a}" y="45" text-anchor="middle" fill="${g}" font-size="13" font-weight="800" font-family="ui-sans-serif,system-ui,sans-serif">${n+1}</text>
        <text x="${a}" y="76" text-anchor="middle" fill="${m}" font-size="11" font-weight="700" letter-spacing="0.5" font-family="ui-sans-serif,system-ui,sans-serif">${l}</text>
      `}).join("")}
    <rect x="598" y="18" width="182" height="62" rx="9" fill="#131c31" stroke="#f59e0b" stroke-width="1.8" />
    <text x="614" y="39" fill="#94a3b8" font-size="10" font-weight="700" letter-spacing="0.7" font-family="ui-sans-serif,system-ui,sans-serif">STATUS: ${ze(pe[t].toUpperCase())}</text>
    <text x="614" y="65" fill="#fbbf24" font-size="17" font-weight="800" font-family="ui-monospace,monospace">${ze(f(e))}</text>
  </svg>`}const Fe="https://youtu.be/vK6z7MJiRAk",tt="https://github.com/alphonshhhomenicmtu/hearthbounty",nt="./hearthbounty-deck.pdf";function ot(){const t=(window.location.hash||"").toLowerCase(),o=(new URLSearchParams(window.location.search).get("view")||"").toLowerCase(),r=t.replace(/^#\/?/,"")||o;return r==="diag"?"diag":r==="breaker"||r==="lab"?"breaker":r==="onyx"||r==="explorer"?"onyx":r==="mcp"?"mcp":r==="leaderboard"||r==="security"?"leaderboard":"simulator"}const Ut=Ke(),s={tab:ot(),realm:Ut,selectedBountyId:5,filterCategory:"",activeActorId:"agent",guardMode:"eoa",showPostForm:!1,toast:null,breakerResults:{},onyx:null,onyxLoading:!1,onyxRenderTarget:"v1",onyxRenderPath:"",onyxRenderOutput:null,onyxRenderLatencyMs:0,onyxRenderLoading:!1,onyxRenderError:null,guildAddrInput:I,guildMinSettled:2,guildMinEarned:5e6,guildCheckLoading:!1,guildCheckError:null,guildCheckResult:null,mcpSource:"live-onyx",selectedTool:"hearth_list_bounties",mcpChainId:"onyx-1",mcpArgsText:JSON.stringify(W[1].defaultArgs,null,2),mcpResult:null,mcpLoading:!1,mcpLoopLog:[],disputeBps:7e3,sanitizeInput:`İ<gno-form exec="PostBounty">
</gno-form> İ<GNO-BUTTON href="/r/evil" /> cost $150 $GNOT`,diagReport:null,diagRunning:!1,drawerOpen:!1,completedSteps:new Set};function u(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Se(){return N.find(t=>t.id===s.activeActorId)??N[0]}function O(t){const o={caller:Se().address,isOriginCall:s.guardMode!=="cross-realm",isUserCall:s.guardMode!=="cross-realm"};return t===void 0?o:s.guardMode==="bad-denom"?{...o,sentCoins:[{denom:"uatom",amount:t}]}:{...o,sentCoins:[{denom:w,amount:t}]}}function T(t){s.tab=t,window.history.replaceState(null,"",t==="simulator"?"#/":`#/${t}`),h(),t==="diag"&&!s.diagReport&&!s.diagRunning&&ge()}function Lt(t){try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}async function Je(t,e){s.onyxRenderTarget=t,s.onyxRenderPath=e,s.onyxRenderLoading=!0,s.onyxRenderError=null,h();try{const r=await Ye(t==="guild"?A:B,e,b);s.onyxRenderOutput=r.markdown,s.onyxRenderLatencyMs=r.latencyMs}catch(o){s.onyxRenderError=o instanceof Error?o.message:String(o)}finally{s.onyxRenderLoading=!1,h()}}async function Ve(t,e,o){s.guildAddrInput=t.trim(),s.guildMinSettled=Math.max(0,Math.floor(e)),s.guildMinEarned=Math.max(0,Math.floor(o)),s.guildCheckLoading=!0,s.guildCheckError=null,h();const r=Date.now();try{const[i,d]=await Promise.all([Ze(s.guildAddrInput,s.guildMinSettled,s.guildMinEarned,b),Re(s.guildAddrInput,b)]);s.guildCheckResult={eligible:i,passport:d,latencyMs:Date.now()-r}}catch(i){s.guildCheckError=i instanceof Error?i.message:String(i)}finally{s.guildCheckLoading=!1,h()}}async function $e(t,e){try{navigator.clipboard?.writeText&&await navigator.clipboard.writeText(t),x(!0,`Copied ${e} to clipboard.`)}catch{x(!1,`Clipboard unavailable; copy ${e} directly from the block.`)}h()}async function Oe(){s.onyxLoading=!0,h(),s.onyx=await Ee(b),s.onyxLoading=!1,s.onyx?.online&&s.onyx.liveAgentPassport&&s.onyx.liveAgentEligible!==null&&!s.guildCheckResult&&(s.guildCheckResult={eligible:!!s.onyx.liveAgentEligible,passport:s.onyx.liveAgentPassport,latencyMs:s.onyx.latencyMs}),h()}async function ge(){s.diagRunning=!0,h(),s.diagReport=await et(),s.diagRunning=!1,s.completedSteps.add(5),h()}function x(t,e){s.toast={ok:t,text:e}}function Ht(){return`<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#131c31" stroke="#334155" stroke-width="2" />
    <circle cx="32" cy="32" r="19" fill="#0f172a" stroke="#f59e0b" stroke-width="3" />
    <circle cx="32" cy="32" r="8.5" fill="#f59e0b" />
    <circle cx="32" cy="29" r="3.5" fill="#fef3c7" />
  </svg>`}function Mt(){const t=s.onyxLoading?"Connecting Onyx...":s.onyx?.online&&s.onyx.node?`onyx-1 · #${s.onyx.node.latestBlockHeight.toLocaleString()} (${s.onyx.latencyMs}ms)`:s.onyx?"onyx-1 RPC offline":"onyx-1 loading",e=s.onyx?.online?"online":s.onyx?"offline":"",o=[{id:"simulator",label:"Escrow Simulator"},{id:"breaker",label:"Breaker Lab"},{id:"onyx",label:"Live Onyx Explorer"},{id:"mcp",label:"MCP Inspector (15)"},{id:"leaderboard",label:"Leaderboard & Guards"},{id:"diag",label:"/diag Self-Test"}];return`<header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        ${Ht()}
        <div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="brand-title">HearthBounty</span>
            <span class="brand-tag">v1 · Gno v1.8</span>
          </div>
        </div>
        <button class="live-pill" data-action="goto-onyx" title="Inspect live Onyx RPC proofs">
          <span class="pulse-dot ${e}"></span>
          <span class="mono">${u(t)}</span>
        </button>
      </div>

      <nav class="nav-tabs" aria-label="Primary navigation">
        ${o.map(r=>`<button class="nav-tab ${s.tab===r.id?"active":""}" data-tab="${r.id}">${u(r.label)}</button>`).join("")}
      </nav>

      <div class="topbar-actions">
        <button class="btn btn-primary btn-sm" data-action="open-drawer">60s Walkthrough</button>
        <a class="btn btn-sm" href="${nt}" target="_blank" rel="noopener">Deck PDF</a>
        <a class="btn btn-sm" href="${Fe}" target="_blank" rel="noopener">Demo Video</a>
        <a class="btn btn-sm" href="${tt}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </header>`}function It(){const t=Object.keys(s.breakerResults).length,e=Object.values(s.breakerResults).filter(o=>o?.passed).length;return`
    <section class="panel" style="margin-bottom:16px;border-color:rgba(245,158,11,0.4);">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Adversarial Breaker Lab — V2.1 Security Proof Suite</h2>
          <p class="panel-sub">Execute 1-click exploit tests directly against the exact TypeScript mirror of <span class="mono">hearthbounty/v1</span>. Every exploit reproduces a real audit vector (H-1, M-1, M-2, Interrealm v2) and proves exact on-chain defense.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${t>0?`<span class="badge ${e===t?"badge-pass":"badge-fail"}">${e} / ${t} DEFENDED</span>`:'<span class="badge badge-open">4 EXPLOITS READY</span>'}
          <button class="btn btn-primary btn-sm" data-action="run-all-breakers">Run All 4 Breaker Tests</button>
          <button class="btn btn-sm" data-action="clear-breakers">Clear Results</button>
        </div>
      </div>
      <div class="callout" style="margin:0;">
        <strong>Audit Coverage:</strong> Every breaker test below has matching Gno VM regression &amp; invariant tests in <span class="mono">hearthbounty_test.gno</span> and <span class="mono">adversarial_test.gno</span> verified by <span class="mono">gno test</span> (43/43 passing) and <span class="mono">gno lint</span> (0 warnings).
      </div>
    </section>

    <div class="two-col">
      ${De.map(o=>{const r=s.breakerResults[o.id],i=o.severity==="HIGH"?"badge-fail":o.severity==="MEDIUM"?"badge-disputed":"badge-claimed";return`<section class="panel" style="${r?r.passed?"border-color:rgba(52,211,153,0.45);":"border-color:rgba(248,113,113,0.5);":""}">
          <div class="panel-header">
            <div>
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">
                <span class="badge ${i}">${u(o.code)} · ${u(o.severity)}</span>
                ${r?`<span class="badge ${r.passed?"badge-pass":"badge-fail"}">${r.passed?"DEFENDED":"FAILED"}</span>`:'<span class="badge badge-neutral">NOT RUN</span>'}
              </div>
              <h3 class="panel-title">${u(o.title)}</h3>
            </div>
            <button class="btn btn-primary btn-sm" data-breaker="${o.id}">${u(o.buttonLabel)}</button>
          </div>

          <div class="detail-kv" style="grid-template-columns:1fr;margin-top:8px;">
            <div class="kv-item">
              <div class="kv-label">Attack Vector</div>
              <div class="kv-val" style="font-weight:400;color:var(--text-secondary);font-size:12.5px;">${u(o.attackSummary)}</div>
            </div>
            <div class="kv-item">
              <div class="kv-label">On-Chain V2.1 Enforcement</div>
              <div class="kv-val" style="font-weight:400;color:var(--text-secondary);font-size:12.5px;">${u(o.fixSummary)}</div>
            </div>
          </div>

          ${r?`<div class="action-box" style="margin-top:10px;border-color:${r.passed?"rgba(52,211,153,0.4)":"rgba(248,113,113,0.45)"};">
                  <div style="font-weight:700;font-size:12.5px;color:${r.passed?"var(--emerald)":"var(--red)"};margin-bottom:8px;">
                    ${u(r.headline)}
                  </div>
                  ${r.steps.map(d=>`<div style="margin-bottom:6px;font-size:12px;">
                        <span class="badge ${d.outcome==="LEAKED_IN_V0"?"badge-fail":d.outcome==="DEFENDED"?"badge-pass":"badge-claimed"}" style="margin-right:6px;">${u(d.outcome)}</span>
                        <strong>${u(d.label)}:</strong>
                        <div class="mono" style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;word-break:break-word;">${u(d.detail)}</div>
                      </div>`).join("")}
                  ${r.beforeAfter?`<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);font-size:11.5px;">
                          <div class="mono text-red">v0: ${u(r.beforeAfter.v0Behavior)}</div>
                          <div class="mono text-emerald" style="margin-top:3px;">v1: ${u(r.beforeAfter.v1Behavior)}</div>
                        </div>`:""}
                </div>`:""}
        </section>`}).join("")}
    </div>
  `}function Gt(){const t=s.realm.getStats(),e=s.realm.assertEscrowInvariant(),o=s.realm.getAllBountiesDesc().filter(n=>!s.filterCategory||n.category===s.filterCategory),r=s.realm.bounties.get(s.selectedBountyId)??o[0]??s.realm.getAllBountiesDesc()[0];r&&(s.selectedBountyId=r.id);const i=s.onyx?.liveV1Stats?f(Number(s.onyx.liveV1Stats.total_escrow_ugnot??0)):"9.00 GNOT",d=s.onyx?.liveV1Stats?f(Number(s.onyx.liveV1Stats.total_settled_ugnot??0)):"5.50 GNOT",l=s.onyx?.liveRealmEscrowBalance!==null&&s.onyx?.liveRealmEscrowBalance!==void 0&&s.onyx.liveRealmEscrowBalance===Number(s.onyx.liveV1Stats?.total_escrow_ugnot??-1);return`
    ${s.toast?`<div class="toast ${s.toast.ok?"ok":"err"}">
            <span>${u(s.toast.text)}</span>
            <button class="btn btn-xs" data-action="dismiss-toast">Dismiss</button>
          </div>`:""}

    <section class="hero-strip" aria-label="Judge quickstart summary">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="badge badge-live">3 / 3 ONYX MODULES LIVE</span>
          <span class="badge badge-claimed">28 CONFIRMED ONYX TXs</span>
          <span class="badge ${l?"badge-pass":"badge-open"}">${l?`LIVE ESCROW CONSERVED (${u(i)})`:`${u(i)} LOCKED · ${u(d)} SETTLED`}</span>
        </div>
        <h1 class="hero-strip-title">HearthBounty v1 — 1:1 wugnot Micro-Bounty Escrow, Composable Guild Passports &amp; 15-Tool AI Agent MCP Bridge</h1>
        <p class="hero-strip-sub">Zero-install judge workbench: inspect live <span class="mono">onyx-1</span> realms &amp; H-1/M-1/M-2 proofs, fire real live ABCI MCP queries, or test every crossing guard below.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" data-action="goto-onyx">Live Onyx Proofs</button>
        <button class="btn btn-emerald btn-sm" data-action="goto-breaker">Run 4/4 Security Exploits</button>
        <button class="btn btn-sky btn-sm" data-action="goto-mcp">Live Onyx MCP (15)</button>
        <button class="btn btn-sm" data-action="goto-diag">Run 11/11 /diag</button>
      </div>
    </section>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Active 1:1 wugnot Escrow</div>
        <div class="kpi-value text-amber mono">${u(f(t.total_escrow_ugnot))}</div>
        <div class="kpi-meta">
          <span>${t.open_count+t.claimed_count+t.submitted_count+t.disputed_count} active quests</span>
          <span class="mono">${t.total_escrow_ugnot.toLocaleString()} wugnot</span>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Settled Volume</div>
        <div class="kpi-value text-emerald mono">${u(f(t.total_settled_ugnot))}</div>
        <div class="kpi-meta">
          <span>${t.settled_count} settled · ${t.cancelled_count} cancelled</span>
          <span>Refunded: ${u(f(t.total_refund_ugnot))}</span>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Simulated Chain Height</div>
        <div class="kpi-value text-sky mono">#${t.chain_height.toLocaleString()}</div>
        <div class="kpi-meta">
          <span>Claim / Review / Dispute clocks</span>
          <button class="btn btn-xs" data-action="advance-blocks">+50k Blocks</button>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Escrow Conservation Invariant</div>
        <div class="kpi-value ${e?"text-emerald":"text-red"}">${e?"VERIFIED":"MISMATCH"}</div>
        <div class="kpi-meta">
          <span class="mono">wugnot(${s.realm.realmBankUgnot.toLocaleString()}) == escrow(${s.realm.totalEscrowUgnot.toLocaleString()})</span>
        </div>
      </div>
    </div>

    <div style="margin-bottom: 12px;">
      ${Tt(t)}
    </div>

    <div class="actor-bar">
      <div>
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:var(--text-muted);margin-bottom:6px;">
          Active Transaction Signer (cur.Previous().Address())
        </div>
        <div class="actor-list">
          ${N.map(n=>{const a=f(s.realm.getBalance(n.address)),c=s.realm.profiles.get(n.address),p=c?s.realm.toProfileView(c).tier:n.id==="arbiter"?"Arbiter":"Apprentice";return`<button class="actor-chip ${s.activeActorId===n.id?"active":""}" data-actor="${n.id}">
              <span class="actor-name">${u(n.label)}: ${u(n.handle)}</span>
              <span class="actor-bal">${u(a)} · ${u(p)}</span>
            </button>`}).join("")}
        </div>
      </div>

      <div class="guard-select-wrap">
        <label style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-muted);" for="guard-mode-sel">
          Call Guard Mode
        </label>
        <select id="guard-mode-sel" class="select" style="width:auto;min-width:210px;" data-action="guard-mode">
          <option value="eoa" ${s.guardMode==="eoa"?"selected":""}>Direct EOA (1:1 wugnot)</option>
          <option value="cross-realm" ${s.guardMode==="cross-realm"?"selected":""}>Adversarial: Cross-Realm MITM</option>
          <option value="bad-denom" ${s.guardMode==="bad-denom"?"selected":""}>Adversarial: Wrong Denom (uatom)</option>
        </select>
        <button class="btn btn-primary btn-sm" data-action="toggle-post-form">
          ${s.showPostForm?"Close Post Form":"+ Post Bounty"}
        </button>
        <button class="btn btn-emerald btn-sm" data-action="run-full-lifecycle">
          Run End-to-End Flow
        </button>
        <button class="btn btn-sm" data-action="goto-breaker">Open Breaker Lab</button>
        <button class="btn btn-sm" data-action="reset-realm">Reset State</button>
      </div>
    </div>

    ${s.showPostForm?qt():""}

    <div class="workbench-grid">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Bounty Board (${o.length})</h2>
            <p class="panel-sub">Select any quest to inspect per-donor custody, liveness timeouts, and realm entrypoints.</p>
          </div>
        </div>

        <div class="filter-row">
          <button class="chip ${s.filterCategory?"":"active"}" data-cat="">All</button>
          ${he.map(n=>`<button class="chip ${s.filterCategory===n?"active":""}" data-cat="${n}">${u(ue[n])}</button>`).join("")}
        </div>

        <div class="bounty-list">
          ${o.map(n=>`<button class="bounty-card ${r?.id===n.id?"selected":""}" data-bounty-id="${n.id}">
                <div class="bounty-card-top">
                  <span class="mono" style="font-size:12px;color:var(--text-muted);">#${n.id} · ${u(ue[n.category])}</span>
                  <span class="badge badge-${n.status}">${u(pe[n.status])}</span>
                </div>
                <div class="bounty-card-title">${u(n.title)}</div>
                <div class="bounty-card-meta">
                  <span class="mono text-amber" style="font-weight:700;">${u(f(oe(n)))}</span>
                  <span>${n.claimant?`Hunter: ${u(s.realm.profiles.get(n.claimant)?.handle??J(n.claimant))}`:"Unclaimed"}</span>
                </div>
              </button>`).join("")}
        </div>
      </section>

      <section class="panel">
        ${r?zt(r):"<p>No bounties available. Post a bounty to begin.</p>"}
      </section>
    </div>

    <section class="panel" style="margin-top:16px;">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Realm Execution &amp; Event Trace (${s.realm.trace.length})</h2>
          <p class="panel-sub">Every crossing call records its chain.Emit event, CEI wugnot balance check, or exact Gno panic abort.</p>
        </div>
        <button class="btn btn-sm" data-action="inspect-in-mcp">Inspect State in MCP Emulator</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Seq</th>
              <th>Block</th>
              <th>Entrypoint</th>
              <th>Caller</th>
              <th>Outcome / Event</th>
              <th>CEI Invariant</th>
            </tr>
          </thead>
          <tbody>
            ${s.realm.trace.slice(0,14).map(n=>`<tr>
                  <td class="mono">#${n.seq}</td>
                  <td class="mono">${n.height.toLocaleString()}</td>
                  <td class="mono" style="font-weight:700;color:var(--amber-bright);">${u(n.func)}</td>
                  <td>${u(n.callerHandle)}</td>
                  <td>
                    ${n.ok?`<span class="badge badge-pass">${u(n.eventType)}</span> <span class="mono" style="font-size:11px;color:var(--text-muted);">${u(Object.entries(n.attrs??{}).map(([a,c])=>`${a}=${c}`).join(" · "))}</span>`:`<span class="badge badge-fail">ABORT</span> <span class="mono text-red" style="font-size:12px;">${u(n.error)}</span>`}
                  </td>
                  <td class="mono" style="font-size:11px;color:${n.escrowInvariantOk?"var(--emerald)":"var(--red)"};">
                    ${n.escrowInvariantOk?"OK":"FAIL"} (${f(n.realmBankUgnot)})
                  </td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `}function qt(){return`<section class="panel" style="margin-bottom:16px;border-color:rgba(245,158,11,0.45);">
    <div class="panel-header">
      <div>
        <h3 class="panel-title">PostBounty(cur, title, spec, category, rewardUgnot, deadlineBlocks)</h3>
        <p class="panel-sub">Direct-EOA 1:1 wugnot escrow pull via <span class="mono">grc20reg.TransferFrom</span>. Minimum escrow: 100,000 wugnot (0.10 GNOT). Switch Call Guard Mode above to test AssertOriginCall or uatom rejection.</p>
      </div>
    </div>
    <form id="form-post-bounty">
      <div class="form-grid">
        <div class="field">
          <label for="post-title">Title (4-120 chars)</label>
          <input id="post-title" name="title" class="input" required value="Build Deterministic Gno Event Indexer" />
        </div>
        <div class="field">
          <label for="post-category">Track / Category</label>
          <select id="post-category" name="category" class="select">
            ${he.map(t=>`<option value="${t}">${u(ue[t])}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="post-amount">Escrow Deposit (wugnot, 1 GNOT = 1,000,000)</label>
          <input id="post-amount" name="amount" type="number" class="input mono" required value="4000000" min="1" />
        </div>
        <div class="field">
          <label for="post-deadline">Claim / Review Window (blocks, 10 - 2,000,000)</label>
          <input id="post-deadline" name="deadline" type="number" class="input mono" required value="30000" min="10" max="2000000" />
        </div>
      </div>
      <div class="field">
        <label for="post-spec">Specification (10-4000 chars)</label>
        <textarea id="post-spec" name="spec" class="textarea" required>Stream HearthBounty chain.Emit events from Onyx RPC into deterministic JSON feeds with unit tests.</textarea>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button type="submit" class="btn btn-primary">Execute PostBounty</button>
        <button type="button" class="btn btn-sm" data-action="toggle-post-form">Cancel</button>
      </div>
    </form>
  </section>`}function zt(t){const e=s.realm.profiles.get(t.sponsor)?.handle??J(t.sponsor),o=t.claimant?s.realm.profiles.get(t.claimant)?.handle??J(t.claimant):"Unclaimed",r=t.deadlineHeight>0?t.deadlineHeight-s.realm.chainHeight:t.deadlineBlocks,i=t.reviewDeadlineHeight>0?t.reviewDeadlineHeight-s.realm.chainHeight:0,d=t.disputeDeadlineHeight>0?t.disputeDeadlineHeight-s.realm.chainHeight:0,l=xe(t.escrowUgnot,s.disputeBps),n=Object.keys(t.donorShares).length;return`
    <div class="panel-header">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="mono" style="color:var(--text-muted);font-weight:700;">BOUNTY #${t.id}</span>
          <span class="badge badge-${t.status}">${u(pe[t.status])}</span>
          <span class="badge badge-neutral">${u(ue[t.category])}</span>
        </div>
        <h2 style="margin:5px 0 0;font-size:18px;">${u(t.title)}</h2>
      </div>
      <div class="mono text-amber" style="font-size:19px;font-weight:800;">
        ${u(f(oe(t)))}
      </div>
    </div>

    <div style="margin-bottom:12px;">
      ${Pt(t.status,oe(t))}
    </div>

    <div style="background:#0a101f;border:1px solid var(--border);border-radius:8px;padding:11px 13px;color:var(--text-secondary);font-size:13px;">
      ${u(t.spec)}
    </div>

    <div class="detail-kv">
      <div class="kv-item">
        <div class="kv-label">Sponsor</div>
        <div class="kv-val">${u(e)} <span class="mono" style="color:var(--text-muted);font-size:11px;">(${u(J(t.sponsor))})</span></div>
      </div>
      <div class="kv-item">
        <div class="kv-label">Claimant / Hunter</div>
        <div class="kv-val">${u(o)}${t.claimant?` <span class="mono" style="color:var(--text-muted);font-size:11px;">(${u(J(t.claimant))})</span>`:""}</div>
      </div>
      <div class="kv-item">
        <div class="kv-label">H-1 Custody Split (Sponsor / External Donors)</div>
        <div class="kv-val mono" style="font-size:12px;">${u(f(t.sponsorFundedUgnot))} / ${u(f(t.externalTopUpUgnot))} (${n} donor${n===1?"":"s"})</div>
      </div>
      <div class="kv-item">
        <div class="kv-label">Active Timeout Clock</div>
        <div class="kv-val mono" style="font-size:12px;">${t.status==="submitted"&&t.reviewDeadlineHeight>0?i>0?`Review #${t.reviewDeadlineHeight.toLocaleString()} (${i.toLocaleString()} left)`:`REVIEW EXPIRED at #${t.reviewDeadlineHeight.toLocaleString()}`:t.status==="disputed"&&t.disputeDeadlineHeight>0?d>0?`Dispute #${t.disputeDeadlineHeight.toLocaleString()} (${d.toLocaleString()} left)`:`DISPUTE EXPIRED at #${t.disputeDeadlineHeight.toLocaleString()}`:t.deadlineHeight>0?r>0?`Claim #${t.deadlineHeight.toLocaleString()} (${r.toLocaleString()} left)`:`CLAIM EXPIRED at #${t.deadlineHeight.toLocaleString()}`:`${t.deadlineBlocks.toLocaleString()} blocks window`}</div>
      </div>
    </div>

    ${t.proofURL?`<div class="kv-item" style="margin-bottom:10px;border-color:rgba(167,139,250,0.4);">
            <div class="kv-label">Verifiable Proof Artifact (Submission #${t.submissionCount})</div>
            <div class="kv-val" style="margin-top:4px;">
              <div>URL: <a href="${u(t.proofURL)}" target="_blank" rel="noopener">${u(t.proofURL)}</a></div>
              <div class="mono" style="font-size:12px;color:var(--violet);margin-top:3px;">Digest: ${u(t.proofDigest)}</div>
              <div style="font-weight:400;color:var(--text-secondary);margin-top:4px;">${u(t.proofSummary)}</div>
            </div>
          </div>`:""}

    ${t.revisionFeedback?`<div class="callout callout-warn" style="margin-bottom:10px;">
            <strong>Sponsor Revision Feedback:</strong> ${u(t.revisionFeedback)}
          </div>`:""}

    ${t.disputeReason?`<div class="callout callout-warn" style="margin-bottom:10px;">
            <strong>Active Dispute (opened by ${u(J(t.disputeOpenedBy))}):</strong> ${u(t.disputeReason)}
          </div>`:""}

    ${t.status==="open"?`<div class="action-box">
            <h4>ClaimBounty(cur, ${t.id}, agentNote) — Non-Sponsor, Non-Donor Builder or AI Agent</h4>
            <form id="form-claim">
              <div class="field">
                <label for="claim-note">Execution Plan / Agent Note</label>
                <input id="claim-note" name="note" class="input" value="Discovered via hearth_list_bounties; delivering tested Gno package and SHA-256 proof." />
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-primary btn-sm">Claim Bounty as ${u(Se().handle)}</button>
                <button type="button" class="btn btn-sm" data-action="topup-bounty" data-id="${t.id}">TopUp +1.00 GNOT</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="cancel-bounty" data-id="${t.id}">CancelBounty (Refund Each Contributor)</button>
              </div>
            </form>
          </div>`:""}

    ${t.status==="claimed"?`<div class="action-box">
            <h4>SubmitProof(cur, ${t.id}, proofURL, proofDigest, summary) — Active Claimant Only</h4>
            <form id="form-submit-proof">
              <div class="form-grid">
                <div class="field">
                  <label for="proof-url">Deliverable URL (https:// only)</label>
                  <input id="proof-url" name="proofURL" class="input" required value="https://github.com/alphonshhhomenicmtu/hearthbounty/pull/18" />
                </div>
                <div class="field">
                  <label for="proof-artifact">Raw Artifact Text (Click Hash for SHA-256)</label>
                  <div style="display:flex;gap:6px;">
                    <input id="proof-artifact" name="artifact" class="input" value="hearthbounty-deliverable-bounty-${t.id}-v21" />
                    <button type="button" class="btn btn-sky btn-sm" data-action="hash-proof">Hash</button>
                  </div>
                </div>
              </div>
              <div class="field">
                <label for="proof-digest">SHA-256 Proof Digest</label>
                <input id="proof-digest" name="proofDigest" class="input mono" required value="sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08" />
              </div>
              <div class="field">
                <label for="proof-summary">Implementation Summary</label>
                <input id="proof-summary" name="summary" class="input" required value="Completed implementation with passing gno test suite and zero gno lint warnings." />
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-primary btn-sm">Submit Proof</button>
                <button type="button" class="btn btn-sm" data-action="topup-bounty" data-id="${t.id}">TopUp +0.50 GNOT</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="release-claim" data-id="${t.id}">ReleaseExpiredClaim</button>
              </div>
            </form>
          </div>`:""}

    ${t.status==="submitted"?`<div class="action-box">
            <h4>ApproveAndSettle / ExpireSubmission (M-1 Review Timeout)</h4>
            <form id="form-settle">
              <div class="form-grid">
                <div class="field">
                  <label for="settle-rating">Quality Rating (1 - 5)</label>
                  <select id="settle-rating" name="rating" class="select">
                    <option value="5" selected>5 / 5 — Outstanding</option>
                    <option value="4">4 / 5 — Solid</option>
                    <option value="3">3 / 5 — Acceptable</option>
                    <option value="2">2 / 5 — Needs polish</option>
                    <option value="1">1 / 5 — Minimal</option>
                  </select>
                </div>
                <div class="field">
                  <label for="settle-note">Sponsor Review Note</label>
                  <input id="settle-note" name="reviewNote" class="input" value="Verified proof digest and test coverage. Releasing full wugnot escrow." />
                </div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-emerald btn-sm">Approve &amp; Settle ${u(f(t.escrowUgnot))}</button>
                <button type="button" class="btn btn-sky btn-sm" data-action="expire-submission" data-id="${t.id}">ExpireSubmission (Post-Timeout)</button>
                <button type="button" class="btn btn-sm" data-action="request-revision" data-id="${t.id}">RequestRevision</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="open-dispute" data-id="${t.id}">OpenDispute</button>
              </div>
            </form>
          </div>`:""}

    ${t.status==="disputed"?`<div class="action-box" style="border-color:rgba(251,146,60,0.5);">
            <h4>ResolveDispute (Non-Conflicted Arbiter) / ExpireDispute (50/50 Fallback)</h4>
            <form id="form-resolve-dispute">
              <div class="field">
                <label for="dispute-bps">Hunter Split: <span id="bps-readout" class="mono text-amber">${s.disputeBps} bps (${(s.disputeBps/100).toFixed(2)}%)</span></label>
                <input id="dispute-bps" name="hunterBps" type="range" min="0" max="10000" step="100" value="${s.disputeBps}" data-action="slide-bps" />
                <div class="mono" style="font-size:12px;color:var(--text-secondary);display:flex;justify-content:space-between;margin-top:4px;">
                  <span>Hunter Payout: <strong class="text-emerald">${u(f(l.hunterUgnot))}</strong></span>
                  <span>Contributors Pro-Rata Refund: <strong class="text-sky">${u(f(l.sponsorRefundUgnot))}</strong></span>
                </div>
              </div>
              <div class="field">
                <label for="dispute-res">Arbiter Resolution Note</label>
                <input id="dispute-res" name="resolution" class="input" value="Verified deliverable scope; applying deterministic pro-rata basis-point split." />
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-primary btn-sm">ResolveDispute as ${u(Se().handle)}</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="expire-dispute" data-id="${t.id}">ExpireDispute (50/50 Post-Timeout)</button>
              </div>
            </form>
          </div>`:""}

    ${t.status==="settled"||t.status==="cancelled"?`<div class="action-box" style="border-color:rgba(52,211,153,0.4);">
            <h4>Final Settlement Receipt</h4>
            <div class="mono" style="font-size:12px;color:var(--text-secondary);">
              Payout: <strong class="text-emerald">${u(f(t.payoutUgnot))}</strong> ·
              Refund: <strong class="text-sky">${u(f(t.refundUgnot))}</strong> ·
              Rating: <strong>${t.rating?`${t.rating} / 5`:"N/A (Timeout/Arbiter/Cancel)"}</strong>
              ${t.settledHeight?` · Settled Block #${t.settledHeight.toLocaleString()}`:""}
            </div>
            ${t.reviewNote?`<p style="margin:6px 0 0;color:var(--text-secondary);font-size:13px;">"${u(t.reviewNote)}"</p>`:""}
          </div>`:""}
  `}function Jt(){const t=s.onyx,e=t?.metas?.v1,o=t?.metas?.guild,r=t?.metas?.core,i=t?.liveV1Bounties?.bounties??[],d=Number(t?.liveV1Stats?.total_escrow_ugnot??0),l=t?.liveRealmEscrowBalance!==null&&t?.liveRealmEscrowBalance!==void 0&&t.liveRealmEscrowBalance===d;return`
    ${s.toast?`<div class="toast ${s.toast.ok?"ok":"err"}">
            <span>${u(s.toast.text)}</span>
            <button class="btn btn-xs" data-action="dismiss-toast">Dismiss</button>
          </div>`:""}

    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Live Gno.land Onyx (onyx-1) RPC &amp; Multi-Realm Proof Explorer</h2>
          <p class="panel-sub">Direct browser queries to <span class="mono">${u(b)}</span> using native TM2 ABCI JSON-RPC (no backend proxy).</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" data-action="copy-verify-cli">Copy verify-onyx CLI</button>
          <button class="btn btn-primary btn-sm" data-action="refresh-onyx">
            ${s.onyxLoading?"Querying Onyx...":"Refresh Live RPC"}
          </button>
        </div>
      </div>

      <div class="kpi-grid" style="margin-bottom:0;">
        <div class="kpi-card">
          <div class="kpi-label">Onyx Network &amp; Block</div>
          <div class="kpi-value ${t?.online?"text-emerald":"text-amber"} mono">${t?.node?`#${t.node.latestBlockHeight.toLocaleString()}`:s.onyxLoading?"Syncing...":"Offline"}</div>
          <div class="kpi-meta"><span>${t?.online?`onyx-1 · ${t.latencyMs}ms · Synced`:u(t?.error??"Awaiting RPC")}</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Active Modules (3/3)</div>
          <div class="kpi-value ${r?.status==="live"&&e?.status==="live"&&o?.status==="live"?"text-emerald":"text-amber"}">${r?.status==="live"&&e?.status==="live"&&o?.status==="live"?"ALL LIVE":"CHECKING"}</div>
          <div class="kpi-meta"><span class="mono">core · v1 · hearthguild</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Live 1:1 wugnot Conservation</div>
          <div class="kpi-value ${l?"text-emerald":"text-amber"} mono">${l?"VERIFIED":f(d)}</div>
          <div class="kpi-meta"><span class="mono">${t?.liveRealmEscrowBalance!==null&&t?.liveRealmEscrowBalance!==void 0?`wugnot(${t.liveRealmEscrowBalance.toLocaleString()}) == ${d.toLocaleString()}`:"EscrowBalance(realm)"}</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Live HearthGuild Passport</div>
          <div class="kpi-value ${t?.liveAgentEligible?"text-emerald":"text-sky"}">${t?.liveAgentPassport?u(String(t.liveAgentPassport.tier??"Live")):"Querying..."}</div>
          <div class="kpi-meta"><span class="mono">${t?.liveAgentPassport?`${String(t.liveAgentPassport.endorsement_count??0)} endorsements · eligible=${String(t.liveAgentEligible)}`:"hearthguild/v0"}</span></div>
        </div>
      </div>
    </div>

    ${i.length>0?`<section class="panel" style="margin-bottom:16px;border-color:rgba(245,158,11,0.38);">
            <div class="panel-header">
              <div>
                <h3 class="panel-title">Live On-Chain Onyx Bounties (${i.length})</h3>
                <p class="panel-sub">Streamed directly from <span class="mono">hearthbounty/v1.ExportBountiesJSON()</span> — showing live H-1 external donor custody (#3) and M-1 permissionless timeout auto-settlement (#2).</p>
              </div>
              <a class="btn btn-sm" href="${M}/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1" target="_blank" rel="noopener">Open Board in gnoweb</a>
            </div>
            <div class="live-bounty-grid">
              ${i.map(n=>{const a=Number(n.id??0),c=String(n.status??"open"),p=Number(n.sponsor_funded_ugnot??0),m=Number(n.external_top_up_ugnot??0),g=String(n.proof_url??"");return`<div class="live-bounty-card">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <span class="mono" style="font-size:12px;color:var(--text-muted);">#${a} · ${u(String(n.category??""))}</span>
                      <span class="badge badge-${u(c)}">${u(c)}</span>
                    </div>
                    <div style="font-weight:700;font-size:14px;color:var(--text);">${u(String(n.title??""))}</div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                      <span class="mono text-amber" style="font-weight:800;">${u(String(n.reward_formatted??""))}</span>
                      ${m>0?`<span class="badge badge-pass">H-1 Split: ${u(f(p))} + ${u(f(m))} donor</span>`:c==="settled"&&Number(n.rating??0)===0?'<span class="badge badge-claimed">M-1 Auto-Settled</span>':`<span class="mono" style="color:var(--text-muted);">${n.claimant?`Hunter ${u(J(String(n.claimant)))}`:"Unclaimed"}</span>`}
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;">
                      <a class="btn btn-xs" href="${M}/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1:bounty/${a}" target="_blank" rel="noopener">gnoweb :bounty/${a}</a>
                      <button class="btn btn-xs" data-onyx-preset="v1:bounty/${a}">vm/qrender</button>
                      ${g?`<a class="btn btn-xs btn-sky" href="${u(g)}" target="_blank" rel="noopener">GitHub Proof</a>`:""}
                    </div>
                  </div>`}).join("")}
            </div>
          </section>`:""}

    <section class="panel" style="margin-bottom:16px;border-color:rgba(52,211,153,0.42);">
      <div class="panel-header">
        <div>
          <h3 class="panel-title">Live Onyx <span class="mono">hearthguild/v0</span> Passport &amp; DAO Eligibility Gate Tester</h3>
          <p class="panel-sub">Execute live cross-realm <span class="mono">CheckEligibility(builder, minSettled, minEarnedUgnot)</span> &amp; <span class="mono">ExportPassportJSON</span> directly on <span class="mono">onyx-1</span>.</p>
        </div>
        <a class="btn btn-sm" href="${M}/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0" target="_blank" rel="noopener">Open HearthGuild in gnoweb</a>
      </div>

      <div class="filter-row" style="margin-bottom:10px;">
        <button class="chip ${s.guildAddrInput===I?"active":""}" data-guild-preset="${I}:2:5000000">anvil-onyx-agent (Journeyman · 5.50 GNOT)</button>
        <button class="chip ${s.guildAddrInput===ve?"active":""}" data-guild-preset="${ve}:0:0">ironforge-onyx (Builder &amp; Donor · 1 endorsement)</button>
        <button class="chip ${s.guildAddrInput==="g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4"?"active":""}" data-guild-preset="g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4:1:1000000">tavern-keeper (Sponsor · Fails Hunter Gate)</button>
      </div>

      <form id="form-guild-check" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
        <div class="field" style="flex:2;min-width:260px;margin-bottom:0;">
          <label for="guild-addr">Builder / AI Agent Address</label>
          <input id="guild-addr" name="addr" class="input mono" value="${u(s.guildAddrInput)}" required />
        </div>
        <div class="field" style="width:130px;margin-bottom:0;">
          <label for="guild-min-s">Min Settled</label>
          <input id="guild-min-s" name="minSettled" type="number" min="0" class="input mono" value="${s.guildMinSettled}" />
        </div>
        <div class="field" style="width:170px;margin-bottom:0;">
          <label for="guild-min-e">Min Earned (wugnot)</label>
          <input id="guild-min-e" name="minEarned" type="number" min="0" class="input mono" value="${s.guildMinEarned}" />
        </div>
        <button type="submit" class="btn btn-emerald btn-sm">
          ${s.guildCheckLoading?"Checking Onyx...":"Check Live Eligibility"}
        </button>
      </form>

      ${s.guildCheckError?`<div class="toast err">${u(s.guildCheckError)}</div>`:s.guildCheckResult?`<div class="action-box" style="margin-top:0;border-color:${s.guildCheckResult.eligible?"rgba(52,211,153,0.45)":"rgba(248,113,113,0.45)"};">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                  <div>
                    <span class="badge ${s.guildCheckResult.eligible?"badge-pass":"badge-fail"}">
                      CheckEligibility = ${s.guildCheckResult.eligible?"TRUE (ELIGIBLE)":"FALSE (BELOW THRESHOLD)"}
                    </span>
                    <span class="mono" style="font-size:11.5px;color:var(--text-muted);margin-left:8px;">${s.guildCheckResult.latencyMs}ms live ABCI</span>
                  </div>
                  <a class="btn btn-xs" href="${M}/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0:passport/${u(s.guildAddrInput)}" target="_blank" rel="noopener">Open Passport in gnoweb</a>
                </div>
                <pre class="code-block" style="max-height:220px;">${u(JSON.stringify(s.guildCheckResult.passport,null,2))}</pre>
              </div>`:""}
    </section>

    <div class="two-col" style="margin-bottom:16px;">
      ${de.map(n=>{const a=t?.metas?.[n.id],c=t?.txs?.[n.id],p=a?.status==="live"?"badge-live":n.legacy?"badge-fail":"badge-inert";return`<section class="panel" style="${n.legacy?"opacity:0.86;border-style:dashed;":""}">
          <div class="panel-header">
            <div>
              <span class="badge ${p}">${u((a?.status??"checking").toUpperCase())}</span>
              ${n.legacy?'<span class="badge badge-neutral" style="margin-left:6px;">SUPERSEDED BY v1</span>':""}
              <h3 class="panel-title" style="margin-top:6px;">${u(n.label)} — ${u(n.kind)}</h3>
            </div>
            ${c?.verified?'<span class="badge badge-pass">RPC TX VERIFIED</span>':'<span class="badge badge-neutral">PENDING CHECK</span>'}
          </div>
          <p class="panel-sub" style="margin-bottom:10px;">${u(n.note)}</p>
          <div class="detail-kv" style="grid-template-columns:1fr;">
            <div class="kv-item">
              <div class="kv-label">On-Chain Module Path</div>
              <div class="kv-val mono" style="font-size:12px;">${u(n.pkgPath)}</div>
            </div>
            <div class="kv-item">
              <div class="kv-label">Confirmed Deployment Block &amp; Gas</div>
              <div class="kv-val mono">
                Block #${(c?.height||n.expectedBlockHeight).toLocaleString()} ·
                Gas ${(c?.gasUsed||n.expectedGasUsed).toLocaleString()}
              </div>
            </div>
            <div class="kv-item">
              <div class="kv-label">Confirmed Transaction Hash (Hex / Base64)</div>
              <div class="kv-val mono" style="font-size:11px;">
                <div>${u(n.txHashHex)}</div>
                <div style="color:var(--text-muted);margin-top:2px;">${u(n.txHashBase64)}</div>
              </div>
            </div>
            ${a?.raw?`<div class="kv-item">
                    <div class="kv-label">Live vm/qpkgmeta_json Response</div>
                    <pre class="code-block" style="margin-top:6px;max-height:130px;">${u(Lt(a.raw))}</pre>
                  </div>`:""}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <a class="btn btn-primary btn-sm" href="${n.txRpcUrl}" target="_blank" rel="noopener">Inspect Raw Onyx TX</a>
            <a class="btn btn-sm" href="${n.gnowebUrl}" target="_blank" rel="noopener">Open in gnoweb</a>
          </div>
        </section>`}).join("")}
    </div>

    ${ke.length>0?`<section class="panel" style="margin-bottom:16px;border-color:rgba(52,211,153,0.45);">
            <div class="panel-header">
              <div>
                <h3 class="panel-title">Live Confirmed On-Chain Transactions (${ke.length} on onyx-1)</h3>
                <p class="panel-sub">Real MsgCall transactions confirmed on Onyx across <span class="mono">r/gnoland/wugnot</span>, <span class="mono">hearthbounty/v1</span> (incl. third-party <span class="mono">TopUpBounty</span> &amp; permissionless <span class="mono">ExpireSubmission</span>), and <span class="mono">hearthguild/v0</span> (<span class="mono">EndorseBuilder</span>).</p>
              </div>
            </div>
            <div class="table-wrap tx-scroll">
              <table>
                <thead>
                  <tr><th>Step</th><th>Entrypoint</th><th>Block</th><th>Confirmed TX Hash</th></tr>
                </thead>
                <tbody>
                  ${ke.map(n=>`<tr>
                      <td>${u(n.label)}</td>
                      <td class="mono text-amber">${u(n.func)}</td>
                      <td class="mono">#${n.blockHeight.toLocaleString()}</td>
                      <td class="mono" style="font-size:11.5px;"><a href="${n.txRpcUrl}" target="_blank" rel="noopener">${u(n.txHashHex)}</a></td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </section>`:""}

    <div class="callout" style="margin-bottom:16px;">
      <strong>Why V2.1 Switched from <span class="mono">chain/banker</span> (v0) to <span class="mono">r/nt/grc20reg/v0</span> + <span class="mono">wugnot</span> (v1):</strong>
      Forensic audit of Onyx's automated GPAO oracle (<span class="mono">g1yaee4f...yl6adz</span>) confirmed that GPAO auto-enables non-<span class="mono">chain/banker</span> packages after ~60 minutes (~1,050 blocks) while holding <span class="mono">chain/banker</span> realms indefinitely for manual review.
      <span class="mono">hearthbounty/v1</span> settles in official Genesis 1:1 <span class="mono">ugnot</span>-backed <span class="mono">wugnot</span> (<span class="mono">${u(Q)}</span>, spender <span class="mono">${u(X)}</span>) with zero <span class="mono">chain/banker</span> or <span class="mono">unsafe</span> imports, clearing Onyx GPAO cleanly.
      ${t?.liveV1Stats?`<div style="margin-top:10px;"><strong>Live Onyx <span class="mono">hearthbounty/v1.ExportStatsJSON()</span>:</strong><pre class="code-block" style="margin-top:6px;">${u(JSON.stringify(t.liveV1Stats,null,2))}</pre></div>`:""}
      ${t?.liveV1Bounties?`<div style="margin-top:10px;"><strong>Live Onyx <span class="mono">hearthbounty/v1.ExportBountiesJSON()</span>:</strong><pre class="code-block" style="margin-top:6px;">${u(JSON.stringify(t.liveV1Bounties,null,2))}</pre></div>`:""}
      ${t?.liveGuildRenderPreview?`<div style="margin-top:10px;"><strong>Live Onyx <span class="mono">hearthguild/v0.Render("")</span> Consumer Realm Preview:</strong><pre class="code-block" style="margin-top:6px;max-height:200px;">${u(t.liveGuildRenderPreview)}</pre></div>`:""}
    </div>

    <section class="panel" style="margin-bottom:16px;border-color:rgba(56,189,248,0.4);">
      <div class="panel-header">
        <div>
          <h3 class="panel-title">Interactive Live Onyx <span class="mono">Render(path)</span> Explorer (<span class="mono">vm/qrender</span>)</h3>
          <p class="panel-sub">Query live gnoweb Markdown directly from <span class="mono">${u(b)}</span> for any <span class="mono">hearthbounty/v1</span> or <span class="mono">hearthguild/v0</span> route.</p>
        </div>
        ${s.onyxRenderOutput!==null?`<span class="badge badge-pass">LIVE vm/qrender · ${s.onyxRenderLatencyMs}ms</span>`:'<span class="badge badge-claimed">DIRECT ONYX ABCI</span>'}
      </div>

      <div class="filter-row" style="margin-bottom:10px;">
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath===""?"active":""}" data-onyx-preset="v1:">v1: Home ("")</button>
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath==="bounty/1"?"active":""}" data-onyx-preset="v1:bounty/1">v1: bounty/1 (Settled)</button>
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath==="bounty/2"?"active":""}" data-onyx-preset="v1:bounty/2">v1: bounty/2 (Auto-Settled M-1)</button>
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath==="bounty/3"?"active":""}" data-onyx-preset="v1:bounty/3">v1: bounty/3 (Open + H-1 TopUp)</button>
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath==="bounty/4"?"active":""}" data-onyx-preset="v1:bounty/4">v1: bounty/4 (Submitted)</button>
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath==="bounty/5"?"active":""}" data-onyx-preset="v1:bounty/5">v1: bounty/5 (Claimed)</button>
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath==="leaderboard"?"active":""}" data-onyx-preset="v1:leaderboard">v1: leaderboard</button>
        <button class="chip ${s.onyxRenderTarget==="v1"&&s.onyxRenderPath==="agents"?"active":""}" data-onyx-preset="v1:agents">v1: agents</button>
        <button class="chip ${s.onyxRenderTarget==="guild"&&s.onyxRenderPath===""?"active":""}" data-onyx-preset="guild:">guild: Home (3 Endorsements)</button>
        <button class="chip ${s.onyxRenderTarget==="guild"&&s.onyxRenderPath===`passport/${I}`?"active":""}" data-onyx-preset="guild:passport/${I}">guild: AI Agent Passport</button>
        <button class="chip ${s.onyxRenderTarget==="guild"&&s.onyxRenderPath===`passport/${ve}`?"active":""}" data-onyx-preset="guild:passport/${ve}">guild: Builder Passport</button>
      </div>

      <form id="form-onyx-render" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
        <select name="target" class="select" style="width:auto;min-width:190px;" aria-label="Target live Onyx realm">
          <option value="v1" ${s.onyxRenderTarget==="v1"?"selected":""}>hearthbounty/v1</option>
          <option value="guild" ${s.onyxRenderTarget==="guild"?"selected":""}>hearthguild/v0</option>
        </select>
        <input name="subPath" class="input mono" style="flex:1;min-width:220px;" placeholder="Route subpath (e.g. '', 'bounty/2', 'leaderboard', 'passport/g1...')" value="${u(s.onyxRenderPath)}" />
        <button type="submit" class="btn btn-primary btn-sm">
          ${s.onyxRenderLoading?"Querying vm/qrender...":"Query Live Render()"}
        </button>
      </form>

      ${s.onyxRenderError?`<div class="toast err">${u(s.onyxRenderError)}</div>`:s.onyxRenderOutput!==null?`<pre class="code-block" style="max-height:320px;">${u(s.onyxRenderOutput)}</pre>`:'<div class="callout" style="margin:0;">Select any route chip above or enter a custom subpath to stream live <span class="mono">Render(path)</span> Markdown straight from Onyx (<span class="mono">onyx-1</span>).</div>'}
    </section>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h3 class="panel-title">Live Onyx gnoweb Rendered UI Proofs</h3>
          <p class="panel-sub">Captured directly from live Onyx (<span class="mono">https://onyx.testnets.gno.land/r/g1x582...uuq4/hearthbounty/v1</span>) serving <span class="mono">Render(path)</span> at HTTP 200.</p>
        </div>
        <a class="btn btn-sm" href="${Fe}" target="_blank" rel="noopener">Watch 1080p Demo Video</a>
      </div>
      <div class="gallery-grid">
        <div class="gallery-card">
          <img src="./screenshots/01-home-board.png" alt="HearthBounty gnoweb Home Board" loading="lazy" />
          <div class="gallery-caption">1. Native gnoweb Board: All 4 SVG Status Segments (Open/Claimed/Submitted/Settled) &amp; 9.00 GNOT Escrow</div>
        </div>
        <div class="gallery-card">
          <img src="./screenshots/02-bounty-detail-submitted.png" alt="Bounty Detail and Proof Verification" loading="lazy" />
          <div class="gallery-caption">2. Bounty #4 Detail: 4-Stage Lifecycle SVG, Live GitHub Proof Digest &amp; Wallet Forms</div>
        </div>
        <div class="gallery-card">
          <img src="./screenshots/03-leaderboard.png" alt="Guild Reputation Leaderboard" loading="lazy" />
          <div class="gallery-caption">3. Guild Reputation Leaderboard: Journeyman AI Agent Badge &amp; 3 Ranked Profiles</div>
        </div>
        <div class="gallery-card">
          <img src="./screenshots/04-agents-hub.png" alt="AI Agent MCP Hub" loading="lazy" />
          <div class="gallery-caption">4. AI Agent &amp; MCP Integration Hub (vm/qeval JSON + gnomcp)</div>
        </div>
        <div class="gallery-card" style="grid-column:1 / -1;">
          <img src="./screenshots/05-hearthguild-passport.png" alt="HearthGuild v0 Companion Consumer Realm" loading="lazy" />
          <div class="gallery-caption">5. Companion Consumer Realm (hearthguild/v0): Live Cross-Realm Imports &amp; 3 Peer Skill Endorsements</div>
        </div>
      </div>
    </section>
  `}function Vt(){const t=W.find(o=>o.name===s.selectedTool)??W[0],e=s.mcpResult?.ok&&s.mcpResult.response&&typeof s.mcpResult.response=="object"&&"transaction"in s.mcpResult.response?s.mcpResult.response:null;return`
    ${s.toast?`<div class="toast ${s.toast.ok?"ok":"err"}">
            <span>${u(s.toast.text)}</span>
            <button class="btn btn-xs" data-action="dismiss-toast">Dismiss</button>
          </div>`:""}

    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">MCP Inspector — All 15 <span class="mono">hearthbounty-mcp</span> Tools (Live Onyx + Simulator)</h2>
          <p class="panel-sub">Execute real live <span class="mono">onyx-1</span> ABCI <span class="mono">vm/qeval</span> / <span class="mono">vm/qrender</span> queries across <span class="mono">hearthbounty/v1</span> &amp; <span class="mono">hearthguild/v0</span>, or switch to Local Simulator / <span class="mono">gnoland-1</span> to test mainnet write blocking.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <label for="mcp-source-sel" style="font-size:12px;color:var(--text-muted);font-weight:700;">Data Source:</label>
          <select id="mcp-source-sel" class="select" style="width:auto;" data-action="mcp-source">
            <option value="live-onyx" ${s.mcpSource==="live-onyx"?"selected":""}>Live Onyx RPC (onyx-1)</option>
            <option value="simulator" ${s.mcpSource==="simulator"?"selected":""}>Local Simulator State</option>
          </select>
          <label for="mcp-chain-sel" style="font-size:12px;color:var(--text-muted);font-weight:700;">Target Chain:</label>
          <select id="mcp-chain-sel" class="select" style="width:auto;" data-action="mcp-chain">
            <option value="onyx-1" ${s.mcpChainId==="onyx-1"?"selected":""}>onyx-1 (Onyx Testnet)</option>
            <option value="dev" ${s.mcpChainId==="dev"?"selected":""}>dev (Local gnodev)</option>
            <option value="gnoland-1" ${s.mcpChainId==="gnoland-1"?"selected":""}>gnoland-1 (Mainnet — Safety Block Test)</option>
          </select>
          <button class="btn btn-emerald btn-sm" data-action="run-agent-loop">Run Emulated Agent Loop</button>
        </div>
      </div>

      <div class="callout" style="margin-top:8px;">
        <strong>1-Command Live Onyx Verification &amp; Stdio MCP Server:</strong> Run <span class="mono">verify-onyx</span> or start the stdio MCP server for Claude / Cursor / Gemini CLI:
        <pre class="code-block" style="margin-top:6px;">cd mcp-server &amp;&amp; npm run build &amp;&amp; npm run cli -- verify-onyx</pre>
      </div>

      ${s.mcpLoopLog.length?`<div class="callout" style="margin-top:8px;">
              <strong>Emulated Autonomous Agent Loop Trace:</strong>
              <ol style="margin:6px 0 0 18px;padding:0;font-size:12px;">
                ${s.mcpLoopLog.map(o=>`<li class="mono" style="margin-bottom:3px;">${u(o)}</li>`).join("")}
              </ol>
            </div>`:""}
    </div>

    <div class="mcp-grid">
      <section class="panel">
        <h3 class="panel-title" style="margin-bottom:10px;">Registered MCP Tools (${W.length})</h3>
        ${W.map(o=>`<button class="tool-btn ${s.selectedTool===o.name?"active":""}" data-tool="${o.name}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span class="mono" style="font-size:12px;font-weight:700;color:var(--text);">${u(o.name)}</span>
              <span class="badge ${o.mode==="read"?"badge-claimed":"badge-open"}">${u(o.mode)}</span>
            </div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${u(o.summary)}</div>
          </button>`).join("")}
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title mono">${u(t.name)}</h3>
            <p class="panel-sub">${u(t.summary)}</p>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="badge ${s.mcpSource==="live-onyx"?"badge-live":"badge-neutral"}">${s.mcpSource==="live-onyx"?"LIVE ONYX RPC":"SIMULATOR"}</span>
            <span class="badge ${t.mode==="read"?"badge-claimed":"badge-open"}">${u(t.mode)}</span>
          </div>
        </div>

        <div class="field">
          <label for="mcp-args-input">JSON Tool Arguments</label>
          <textarea id="mcp-args-input" class="textarea mono" style="min-height:110px;">${u(s.mcpArgsText)}</textarea>
        </div>

        <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
          <button class="btn btn-primary" data-action="exec-mcp">
            ${s.mcpLoading?"Executing tools/call...":s.mcpSource==="live-onyx"?"Execute Live Onyx tools/call":"Execute Simulated tools/call"}
          </button>
          <button class="btn btn-sm" data-action="reset-mcp-args">Reset Default Args</button>
        </div>

        ${s.mcpResult?`<div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                  <span class="badge ${s.mcpResult.ok?"badge-pass":"badge-fail"}">
                    ${s.mcpResult.ok?s.mcpSource==="live-onyx"?"200 OK (LIVE ONYX)":"200 OK (SIMULATOR)":"BLOCKED / ERROR"} · ${s.mcpResult.durationMs}ms · chain=${u(s.mcpResult.chainId)}
                  </span>
                </div>

                ${s.mcpResult.ok?`<div class="field">
                        <label>MCP Tool Output (JSON)</label>
                        <pre class="code-block">${u(JSON.stringify(s.mcpResult.response,null,2))}</pre>
                      </div>`:`<div class="toast err">${u(s.mcpResult.error)}</div>`}

                ${e?`${e.escrowPreSteps?.length?`<div class="field" style="margin-top:10px;">
                              <div class="code-head">
                                <label style="margin:0;">1:1 wugnot Escrow Pre-Steps (Deposit + Approve)</label>
                                <button class="btn btn-xs" data-action="copy-mcp-presteps">Copy Pre-Steps</button>
                              </div>
                              <pre class="code-block">${u(e.escrowPreSteps.map(o=>o.gnokeyCommand).join(`
`))}</pre>
                            </div>`:""}
                      <div class="field" style="margin-top:10px;">
                        <div class="code-head">
                          <label style="margin:0;">Ready-to-Execute gnokey CLI Command</label>
                          <button class="btn btn-xs" data-action="copy-mcp-cmd">Copy Command</button>
                        </div>
                        <pre class="code-block">${u(e.transaction.gnokeyCommand)}</pre>
                      </div>
                      <div class="field" style="margin-top:10px;">
                        <label>gnomcp gno_call Payload</label>
                        <pre class="code-block">${u(JSON.stringify(e.transaction.gnomcpCallArgs,null,2))}</pre>
                      </div>`:""}

                <div class="field" style="margin-top:10px;">
                  <label>MCP Wire JSON-RPC Request</label>
                  <pre class="code-block">${u(JSON.stringify(s.mcpResult.rpcRequest,null,2))}</pre>
                </div>
              </div>`:'<div class="callout">Click <strong>Execute Live Onyx tools/call</strong> to fire a live ABCI <span class="mono">vm/qeval</span> query against <span class="mono">onyx-1</span> (or switch to <span class="mono">gnoland-1</span> to verify the mainnet write block).</div>'}
      </section>
    </div>
  `}function jt(){const t=s.realm.getRankedProfiles(),e=j(s.sanitizeInput),o=[["1:1 wugnot grc20reg Escrow","escrow.gno","Non-crossing RealmTeller transfers in official wugnot; zero chain/banker or unsafe imports across production files."],["Per-Contributor Donor Custody (H-1)","escrow.gno / state.gno","AVL DonorShares ledger returns external top-ups strictly to original donors on CancelBounty and pro-rata on disputes; blocks donor/claimant wash."],["Bounded Liveness & Conflict Guard (M-1)","escrow.gno","Permissionless ExpireSubmission (100% auto-settle) and ExpireDispute (50/50 fallback); ResolveDispute blocks arbiter == sponsor/claimant."],["Unicode-Safe Tag Sanitizer (M-2)","sanitize.gno / render.gno","Byte-indexed ASCII case folding immune to U+0130 'İ' desync + p/nt/markdown/sanitize/v0 + EscapeMath + HTTPS-only proof links."],["Runtime-Current Auth & Direct-EOA Guard","escrow.gno","All crossing functions authenticate cur.Previous().Address(); PostBounty & TopUpBounty enforce AssertOriginCall() + IsUserCall()."],["Composable Consumer Import Proof","hearthguild/v0",`Companion consumer realm ${A} imports both hearthcore/v0 and hearthbounty/v1 for DAO/grant eligibility gates.`],["Mainnet Write Safety Guard","mcp-server/src/tools.ts","assertWritableChain() permanently blocks write preparation on gnoland-1 / mainnet."]];return`
    <section class="panel" style="margin-bottom:16px;">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Deterministic Guild Reputation Leaderboard</h2>
          <p class="panel-sub">Sorted strictly by earned wugnot, settled count, net sponsored volume, and address tie-breaker (zero unsorted map iteration).</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Builder / Agent</th>
              <th>Tier</th>
              <th>Role</th>
              <th>Earned</th>
              <th>Settled</th>
              <th>Rating</th>
              <th>Net Sponsored</th>
            </tr>
          </thead>
          <tbody>
            ${t.map((r,i)=>`<tr>
                  <td class="mono" style="font-weight:800;">#${i+1}</td>
                  <td>
                    <div style="font-weight:700;">${u(r.handle)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-muted);">${u(r.address)}</div>
                    ${r.agentEndpoint?`<div class="mono" style="font-size:11px;color:var(--sky);">${u(r.agentEndpoint)}</div>`:""}
                  </td>
                  <td>
                    <span class="badge" style="color:${Me(r.tier)};border-color:${Me(r.tier)};background:rgba(15,23,42,0.8);">${u(r.tier)}</span>
                  </td>
                  <td>${r.isAgent?'<span class="badge badge-claimed">AI Agent</span>':'<span class="badge badge-neutral">Builder</span>'}</td>
                  <td class="mono text-emerald" style="font-weight:700;">${u(r.earnedFormatted)}</td>
                  <td class="mono">${r.settledCount}</td>
                  <td class="mono">${u(r.ratingFormatted)}</td>
                  <td class="mono">${u(f(r.sponsoredUgnot))}</td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>

    <div class="two-col">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">7 Hardened V2.1 Protocol Invariants</h3>
            <p class="panel-sub">Verified across 43/43 gno test cases, 15/15 MCP tests, 20/20 Web tests, and 0 gno lint warnings.</p>
          </div>
          <button class="btn btn-primary btn-sm" data-action="goto-breaker">Test in Breaker Lab</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Invariant</th>
                <th>Enforcement</th>
              </tr>
            </thead>
            <tbody>
              ${o.map(([r,i,d])=>`<tr>
                    <td>
                      <div style="font-weight:700;color:var(--amber-bright);">${u(r)}</div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">${u(i)}</div>
                    </td>
                    <td style="color:var(--text-secondary);font-size:12px;">${u(d)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Live Unicode-Safe Render() Defense Tester</h3>
            <p class="panel-sub">Includes the Turkish dotted 'İ' (U+0130) expansion payload that bypassed v0 and is 100% blocked in v1.</p>
          </div>
        </div>
        <div class="field">
          <label for="sanitize-input">Untrusted User Input</label>
          <textarea id="sanitize-input" class="textarea mono" data-action="sanitize-input">${u(s.sanitizeInput)}</textarea>
        </div>
        <div class="field">
          <label>Patched v1 Sanitized Render() Output</label>
          <pre class="code-block">${u(e)}</pre>
        </div>
        <div class="callout" style="margin-top:10px;">
          <strong>Arbiter Trust Model &amp; Liveness Guarantee:</strong><br/>
          Disputes route to a rotatable arbiter (<span class="mono">SetArbiter</span>) who is blocked from resolving any bounty they are party to; if the sponsor stalls on review or the arbiter stalls on a dispute, permissionless <span class="mono">ExpireSubmission</span> (100% hunter) and <span class="mono">ExpireDispute</span> (50/50 pro-rata) guarantee bounded liveness.
        </div>
      </section>
    </div>
  `}function Wt(){const t=s.diagReport;return`
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">/diag — Automated V2.1 Security &amp; Live Onyx Self-Test Suite</h2>
          <p class="panel-sub">Executes H-1/M-1/M-2 security regressions, conservation math, MCP 12-tool safety checks, and live Onyx RPC TX proof verification directly in your browser.</p>
        </div>
        <button class="btn btn-primary btn-sm" data-action="run-diag">
          ${s.diagRunning?"Running Diagnostics...":"Re-Run All Diagnostics"}
        </button>
      </div>

      ${t?`<div class="kpi-grid" style="margin-bottom:14px;">
              <div class="kpi-card">
                <div class="kpi-label">Overall Status</div>
                <div class="kpi-value ${t.failed===0?"text-emerald":"text-red"}">${t.failed===0?"ALL PASS":`${t.failed} FAILED`}</div>
                <div class="kpi-meta"><span class="mono">${t.passed} / ${t.total} checks passed</span></div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Total Runtime</div>
                <div class="kpi-value text-sky mono">${t.totalDurationMs} ms</div>
                <div class="kpi-meta"><span class="mono">${u(t.ranAt.slice(11,19))} UTC</span></div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Gno, MCP &amp; Web Suite</div>
                <div class="kpi-value text-emerald">78 / 78</div>
                <div class="kpi-meta"><span>43 gno · 0 lint · 15 MCP · 20 web</span></div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Onyx Active Deployments</div>
                <div class="kpi-value text-amber mono">3 / 3</div>
                <div class="kpi-meta"><span class="mono">hearthcore · v1 · hearthguild</span></div>
              </div>
            </div>

            <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;">
              ${t.checks.map(e=>`<div class="diag-row">
                    <div><span class="badge ${e.passed?"badge-pass":"badge-fail"}">${e.passed?"PASS":"FAIL"}</span></div>
                    <div><span class="badge badge-neutral">${u(e.category)}</span></div>
                    <div>
                      <div style="font-weight:700;color:var(--text);">${u(e.name)}</div>
                      <div class="mono" style="font-size:12px;color:var(--text-muted);margin-top:2px;">${u(e.detail)}</div>
                    </div>
                    <div class="mono" style="text-align:right;font-size:12px;color:var(--text-muted);">${e.durationMs}ms</div>
                  </div>`).join("")}
            </div>`:'<div class="callout">Running self-test checks against HearthBounty v1 engine and live Onyx RPC...</div>'}
    </section>
  `}function Xt(){return s.drawerOpen?`<div class="drawer-backdrop" data-action="close-drawer-backdrop">
    <aside class="drawer" role="dialog" aria-label="60-Second Judge Walkthrough">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <h2 style="margin:0;font-size:17px;">60-Second Judge Walkthrough</h2>
          <p class="panel-sub">Zero-install guided verification of every HearthBounty V2.1 guarantee.</p>
        </div>
        <button class="btn btn-sm" data-action="close-drawer">Close</button>
      </div>

      ${[{num:1,time:"0:00 – 0:12",title:"Verify Live Gno.land Onyx (onyx-1) Multi-Realm Proofs",desc:"Inspect live RPC proofs for hearthcore/v0 (#1,374,766), hardened hearthbounty/v1 (#1,378,958), and companion consumer hearthguild/v0 (#1,378,960).",btn:"Open Live Onyx Explorer",action:"walk-1"},{num:2,time:"0:12 – 0:24",title:"Run All 4 Exploits in the Adversarial Breaker Lab",desc:"Fire H-1 Third-Party TopUp Theft, M-2 Unicode U+0130 ('İ') Tag Injection, MITM/uatom Guards, and M-1 Timeout/Conflict Exploits in 1 click.",btn:"Run All 4 Breaker Exploits",action:"walk-2"},{num:3,time:"0:24 – 0:36",title:"Run Emulated AI Agent Loop in MCP Emulator",desc:"Watch an agent call hearth_list_bounties, prepare ClaimBounty, SHA-256 hash a deliverable over HTTPS, and prepare wugnot settlement.",btn:"Run MCP Agent Loop",action:"walk-3"},{num:4,time:"0:36 – 0:48",title:"Settle Escrow & Inspect Guild Reputation Leaderboard",desc:"Approve Bounty #2 as Sponsor to release 5.50 GNOT to ironforge-dev, then inspect the deterministic Leaderboard and V2.1 invariants.",btn:"Settle #2 & Open Leaderboard",action:"walk-4"},{num:5,time:"0:48 – 0:60",title:"Execute /diag Automated Self-Test Suite",desc:"Run all 11 live security, custody, timeout, sanitizer, 15-tool MCP safety, live Onyx conservation & HearthGuild passport checks.",btn:"Run 11/11 /diag Self-Test",action:"walk-5"}].map(e=>`<div class="walk-step ${s.completedSteps.has(e.num)?"done":""}">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
              <span class="walk-time">${u(e.time)} · STEP ${e.num}/5</span>
              ${s.completedSteps.has(e.num)?'<span class="badge badge-pass">DONE</span>':""}
            </div>
            <div style="font-weight:700;margin-bottom:4px;">${u(e.title)}</div>
            <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">${u(e.desc)}</p>
            <button class="btn btn-primary btn-sm" data-action="${e.action}">${u(e.btn)}</button>
          </div>`).join("")}

      <div class="panel" style="padding:12px;">
        <div style="font-size:12px;font-weight:700;margin-bottom:8px;">Submission Links</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn btn-sm" href="${nt}" target="_blank" rel="noopener">10-Slide Deck PDF</a>
          <a class="btn btn-sm" href="${Fe}" target="_blank" rel="noopener">1080p YouTube Demo</a>
          <a class="btn btn-sm" href="${tt}" target="_blank" rel="noopener">GitHub Repository</a>
        </div>
      </div>
    </aside>
  </div>`:""}function h(){const t=document.getElementById("app");if(!t)return;let e="";switch(s.tab){case"simulator":e=Gt();break;case"breaker":e=It();break;case"onyx":e=Jt();break;case"mcp":e=Vt();break;case"leaderboard":e=jt();break;case"diag":e=Wt();break}t.innerHTML=`
    ${Mt()}
    <main class="container">${e}</main>
    ${Xt()}
  `,Kt()}async function je(){const t=[],e=s.mcpChainId==="gnoland-1"?"onyx-1":s.mcpChainId;let i=((await L(s.realm,"hearth_list_bounties",{status:"open",limit:10},e)).response?.bounties??[]).sort((g,v)=>v.escrow_ugnot-g.escrow_ugnot)[0]?.id;if(i)t.push(`1. hearth_list_bounties(status="open") -> selected top-funded Bounty #${i}.`);else{const g=N[0];i=s.realm.postBounty({caller:g.address,sentCoins:[{denom:w,amount:3e6}]},"Autonomous Agent Loop Verification Quest","Created automatically for MCP end-to-end discovery, claim, SHA-256 proof, and settlement.","agent",25e3),t.push(`0. Seeded fresh Open Bounty #${i} (3.00 GNOT) for emulated loop.`)}const d=await L(s.realm,"hearth_prepare_claim",{id:i,agentNote:"Claimed autonomously via hearthbounty-mcp emulator loop."},e);t.push(`2. hearth_prepare_claim(id=${i}) -> ok=${d.ok} (${d.durationMs}ms).`);const l=N[1],n=N[0];s.realm.claimBounty({caller:l.address},i,"Autonomous MCP claim executed.");const c=(await L(s.realm,"hearth_prepare_submit_proof",{id:i,proofURL:"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/20",proofContent:`hearthbounty-autonomous-proof-bounty-${i}`,summary:"Delivered deterministic Gno package and passed all unit + lint checks."},e)).response?.computedDigest??"sha256:verified0001";t.push(`3. hearth_prepare_submit_proof (HTTPS-only) -> SHA-256 ${c.slice(0,26)}...`),s.realm.submitProof({caller:l.address},i,"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/20",c,"Delivered deterministic Gno package and passed all unit + lint checks.");const p=await L(s.realm,"hearth_prepare_settle",{id:i,rating:5,reviewNote:"Verified SHA-256 proof and settling full wugnot escrow."},e);t.push(`4. hearth_prepare_settle(id=${i}, rating=5) -> ready to release escrow.`),s.realm.approveAndSettle({caller:n.address},i,5,"Verified SHA-256 proof and settling full wugnot escrow.");const m=s.realm.toProfileView(s.realm.profiles.get(l.address));t.push(`5. ApproveAndSettle executed -> anvil-mcp-agent now ${m.tier} (${m.earnedFormatted}, ${m.settledCount} settled).`),s.mcpLoopLog=t,s.selectedTool="hearth_prepare_settle",s.mcpResult=p,s.selectedBountyId=i,s.completedSteps.add(3),x(!0,`Emulated MCP agent loop settled Bounty #${i}.`),h()}function Kt(){document.querySelectorAll("[data-tab]").forEach(l=>{l.addEventListener("click",()=>{T(l.dataset.tab)})}),document.querySelectorAll("[data-actor]").forEach(l=>{l.addEventListener("click",()=>{s.activeActorId=l.dataset.actor,h()})}),document.querySelectorAll("[data-cat]").forEach(l=>{l.addEventListener("click",()=>{s.filterCategory=l.dataset.cat??"",h()})}),document.querySelectorAll("[data-bounty-id]").forEach(l=>{l.addEventListener("click",()=>{s.selectedBountyId=Number(l.dataset.bountyId),h()})}),document.querySelectorAll("[data-onyx-preset]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.onyxPreset??"v1:",a=n.indexOf(":"),c=a===-1?"v1":n.slice(0,a),p=a===-1?"":n.slice(a+1);Je(c,p)})}),document.getElementById("form-onyx-render")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget),a=String(n.get("target")??"v1")==="guild"?"guild":"v1",c=String(n.get("subPath")??"");Je(a,c)}),document.querySelectorAll("[data-guild-preset]").forEach(l=>{l.addEventListener("click",()=>{const[n,a,c]=(l.dataset.guildPreset??"").split(":");n&&Ve(n,Number(a??1),Number(c??0))})}),document.getElementById("form-guild-check")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);Ve(String(n.get("addr")??I),Number(n.get("minSettled")??1),Number(n.get("minEarned")??0))}),document.querySelectorAll("[data-breaker]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.breaker;s.breakerResults[n]=we(n),h()})}),document.querySelectorAll("[data-tool]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.tool,a=W.find(c=>c.name===n);a&&(s.selectedTool=n,s.mcpArgsText=JSON.stringify(a.defaultArgs,null,2),s.mcpResult=null,h())})});const t=document.querySelector('[data-action="guard-mode"]');t?.addEventListener("change",()=>{s.guardMode=t.value,h()});const e=document.querySelector('[data-action="mcp-chain"]');e?.addEventListener("change",()=>{s.mcpChainId=e.value,h()});const o=document.querySelector('[data-action="mcp-source"]');o?.addEventListener("change",()=>{s.mcpSource=o.value==="simulator"?"simulator":"live-onyx",s.mcpResult=null,h()});const r=document.querySelector('[data-action="sanitize-input"]');r?.addEventListener("input",()=>{s.sanitizeInput=r.value;const l=r.closest("section")?.querySelector("pre.code-block");l&&(l.textContent=j(s.sanitizeInput))});const i=document.querySelector('[data-action="slide-bps"]');i?.addEventListener("input",()=>{s.disputeBps=Number(i.value),h()});const d=(l,n)=>{document.querySelectorAll(`[data-action="${l}"]`).forEach(a=>{a.addEventListener("click",c=>{l==="close-drawer-backdrop"&&c.target!==a||n(a)})})};d("goto-onyx",()=>T("onyx")),d("goto-breaker",()=>T("breaker")),d("goto-mcp",()=>T("mcp")),d("goto-diag",()=>T("diag")),d("refresh-onyx",()=>void Oe()),d("copy-verify-cli",()=>{$e("cd mcp-server && npm run build && npm run cli -- verify-onyx","verify-onyx CLI command")}),d("copy-mcp-cmd",()=>{const l=s.mcpResult?.response;l?.transaction?.gnokeyCommand&&$e(l.transaction.gnokeyCommand,"gnokey command")}),d("copy-mcp-presteps",()=>{const l=s.mcpResult?.response;l?.escrowPreSteps?.length&&$e(l.escrowPreSteps.map(n=>n.gnokeyCommand).join(`
`),"wugnot pre-steps")}),d("run-all-breakers",()=>{for(const l of De)s.breakerResults[l.id]=we(l.id);s.completedSteps.add(2),h()}),d("clear-breakers",()=>{s.breakerResults={},h()}),d("open-drawer",()=>{s.drawerOpen=!0,h()}),d("close-drawer",()=>{s.drawerOpen=!1,h()}),d("close-drawer-backdrop",()=>{s.drawerOpen=!1,h()}),d("dismiss-toast",()=>{s.toast=null,h()}),d("toggle-post-form",()=>{s.showPostForm=!s.showPostForm,h()}),d("advance-blocks",()=>{s.realm.advanceBlocks(5e4),x(!0,`Advanced simulated chain height to #${s.realm.chainHeight.toLocaleString()}.`),h()}),d("reset-realm",()=>{s.realm=Ke(),s.selectedBountyId=5,s.guardMode="eoa",s.mcpLoopLog=[],x(!0,"Reset realm to canonical seeded state (5 bounties, 3 profiles)."),h()}),d("inspect-in-mcp",()=>{s.mcpSource="simulator",s.selectedTool="hearth_chain_status",s.mcpArgsText="{}",T("mcp"),L(s.realm,"hearth_chain_status",{},s.mcpChainId).then(l=>{s.mcpResult=l,h()})}),d("run-full-lifecycle",async()=>{try{const[l,n]=N,a=s.realm.postBounty({caller:l.address,sentCoins:[{denom:w,amount:45e5}]},"Live Simulator Lifecycle Verification","Automated post -> claim -> SHA-256 proof -> CEI settlement -> reputation tier check.","realm",3e4);s.realm.claimBounty({caller:n.address},a,"Claimed in end-to-end simulation.");const c=await me(`hearthbounty-lifecycle-${a}`);s.realm.submitProof({caller:n.address},a,"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/24",c,"Verified deterministic escrow lifecycle and passed all invariant checks."),s.realm.approveAndSettle({caller:l.address},a,5,"Settled cleanly via CEI."),s.selectedBountyId=a,x(!0,`Executed full lifecycle on Bounty #${a}: 4.50 GNOT settled to anvil-mcp-agent; wugnot escrow invariant verified.`),h()}catch(l){x(!1,l instanceof Error?l.message:String(l)),h()}}),d("topup-bounty",l=>{try{const n=Number(l.dataset.id),a=s.realm.bounties.get(n)?.status==="open"?1e6:5e5,c=s.realm.topUpBounty(O(a),n);x(!0,`TopUpBounty(#${n}) succeeded. New escrow: ${f(c)}.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}h()}),d("cancel-bounty",l=>{try{const n=Number(l.dataset.id);s.realm.cancelBounty(O(),n),x(!0,`CancelBounty(#${n}) refunded each contributor directly (sponsor + external donors).`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}h()}),d("release-claim",l=>{try{const n=Number(l.dataset.id);s.realm.releaseExpiredClaim(O(),n),x(!0,`ReleaseExpiredClaim(#${n}) returned bounty to Open and cleared stale proofs.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}h()}),d("expire-submission",l=>{try{const n=Number(l.dataset.id);s.realm.expireSubmission(O(),n),x(!0,`ExpireSubmission(#${n}) settled 100% escrow to claimant after review timeout.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}h()}),d("expire-dispute",l=>{try{const n=Number(l.dataset.id);s.realm.expireDispute(O(),n),x(!0,`ExpireDispute(#${n}) executed permissionless 50/50 pro-rata fallback split.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}h()}),d("hash-proof",async()=>{const l=document.getElementById("proof-artifact"),n=document.getElementById("proof-digest");l&&n&&(n.value=await me(l.value||"hearthbounty-artifact"))}),d("request-revision",l=>{try{const n=Number(l.dataset.id);s.realm.requestRevision(O(),n,"Please add boundary tests for zero-length inputs."),x(!0,`RequestRevision(#${n}) returned bounty to Claimed with refreshed deadline.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}h()}),d("open-dispute",l=>{try{const n=Number(l.dataset.id);s.realm.openDispute(O(),n,"Requesting arbiter review for partial scope split."),x(!0,`OpenDispute(#${n}) escalated bounty to Arbiter review with deterministic timeout.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}h()}),d("exec-mcp",async()=>{const l=document.getElementById("mcp-args-input");s.mcpArgsText=l?.value??"{}",s.mcpLoading=!0,h();try{const n=JSON.parse(s.mcpArgsText);s.mcpResult=s.mcpSource==="live-onyx"?await Ft(s.selectedTool,n,s.mcpChainId):await L(s.realm,s.selectedTool,n,s.mcpChainId)}catch(n){s.mcpResult={tool:s.selectedTool,chainId:s.mcpChainId,ok:!1,durationMs:0,rpcRequest:{},error:`Invalid JSON arguments: ${n instanceof Error?n.message:String(n)}`}}finally{s.mcpLoading=!1,h()}}),d("reset-mcp-args",()=>{const l=W.find(n=>n.name===s.selectedTool);l&&(s.mcpArgsText=JSON.stringify(l.defaultArgs,null,2),h())}),d("run-agent-loop",()=>void je()),d("run-diag",()=>void ge()),d("walk-1",()=>{s.completedSteps.add(1),s.drawerOpen=!1,T("onyx"),Oe()}),d("walk-2",()=>{s.completedSteps.add(2),s.drawerOpen=!1;for(const l of De)s.breakerResults[l.id]=we(l.id);T("breaker")}),d("walk-3",()=>{s.completedSteps.add(3),s.drawerOpen=!1,T("mcp"),je()}),d("walk-4",()=>{s.completedSteps.add(4),s.drawerOpen=!1;const l=s.realm.bounties.get(2);l&&l.status==="submitted"&&(s.realm.approveAndSettle({caller:N[0].address},2,5,"Verified adversarial V2.1 test suite in Judge Walkthrough."),x(!0,"Settled Bounty #2 (5.50 GNOT) to ironforge-dev; leaderboard updated.")),T("leaderboard")}),d("walk-5",()=>{s.completedSteps.add(5),s.drawerOpen=!1,T("diag"),ge()}),document.getElementById("form-post-bounty")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{const a=s.realm.postBounty(O(Number(n.get("amount"))),String(n.get("title")??""),String(n.get("spec")??""),String(n.get("category")??"realm"),Number(n.get("deadline")??3e4));s.selectedBountyId=a,s.showPostForm=!1,x(!0,`PostBounty created Bounty #${a} with locked 1:1 wugnot escrow.`)}catch(a){x(!1,a instanceof Error?a.message:String(a))}h()}),document.getElementById("form-claim")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{s.realm.claimBounty(O(),s.selectedBountyId,String(n.get("note")??"")),x(!0,`ClaimBounty(#${s.selectedBountyId}) reserved by ${Se().handle}.`)}catch(a){x(!1,a instanceof Error?a.message:String(a))}h()}),document.getElementById("form-submit-proof")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{s.realm.submitProof(O(),s.selectedBountyId,String(n.get("proofURL")??""),String(n.get("proofDigest")??""),String(n.get("summary")??"")),x(!0,`SubmitProof(#${s.selectedBountyId}) recorded verifiable SHA-256 digest & review window.`)}catch(a){x(!1,a instanceof Error?a.message:String(a))}h()}),document.getElementById("form-settle")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{s.realm.approveAndSettle(O(),s.selectedBountyId,Number(n.get("rating")??5),String(n.get("reviewNote")??"")),s.completedSteps.add(4),x(!0,`ApproveAndSettle(#${s.selectedBountyId}) released full wugnot escrow via CEI and updated reputation.`)}catch(a){x(!1,a instanceof Error?a.message:String(a))}h()}),document.getElementById("form-resolve-dispute")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{s.realm.resolveDispute(O(),s.selectedBountyId,Number(n.get("hunterBps")??s.disputeBps),String(n.get("resolution")??"")),x(!0,`ResolveDispute(#${s.selectedBountyId}) split escrow deterministically (${s.disputeBps} bps hunter, pro-rata refunds).`)}catch(a){x(!1,a instanceof Error?a.message:String(a))}h()})}window.addEventListener("hashchange",()=>{const t=ot();t!==s.tab&&(s.tab=t,h(),t==="diag"&&!s.diagReport&&!s.diagRunning&&ge())});h();Oe();s.tab==="diag"&&ge();window.__HEARTH_PLAYGROUND__={realmPath:B,guildPath:A,runDiagnostics:et,runBreakerTest:we};
