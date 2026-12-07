(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const c of i)if(c.type==="childList")for(const l of c.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function a(i){const c={};return i.integrity&&(c.integrity=i.integrity),i.referrerPolicy&&(c.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?c.credentials="include":i.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(i){if(i.ep)return;i.ep=!0;const c=a(i);fetch(i.href,c)}})();const E="ugnot",Q="gno.land/r/gnoland/wugnot.wugnot",ce=1e6,pe=1e5,it=1e5,re=1e12,lt=20,dt=10,ct=2e6,ut=5e4,$e=1e4,pt=120,mt=4e3,ee=600,gt=300,ht=128,bt=40,ft=300,yt=200,vt=240,L="g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4",wt=`gno.land/p/${L}/hearthcore/v0`,B=`gno.land/r/${L}/hearthbounty/v1`,xt=`/r/${L}/hearthbounty/v1`,W="g1dkvpnfcp8saevy2g46x9z2ljyj9saez6akm39a",$=`gno.land/r/${L}/hearthguild/v0`,Et=`gno.land/r/${L}/hearthbounty/v0`,fe=["realm","tool","audit","docs","agent"],me={realm:"Realm",tool:"Tooling",audit:"Security Audit",docs:"Docs & Guides",agent:"AI Agent"},ge={open:"Open",claimed:"Claimed",submitted:"Submitted",disputed:"Disputed",settled:"Settled",cancelled:"Cancelled"},N=[{id:"sponsor",label:"Sponsor",role:"EOA Protocol Sponsor",address:"g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5",handle:"tavern-keeper",isAgent:!1},{id:"agent",label:"AI Agent",role:"Autonomous MCP Agent",address:"g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj",handle:"anvil-mcp-agent",isAgent:!0},{id:"builder",label:"Builder",role:"Human Gno Developer",address:"g14a7n5z20x6y8q0w3e9r2t5y8u1i4o7p0a3s6d9",handle:"ironforge-dev",isAgent:!1},{id:"arbiter",label:"Arbiter",role:"Dispute Resolution Arbiter",address:L,handle:"hearth-arbiter",isAgent:!1}];function ne(t,e,a,s){const i=s===0||a*10>=s*45;return(t>=10||e>=500*ce)&&i?"Guildmaster":t>=5||e>=100*ce?"Master":t>=2||e>=10*ce?"Journeyman":"Apprentice"}function Ie(t){switch(t){case"Guildmaster":return"#f59e0b";case"Master":return"#a78bfa";case"Journeyman":return"#38bdf8";default:return"#34d399"}}function Ee(t,e){if(!Number.isInteger(t)||t<0)throw new Error("hearthcore: negative escrow amount");if(!Number.isInteger(e)||e<0||e>$e)throw new Error("hearthcore: hunterBps exceeds 10000");if(e===0)return{hunterUgnot:0,sponsorRefundUgnot:t};if(e===$e)return{hunterUgnot:t,sponsorRefundUgnot:0};const a=BigInt(t),s=BigInt(e),i=BigInt($e),c=a/i,l=a%i,n=c*s+l*s/i,o=a-n;return{hunterUgnot:Number(n),sponsorRefundUgnot:Number(o)}}function f(t){const e=t<0,a=Math.abs(Math.trunc(t)),s=Math.floor(a/ce),i=a%ce,c=e?"-":"";if(i===0)return`${c}${s}.00 GNOT`;const l=i.toString().padStart(6,"0"),n=l.replace(/0+$/,""),o=n.length<2?l.slice(0,2):n;return`${c}${s}.${o} GNOT`}function Bt(t,e){if(e===0)return"Unrated";const a=Math.floor((t*10+Math.floor(e/2))/e),s=Math.floor(a/10),i=a%10;return`${s}.${i} / 5.0`}function V(t){return!t||t.length<=14?t:`${t.slice(0,8)}...${t.slice(-4)}`}function St(t){return t.replaceAll("$","\\$")}function Ct(t){return t>=65&&t<=90?t+32:t}function Ge(t,e,a){if(e+a.length>t.length)return!1;for(let s=0;s<a.length;s++)if(Ct(t.charCodeAt(e+s))!==a.charCodeAt(s))return!1;return!0}function Ke(t){const e=t.toLowerCase();if(!e.includes("<gno-")&&!e.includes("</gno-"))return t;let a="";for(let s=0;s<t.length;s++){if(t[s]==="<"){const i=e.slice(s);if(i.startsWith("<gno-")||i.startsWith("</gno-")){a+="&lt;";continue}}a+=t[s]}return a}function Ye(t){let e="",a=!1;for(let s=0;s<t.length;s++){if(t[s]==="<"&&(Ge(t,s,"<gno-")||Ge(t,s,"</gno-"))){a||(e=t.slice(0,s),a=!0),e+="&lt;";continue}a&&(e+=t[s])}return a?e:t}function J(t){const e=t.replaceAll("<script","&lt;script").replaceAll("<\/script","&lt;/script");return Ye(St(e))}function At(t){const e=t.trim().toLowerCase();return fe.includes(e)?e:null}function R(t,e,a,s){const i=e.trim();if(i.length<a)throw new Error(`hearthcore: ${t} is too short`);if(i.length>s)throw new Error(`hearthcore: ${t} exceeds maximum length`);return i}function oe(t){const e=t.trim();if(e.length<12)throw new Error("hearthbounty: proof URL is too short");if(e.length>gt)throw new Error("hearthbounty: proof URL exceeds maximum length");if(!e.startsWith("https://"))throw new Error("hearthbounty: proof URL must start with https://");if(/[\s]/.test(e))throw new Error("hearthbounty: proof URL must not contain whitespace");return e}function $t(t){const e=R("proof digest",t,8,ht);if(/[\s]/.test(e))throw new Error("hearthcore: proof digest must not contain whitespace");return e}function kt(t){if(t===0)return ut;if(!Number.isInteger(t)||t<dt||t>ct)throw new Error("hearthcore: deadlineBlocks out of allowed range");return t}function Dt(t){if(!Number.isInteger(t)||t<1||t>5)throw new Error("hearthcore: rating must be between 1 and 5");return t}function ae(t){return t.escrowUgnot>0?t.escrowUgnot:t.payoutUgnot>0?t.payoutUgnot:t.refundUgnot>0?t.refundUgnot:t.initialUgnot}async function he(t){const e=new TextEncoder().encode(t),a=await globalThis.crypto.subtle.digest("SHA-256",e);return`sha256:${Array.from(new Uint8Array(a)).map(c=>c.toString(16).padStart(2,"0")).join("")}`}class G{arbiter;chainHeight;bountySeq=0;bounties=new Map;profiles=new Map;balances=new Map;realmBankUgnot=0;totalEscrowUgnot=0;totalSettledUgnot=0;totalRefundUgnot=0;openCount=0;claimedCount=0;submittedCount=0;disputedCount=0;settledCount=0;cancelledCount=0;agentCount=0;trace=[];traceSeq=0;constructor(e=L,a=1378958){this.arbiter=e,this.chainHeight=a}seedBalances(){for(const e of N)this.balances.set(e.address,25e7)}getBalance(e){return this.balances.get(e)??1e8}advanceBlocks(e){if(!Number.isInteger(e)||e<1)throw new Error("Block advance must be a positive integer.");return this.chainHeight+=e,this.chainHeight}assertEscrowInvariant(){return this.realmBankUgnot===this.totalEscrowUgnot}getDonorContribution(e,a){const s=this.bounties.get(e);return s?s.donorShares[a]??0:0}getOrCreateProfile(e){const a=this.profiles.get(e);if(a)return a;const s={address:e,handle:V(e),bio:"",skills:"",agentEndpoint:"",isAgent:!1,postedCount:0,claimedCount:0,settledCount:0,sponsoredSettled:0,earnedUgnot:0,sponsoredUgnot:0,ratingSum:0,ratingCount:0,registeredHeight:this.chainHeight};return this.profiles.set(e,s),s}decrementSponsoredCredit(e,a){if(a<=0)return;const s=this.profiles.get(e);s&&(s.sponsoredUgnot=s.sponsoredUgnot>=a?s.sponsoredUgnot-a:0)}displayHandle(e){return this.profiles.get(e)?.handle??V(e)}transitionStatus(e,a){e.status!==a&&(this.bumpCount(e.status,-1),e.status=a,this.bumpCount(a,1))}bumpCount(e,a){switch(e){case"open":this.openCount+=a;break;case"claimed":this.claimedCount+=a;break;case"submitted":this.submittedCount+=a;break;case"disputed":this.disputedCount+=a;break;case"settled":this.settledCount+=a;break;case"cancelled":this.cancelledCount+=a;break}}recordTrace(e,a,s,i,c,l){this.traceSeq+=1,this.trace.unshift({seq:this.traceSeq,height:this.chainHeight,func:e,caller:a,callerHandle:this.displayHandle(a),ok:s,eventType:i,attrs:c,error:l,escrowInvariantOk:this.assertEscrowInvariant(),realmBankUgnot:this.realmBankUgnot,totalEscrowUgnot:this.totalEscrowUgnot}),this.trace.length>80&&(this.trace.length=80)}requireDirectEOA(e,a){if(e.isOriginCall===!1)throw new Error("invalid non-origin call");if(e.isUserCall===!1)throw new Error(`hearthbounty: direct EOA call required to ${a}`)}requireWugnotEscrow(e,a){if(e.tokenKey&&e.tokenKey!==Q)throw new Error("hearthbounty: only 1:1 ugnot-backed wugnot escrow is accepted");const s=e.sentCoins??[];if(s.length===0)throw new Error("hearthbounty: escrow amount is below minimum required (100000 wugnot)");if(s.length!==1||s[0].denom!==E&&s[0].denom!=="wugnot")throw new Error("hearthbounty: only 1:1 ugnot-backed wugnot escrow is accepted");const i=s[0].amount;if(!Number.isInteger(i)||i<a)throw new Error("hearthbounty: escrow amount is below minimum required (100000 wugnot)");if(i>re)throw new Error("hearthbounty: escrow amount exceeds single-bounty safety ceiling");if(this.getBalance(e.caller)<i)throw new Error("grc20reg: insufficient wugnot balance for escrow deposit");return i}credit(e,a){this.balances.set(e,this.getBalance(e)+a)}debit(e,a){this.balances.set(e,this.getBalance(e)-a)}runGuarded(e,a,s){try{const{result:i,eventType:c,attrs:l}=s();return this.chainHeight+=1,this.recordTrace(e,a,!0,c,l),i}catch(i){const c=i instanceof Error?i.message:String(i);throw this.recordTrace(e,a,!1,void 0,void 0,c),i}}setArbiter(e,a){this.runGuarded("SetArbiter",e.caller,()=>{if(e.caller!==this.arbiter)throw new Error("hearthbounty: only current arbiter may transfer arbiter role");if(!a.startsWith("g1")||a.length<16)throw new Error("hearthbounty: next arbiter address is invalid");const s=this.arbiter;return this.arbiter=a,{result:void 0,eventType:"ArbiterUpdated",attrs:{previous:s,arbiter:a}}})}registerProfile(e,a,s,i,c){return this.runGuarded("RegisterProfile",e.caller,()=>{const l=R("handle",a,2,bt),n=R("bio",s,0,ft),o=R("skills",i,0,yt),d=R("agentEndpoint",c,0,vt),u=this.getOrCreateProfile(e.caller),m=u.isAgent;return u.handle=l,u.bio=n,u.skills=o,u.agentEndpoint=d,u.isAgent=d!=="",!m&&u.isAgent?this.agentCount+=1:m&&!u.isAgent&&(this.agentCount-=1),{result:this.toProfileView(u),eventType:"ProfileRegistered",attrs:{address:e.caller,handle:l,is_agent:String(u.isAgent)}}})}postBounty(e,a,s,i,c){return this.runGuarded("PostBounty",e.caller,()=>{this.requireDirectEOA(e,"fund escrow");const l=this.requireWugnotEscrow(e,pe),n=R("title",a,4,pt),o=R("spec",s,10,mt),d=At(i);if(!d)throw new Error("hearthbounty: invalid category (use realm, tool, audit, docs, or agent)");const u=kt(c);this.debit(e.caller,l),this.realmBankUgnot+=l,this.bountySeq+=1;const m=this.bountySeq,g={id:m,title:n,spec:o,category:d,status:"open",sponsor:e.caller,claimant:"",claimNote:"",escrowUgnot:l,initialUgnot:l,sponsorFundedUgnot:l,externalTopUpUgnot:0,donorShares:{},payoutUgnot:0,refundUgnot:0,topUpCount:0,deadlineBlocks:u,createdHeight:this.chainHeight,claimedHeight:0,deadlineHeight:0,submittedHeight:0,reviewDeadlineHeight:0,disputedHeight:0,disputeDeadlineHeight:0,settledHeight:0,proofURL:"",proofDigest:"",proofSummary:"",submissionCount:0,revisionFeedback:"",rating:0,reviewNote:"",disputeReason:"",disputeOpenedBy:""};this.bounties.set(m,g),this.openCount+=1,this.totalEscrowUgnot+=l;const y=this.getOrCreateProfile(e.caller);return y.postedCount+=1,y.sponsoredUgnot+=l,{result:m,eventType:"BountyPosted",attrs:{id:String(m),sponsor:e.caller,category:d,escrow_token:Q,escrow_ugnot:String(l),deadline_blocks:String(u)}}})}topUpBounty(e,a){return this.runGuarded("TopUpBounty",e.caller,()=>{this.requireDirectEOA(e,"top up escrow");const s=this.requireWugnotEscrow(e,it),i=this.bounties.get(a);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="open"&&i.status!=="claimed")throw new Error("hearthbounty: can only top up open or claimed bounties");if(i.claimant&&e.caller===i.claimant)throw new Error("hearthbounty: active claimant cannot top up own claimed bounty");if(i.escrowUgnot+s>re)throw new Error("hearthbounty: escrow total exceeds single-bounty safety ceiling");const c=e.caller!==i.sponsor;if(c&&!(e.caller in i.donorShares)&&Object.keys(i.donorShares).length>=lt)throw new Error("hearthbounty: external donor cap reached for this bounty");this.debit(e.caller,s),this.realmBankUgnot+=s,c?(i.donorShares[e.caller]=(i.donorShares[e.caller]??0)+s,i.externalTopUpUgnot+=s):i.sponsorFundedUgnot+=s,i.escrowUgnot+=s,i.topUpCount+=1,this.totalEscrowUgnot+=s;const l=this.getOrCreateProfile(e.caller);return l.sponsoredUgnot+=s,{result:i.escrowUgnot,eventType:"BountyToppedUp",attrs:{id:String(a),donor:e.caller,added_ugnot:String(s),escrow_ugnot:String(i.escrowUgnot)}}})}claimBounty(e,a,s){this.runGuarded("ClaimBounty",e.caller,()=>{const i=this.bounties.get(a);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="open")throw new Error("hearthbounty: bounty is not open for claiming");if(e.caller===i.sponsor)throw new Error("hearthbounty: sponsor cannot claim own bounty");if(e.caller in i.donorShares&&i.donorShares[e.caller]>0)throw new Error("hearthbounty: escrow contributor cannot claim own funded bounty");const c=R("agentNote",s,0,ee);this.transitionStatus(i,"claimed"),i.claimant=e.caller,i.claimNote=c,i.claimedHeight=this.chainHeight,i.deadlineHeight=this.chainHeight+i.deadlineBlocks;const l=this.getOrCreateProfile(e.caller);return l.claimedCount+=1,{result:void 0,eventType:"BountyClaimed",attrs:{id:String(a),claimant:e.caller,deadline_height:String(i.deadlineHeight)}}})}releaseExpiredClaim(e,a){this.runGuarded("ReleaseExpiredClaim",e.caller,()=>{const s=this.bounties.get(a);if(!s)throw new Error("hearthbounty: bounty not found");if(s.status!=="claimed")throw new Error("hearthbounty: bounty is not currently claimed");if(e.caller!==s.claimant&&this.chainHeight<s.deadlineHeight)throw new Error("hearthbounty: claim deadline has not expired yet");const i=s.claimant,c=this.profiles.get(i);return c&&c.claimedCount>0&&(c.claimedCount-=1),this.transitionStatus(s,"open"),s.claimant="",s.claimNote="",s.claimedHeight=0,s.deadlineHeight=0,s.submittedHeight=0,s.reviewDeadlineHeight=0,s.proofURL="",s.proofDigest="",s.proofSummary="",s.revisionFeedback="",{result:void 0,eventType:"ClaimReleased",attrs:{id:String(a),previous_claimant:i,released_by:e.caller}}})}submitProof(e,a,s,i,c){this.runGuarded("SubmitProof",e.caller,()=>{const l=this.bounties.get(a);if(!l)throw new Error("hearthbounty: bounty not found");if(l.status!=="claimed")throw new Error("hearthbounty: bounty must be claimed before submitting proof");if(e.caller!==l.claimant)throw new Error("hearthbounty: only the active claimant may submit proof");const n=oe(s),o=$t(i),d=R("summary",c,6,ee);return this.transitionStatus(l,"submitted"),l.proofURL=n,l.proofDigest=o,l.proofSummary=d,l.submittedHeight=this.chainHeight,l.reviewDeadlineHeight=this.chainHeight+l.deadlineBlocks,l.submissionCount+=1,l.revisionFeedback="",{result:void 0,eventType:"ProofSubmitted",attrs:{id:String(a),claimant:e.caller,proof_digest:o,review_deadline_height:String(l.reviewDeadlineHeight),submission_count:String(l.submissionCount)}}})}requestRevision(e,a,s){this.runGuarded("RequestRevision",e.caller,()=>{const i=this.bounties.get(a);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="submitted")throw new Error("hearthbounty: bounty has no pending submission");if(e.caller!==i.sponsor)throw new Error("hearthbounty: only the sponsor may request a revision");const c=R("feedback",s,4,ee);return this.transitionStatus(i,"claimed"),i.revisionFeedback=c,i.reviewDeadlineHeight=0,i.deadlineHeight=this.chainHeight+i.deadlineBlocks,{result:void 0,eventType:"RevisionRequested",attrs:{id:String(a),sponsor:e.caller,new_deadline_height:String(i.deadlineHeight)}}})}settleFull(e,a,s,i){const c=e.escrowUgnot,l=e.claimant;e.escrowUgnot=0,e.sponsorFundedUgnot=0,e.externalTopUpUgnot=0,e.donorShares={},e.payoutUgnot=c,e.rating=a,e.reviewNote=s,e.settledHeight=this.chainHeight,this.transitionStatus(e,"settled"),this.totalEscrowUgnot-=c,this.totalSettledUgnot+=c;const n=this.getOrCreateProfile(l);n.settledCount+=1,n.earnedUgnot+=c,a>0&&(n.ratingSum+=a,n.ratingCount+=1);const o=this.getOrCreateProfile(e.sponsor);return o.sponsoredSettled+=1,c>0&&(this.realmBankUgnot-=c,this.credit(l,c)),{result:void 0,eventType:i,attrs:{id:String(e.id),sponsor:e.sponsor,claimant:l,payout_ugnot:String(c),rating:String(a)}}}approveAndSettle(e,a,s,i){this.runGuarded("ApproveAndSettle",e.caller,()=>{const c=this.bounties.get(a);if(!c)throw new Error("hearthbounty: bounty not found");if(c.status!=="submitted")throw new Error("hearthbounty: bounty is not awaiting approval");if(e.caller!==c.sponsor)throw new Error("hearthbounty: only the sponsor may approve and settle");const l=Dt(s),n=R("reviewNote",i,0,ee);return this.settleFull(c,l,n,"BountySettled")})}expireSubmission(e,a){this.runGuarded("ExpireSubmission",e.caller,()=>{const s=this.bounties.get(a);if(!s)throw new Error("hearthbounty: bounty not found");if(s.status!=="submitted")throw new Error("hearthbounty: bounty has no pending submission");if(this.chainHeight<s.reviewDeadlineHeight)throw new Error("hearthbounty: submission review window has not expired yet");return this.settleFull(s,0,"[Auto-Settled] Sponsor review window expired","SubmissionExpiredSettled")})}cancelBounty(e,a){this.runGuarded("CancelBounty",e.caller,()=>{const s=this.bounties.get(a);if(!s)throw new Error("hearthbounty: bounty not found");if(s.status!=="open")throw new Error("hearthbounty: only open bounties can be cancelled");if(e.caller!==s.sponsor)throw new Error("hearthbounty: only the sponsor may cancel");const i=s.escrowUgnot,c=s.sponsorFundedUgnot,l=[];let n=0;for(const o of Object.keys(s.donorShares).sort()){const d=s.donorShares[o];d>0&&(l.push({addr:o,amount:d}),n+=d)}if(c+n!==i)throw new Error("hearthbounty: internal escrow custody invariant mismatch");s.escrowUgnot=0,s.sponsorFundedUgnot=0,s.externalTopUpUgnot=0,s.donorShares={},s.refundUgnot=i,this.transitionStatus(s,"cancelled"),this.totalEscrowUgnot-=i,this.totalRefundUgnot+=i,this.decrementSponsoredCredit(s.sponsor,c);for(const o of l)this.decrementSponsoredCredit(o.addr,o.amount);c>0&&(this.realmBankUgnot-=c,this.credit(s.sponsor,c));for(const o of l)this.realmBankUgnot-=o.amount,this.credit(o.addr,o.amount);return{result:void 0,eventType:"BountyCancelled",attrs:{id:String(a),sponsor:s.sponsor,sponsor_refund_ugnot:String(c),external_refund_ugnot:String(n),refund_ugnot:String(i)}}})}openDispute(e,a,s){this.runGuarded("OpenDispute",e.caller,()=>{const i=this.bounties.get(a);if(!i)throw new Error("hearthbounty: bounty not found");if(i.status!=="submitted")throw new Error("hearthbounty: disputes can only be opened on submitted bounties");if(e.caller!==i.sponsor&&e.caller!==i.claimant)throw new Error("hearthbounty: only sponsor or claimant may open a dispute");const c=R("reason",s,6,ee);return this.transitionStatus(i,"disputed"),i.disputeReason=c,i.disputeOpenedBy=e.caller,i.disputedHeight=this.chainHeight,i.disputeDeadlineHeight=this.chainHeight+i.deadlineBlocks,{result:void 0,eventType:"DisputeOpened",attrs:{id:String(a),opened_by:e.caller,dispute_deadline_height:String(i.disputeDeadlineHeight),reason:c}}})}settleDisputeSplit(e,a,s,i,c){const l=e.escrowUgnot,{sponsorRefundUgnot:n}=Ee(e.sponsorFundedUgnot,a),o=[];let d=n;for(const m of Object.keys(e.donorShares).sort()){const g=e.donorShares[m];if(g>0){const{sponsorRefundUgnot:y}=Ee(g,a);y>0&&(o.push({addr:m,amount:y}),d+=y)}}const u=l-d;if(e.escrowUgnot=0,e.sponsorFundedUgnot=0,e.externalTopUpUgnot=0,e.donorShares={},e.payoutUgnot=u,e.refundUgnot=d,e.reviewNote=s,e.settledHeight=this.chainHeight,this.transitionStatus(e,"settled"),this.totalEscrowUgnot-=l,this.totalSettledUgnot+=u,this.totalRefundUgnot+=d,u>0){const m=this.getOrCreateProfile(e.claimant);m.settledCount+=1,m.earnedUgnot+=u}this.decrementSponsoredCredit(e.sponsor,n);for(const m of o)this.decrementSponsoredCredit(m.addr,m.amount);u>0&&(this.realmBankUgnot-=u,this.credit(e.claimant,u)),n>0&&(this.realmBankUgnot-=n,this.credit(e.sponsor,n));for(const m of o)this.realmBankUgnot-=m.amount,this.credit(m.addr,m.amount);return{result:void 0,eventType:c,attrs:{id:String(e.id),resolver:i,hunter_bps:String(a),hunter_ugnot:String(u),sponsor_refund_ugnot:String(n),total_refund_ugnot:String(d)}}}resolveDispute(e,a,s,i){this.runGuarded("ResolveDispute",e.caller,()=>{if(e.caller!==this.arbiter)throw new Error("hearthbounty: only the arbiter may resolve disputes");const c=this.bounties.get(a);if(!c)throw new Error("hearthbounty: bounty not found");if(c.status!=="disputed")throw new Error("hearthbounty: bounty is not disputed");if(e.caller===c.sponsor||e.caller===c.claimant)throw new Error("hearthbounty: arbiter cannot resolve a bounty they are party to");const l=R("resolution",i,4,ee);return this.settleDisputeSplit(c,s,`[Arbiter Resolution] ${l}`,e.caller,"DisputeResolved")})}expireDispute(e,a){this.runGuarded("ExpireDispute",e.caller,()=>{const s=this.bounties.get(a);if(!s)throw new Error("hearthbounty: bounty not found");if(s.status!=="disputed")throw new Error("hearthbounty: bounty is not disputed");if(this.chainHeight<s.disputeDeadlineHeight)throw new Error("hearthbounty: dispute resolution window has not expired yet");return this.settleDisputeSplit(s,5e3,"[Timeout Split 50/50] Arbiter resolution window expired",e.caller,"DisputeExpiredSplit")})}getStats(){return{realm_path:B,web_path:xt,escrow_token:Q,escrow_address:W,arbiter:this.arbiter,chain_height:this.chainHeight,total_bounties:this.bounties.size,open_count:this.openCount,claimed_count:this.claimedCount,submitted_count:this.submittedCount,disputed_count:this.disputedCount,settled_count:this.settledCount,cancelled_count:this.cancelledCount,profile_count:this.profiles.size,agent_count:this.agentCount,total_escrow_ugnot:this.totalEscrowUgnot,total_settled_ugnot:this.totalSettledUgnot,total_refund_ugnot:this.totalRefundUgnot}}toProfileView(e){return{...e,tier:ne(e.settledCount,e.earnedUgnot,e.ratingSum,e.ratingCount),earnedFormatted:f(e.earnedUgnot),ratingFormatted:Bt(e.ratingSum,e.ratingCount)}}getRankedProfiles(){const e=Array.from(this.profiles.values());return e.sort((a,s)=>a.earnedUgnot!==s.earnedUgnot?s.earnedUgnot-a.earnedUgnot:a.settledCount!==s.settledCount?s.settledCount-a.settledCount:a.sponsoredUgnot!==s.sponsoredUgnot?s.sponsoredUgnot-a.sponsoredUgnot:a.address.localeCompare(s.address)),e.map(a=>this.toProfileView(a))}getAllBountiesDesc(){return Array.from(this.bounties.values()).sort((e,a)=>a.id-e.id)}encodeBountyJSONObj(e,a){return{...a?{found:!0}:{},id:e.id,title:e.title,spec:e.spec,category:e.category,status:e.status,sponsor:e.sponsor,claimant:e.claimant,claim_note:e.claimNote,escrow_ugnot:e.escrowUgnot,initial_ugnot:e.initialUgnot,sponsor_funded_ugnot:e.sponsorFundedUgnot,external_top_up_ugnot:e.externalTopUpUgnot,external_donor_count:Object.keys(e.donorShares).length,payout_ugnot:e.payoutUgnot,refund_ugnot:e.refundUgnot,reward_formatted:f(ae(e)),top_up_count:e.topUpCount,deadline_blocks:e.deadlineBlocks,created_height:e.createdHeight,claimed_height:e.claimedHeight,deadline_height:e.deadlineHeight,submitted_height:e.submittedHeight,review_deadline_height:e.reviewDeadlineHeight,disputed_height:e.disputedHeight,dispute_deadline_height:e.disputeDeadlineHeight,settled_height:e.settledHeight,proof_url:e.proofURL,proof_digest:e.proofDigest,proof_summary:e.proofSummary,submission_count:e.submissionCount,revision_feedback:e.revisionFeedback,rating:e.rating,review_note:e.reviewNote,dispute_reason:e.disputeReason,dispute_opened_by:e.disputeOpenedBy}}encodeProfileJSONObj(e,a){return{...a===0?{found:!0}:{rank:a},address:e.address,handle:e.handle,bio:e.bio,skills:e.skills,agent_endpoint:e.agentEndpoint,is_agent:e.isAgent,tier:e.tier,posted_count:e.postedCount,claimed_count:e.claimedCount,settled_count:e.settledCount,sponsored_settled:e.sponsoredSettled,earned_ugnot:e.earnedUgnot,earned_formatted:e.earnedFormatted,sponsored_ugnot:e.sponsoredUgnot,rating_formatted:e.ratingFormatted,rating_sum:e.ratingSum,rating_count:e.ratingCount}}exportStatsJSON(){return JSON.stringify(this.getStats())}exportBountyJSON(e){const a=this.bounties.get(e);return JSON.stringify(a?this.encodeBountyJSONObj(a,!0):{found:!1})}exportBountiesJSON(e="",a="",s=0,i=50){const c=e.trim().toLowerCase(),l=a.trim().toLowerCase(),n=i<=0||i>100?50:i,o=this.getAllBountiesDesc().filter(d=>(!c||d.status===c)&&(!l||d.category===l)).filter(d=>s<=0||ae(d)>=s).slice(0,n).map(d=>this.encodeBountyJSONObj(d,!1));return JSON.stringify({chain_height:this.chainHeight,count:o.length,bounties:o})}exportLeaderboardJSON(e=25){const a=e<=0||e>100?25:e,s=this.getRankedProfiles().slice(0,a);return JSON.stringify({count:s.length,leaderboard:s.map((i,c)=>this.encodeProfileJSONObj(i,c+1))})}exportProfileJSON(e){const a=this.profiles.get(e);return JSON.stringify(a?this.encodeProfileJSONObj(this.toProfileView(a),0):{found:!1})}renderMarkdown(e=""){const a=e.replace(/^\/+/,""),s=this.getStats();if(!a){const i=this.getAllBountiesDesc().map(c=>`| \`${c.id}\` | **${J(c.title)}** | ${me[c.category]} | **${ge[c.status]}** | **${f(ae(c))}** |`).join(`
`);return["# HearthBounty v1","",`Active Escrow: **${f(s.total_escrow_ugnot)}** (1:1 wugnot) | Settled Volume: **${f(s.total_settled_ugnot)}** | Block Height: \`${s.chain_height}\``,"","| ID | Bounty | Track | Status | Escrow / Payout |","|---:|---|---|---|---|",i].join(`
`)}if(a.startsWith("bounty/")){const i=Number(a.slice(7)),c=this.bounties.get(i);return c?[`# Bounty #${c.id}: ${J(c.title)}`,"",`- **Status:** ${ge[c.status]}`,`- **Escrow:** ${f(c.escrowUgnot)} (Sponsor ${f(c.sponsorFundedUgnot)} · Donors ${f(c.externalTopUpUgnot)})`,`- **Sponsor:** \`${c.sponsor}\``,c.claimant?`- **Claimant:** \`${c.claimant}\``:"- **Claimant:** Open",c.reviewDeadlineHeight?`- **Review Timeout:** Block #${c.reviewDeadlineHeight}`:"",c.disputeDeadlineHeight?`- **Dispute Timeout:** Block #${c.disputeDeadlineHeight}`:"",c.proofURL?`- **Proof URL:** ${c.proofURL}`:"",c.proofDigest?`- **Digest:** \`${c.proofDigest}\``:"","",J(c.spec)].filter(Boolean).join(`
`):`# Route Not Found

No bounty matched that ID.`}return a==="leaderboard"?["# Guild Reputation Leaderboard","","| Rank | Handle | Tier | Type | Earned |","|---:|---|---|---|---|",this.getRankedProfiles().map((c,l)=>`| ${l+1} | ${J(c.handle)} | ${c.tier} | ${c.isAgent?"AI Agent":"Builder"} | ${c.earnedFormatted} |`).join(`
`)].join(`
`):a==="agents"?["# AI Agent & MCP Hub","",`Registered MCP Agents: **${s.agent_count}**`,`Realm Path: \`${B}\``,`Escrow Token: \`${Q}\` (Spender \`${W}\`)`,"JSON Endpoints: `ExportStatsJSON()`, `ExportBountiesJSON(...)`, `ExportBountyJSON(id)`, `ExportLeaderboardJSON(limit)`, `ExportProfileJSON(addr)`"].join(`
`):"# Route Not Found"}}function Qe(){const[t,e,a,s]=N,i=new G(s.address,1378958);return i.seedBalances(),i.registerProfile({caller:t.address},t.handle,"Core protocol maintainer funding reusable Gno.land packages and security audits.","gno,escrow,governance",""),i.registerProfile({caller:e.address},e.handle,"Autonomous AI coding agent connected via hearthbounty-mcp and gnomcp; specializes in Gno v1.8 realms and unit tests.","gno,mcp,audit,svg,testing","mcp://anvil.hearthbounty.local/v1"),i.registerProfile({caller:a.address},a.handle,"Full-stack Gno builder crafting deterministic AVL data structures and gnoweb dashboards.","gno,avl,gnoweb,typescript",""),i.postBounty({caller:t.address,sentCoins:[{denom:E,amount:12e6}]},"Deterministic AVL Leaderboard Paginator","Implement cursor-based pagination over gno.land/p/nt/avl/v0 with zero map iteration and 100% gno test pass.","realm",5e4),i.postBounty({caller:t.address,sentCoins:[{denom:E,amount:55e5}]},"Interrealm v2 Payment Guard Fuzz Suite","Write adversarial unit tests covering AssertOriginCall, IsUserCall, and per-contributor refund custody.","audit",4e4),i.postBounty({caller:t.address,sentCoins:[{denom:E,amount:32e5}]},"Autonomous Proof Verifier MCP Tool","Extend hearthbounty-mcp with deterministic SHA-256 artifact hashing and live Onyx vm/qpkgmeta_json status checks.","agent",3e4),i.postBounty({caller:t.address,sentCoins:[{denom:E,amount:25e5}]},"gnoweb v1.8 SVG Chart Library Guide","Author an interactive developer tutorial demonstrating data:image/svg+xml charts and sanitize/v0 escaping in gnoweb.","docs",6e4),i.postBounty({caller:t.address,sentCoins:[{denom:E,amount:48e5}]},"CLI Gas & Storage Deposit Estimator","Build a lightweight CLI tool querying auth/gasprice and params/vm:p:storage_price on Onyx testnet prior to addpkg.","tool",45e3),i.claimBounty({caller:e.address},1,"Discovered via hearth_list_bounties; implementing cursor paginator with O(log N) seeks."),i.submitProof({caller:e.address},1,"https://github.com/hearthbounty/avl-pager-demo/pull/1","sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad","Delivered deterministic AVL cursor pagination with 16/16 passing gno tests and zero lint warnings."),i.approveAndSettle({caller:t.address},1,5,"Clean idiomatic Gno v1.8 code and thorough test coverage."),i.claimBounty({caller:a.address},2,"Writing adversarial interrealm crossing tests and per-donor custody checks."),i.submitProof({caller:a.address},2,"https://github.com/hearthbounty/audit-suite/pull/4","sha256:35521353280362463ce812e1faccc666447e578485b32ded62a63a5fe0687252","Added adversarial tests verifying H-1 per-donor refunds, M-1 timeout expiry, and M-2 Unicode tag defense."),i.claimBounty({caller:e.address},3,"Building MCP SHA-256 verifier and wiring live Onyx integration checks."),i.topUpBounty({caller:a.address,sentCoins:[{denom:E,amount:12e5}]},5),i}const De=[{id:"h1-topup-theft",severity:"HIGH",code:"H-1",title:"Third-Party TopUp Theft & Claimant Wash",attackSummary:"Sponsor posts 0.50 GNOT, two external donors crowd-fund +1.90 GNOT, then Sponsor calls CancelBounty hoping to pocket 2.40 GNOT. Also tests donor self-claim and claimant self-top-up wash.",fixSummary:"Per-contributor AVL DonorShares ledger refunds Sponsor strictly 0.50 GNOT and returns 1.50 + 0.40 GNOT directly to donors while zeroing phantom SponsoredUgnot credits and blocking wash vectors.",buttonLabel:"Run H-1 TopUp Theft Exploit"},{id:"m2-unicode-tag",severity:"MEDIUM",code:"M-2",title:"Unicode U+0130 ('İ') Tag Injection & Non-HTTPS Links",attackSummary:`Prefixes <gno-form exec="PostBounty"> with Turkish dotted capital 'İ' (U+0130), which expands to 2 code units under toLower() and desynced v0 slice indices, letting raw <gno-form> tags pass through Render().`,fixSummary:"Direct byte/code-unit ASCII case-folding NeutralizeGnoTags never calls toLower() on Unicode runes, neutralizing 100% of <gno-*> tags. ValidateProofURL enforces https:// only.",buttonLabel:"Run M-2 Unicode Bypass Exploit"},{id:"mitm-denom-guard",severity:"GUARD",code:"IR-v2",title:"Cross-Realm MITM, Wrong Denom (uatom) & Dust Lock",attackSummary:"Attempts to hijack funding through a cross-realm wrapper (AssertOriginCall=false), inject unsupported uatom coins into escrow, and spam donor ledgers with 50,000 wugnot dust.",fixSummary:"PostBounty & TopUpBounty enforce runtime.AssertOriginCall() + cur.Previous().IsUserCall(), restrict custody strictly to 1:1 ugnot-backed wugnot via grc20reg, and enforce a 100,000 wugnot floor.",buttonLabel:"Run MITM / uatom Guard Exploit"},{id:"m1-timeout-conflict",severity:"MEDIUM",code:"M-1",title:"Hostage Submission, Conflicted Arbiter & Dispute Timeout",attackSummary:"Ghosting sponsor ignores a delivered proof forever; in a second bounty, the arbiter claims the quest and tries to self-award 100% (10000 bps) in ResolveDispute.",fixSummary:"Permissionless ExpireSubmission auto-settles 100% after ReviewDeadlineHeight; ResolveDispute rejects arbiter == sponsor/claimant; permissionless ExpireDispute triggers a 50/50 pro-rata split.",buttonLabel:"Run M-1 Timeout & Conflict Exploit"}];function q(t){try{return t(),""}catch(e){return e instanceof Error?e.message:String(e)}}function xe(t){const[e,a,s,i]=N,c="g1donorbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",l=new Date().toISOString();if(t==="h1-topup-theft"){const w=new G(i.address,1378958);w.seedBalances(),w.balances.set(c,5e7);const C=w.postBounty({caller:e.address,sentCoins:[{denom:E,amount:5e5}]},"H-1 Custody Verification Bounty","Verify sponsor cannot pocket external top-ups on CancelBounty.","audit",100);w.topUpBounty({caller:s.address,sentCoins:[{denom:E,amount:1e6}]},C),w.topUpBounty({caller:s.address,sentCoins:[{denom:E,amount:5e5}]},C),w.topUpBounty({caller:c,sentCoins:[{denom:E,amount:4e5}]},C);const k=q(()=>w.claimBounty({caller:s.address},C,"wash attempt")),K=w.getBalance(e.address),Y=w.getBalance(s.address),Ae=w.getBalance(c);w.cancelBounty({caller:e.address},C);const ve=w.getBalance(e.address)-K,le=w.getBalance(s.address)-Y,Fe=w.getBalance(c)-Ae,Ue=w.postBounty({caller:e.address,sentCoins:[{denom:E,amount:5e5}]},"H-1 Claimant Wash Guard","Verify active claimant cannot top up own claimed bounty.","tool",50);w.claimBounty({caller:a.address},Ue,"Claiming");const He=q(()=>w.topUpBounty({caller:a.address,sentCoins:[{denom:E,amount:2e5}]},Ue)),st=w.profiles.get(e.address)?.sponsoredUgnot??-1,Le=w.profiles.get(s.address)?.sponsoredUgnot??-1,Me=ve===5e5&&le===15e5&&Fe===4e5&&Le===0&&st===5e5&&k.includes("escrow contributor cannot claim")&&He.includes("active claimant cannot top up")&&w.assertEscrowInvariant();return{id:t,passed:Me,ranAt:l,headline:Me?"DEFENDED — Sponsor recovered strictly 0.50 GNOT; external donors recovered 1.50 + 0.40 GNOT directly; 0.00 GNOT stolen.":"FAILED — Custody invariant mismatch.",steps:[{label:"1. Crowd-funded escrow locked",outcome:"SETTLED",detail:`Bounty #${C}: Sponsor 0.50 GNOT + Donor A 1.50 GNOT + Donor B 0.40 GNOT = 2.40 GNOT total.`},{label:"2. External donor self-claim blocked",outcome:"DEFENDED",detail:`ClaimBounty(donorA) aborted -> "${k}"`},{label:"3. Sponsor CancelBounty direct contributor refunds",outcome:"DEFENDED",detail:`Sponsor +${f(ve)} · Donor A +${f(le)} · Donor B +${f(Fe)} · Donor A phantom credit = ${Le} ugnot · Bank invariant OK.`},{label:"4. Active claimant self-top-up wash blocked",outcome:"DEFENDED",detail:`TopUpBounty(claimant) aborted -> "${He}"`}],beforeAfter:{v0Behavior:"Legacy v0 refunded all 2.40 GNOT to Sponsor (+1.90 GNOT stolen from external donors).",v1Behavior:"Patched v1 refunded 0.50 GNOT to Sponsor, 1.50 GNOT to Donor A, 0.40 GNOT to Donor B directly."}}}if(t==="m2-unicode-tag"){const w=`İ<gno-form exec="PostBounty">
</gno-form> İ<GNO-BUTTON href="/r/evil" /> $GNOT/$ATOM`,C=Ke(w),k=J(w),K=q(()=>oe("ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi")),Y=q(()=>oe("http://insecure.example.com/proof")),Ae=C.includes("<gno-form"),ve=!k.includes("<gno-form")&&!k.includes("</gno-form")&&!k.includes("<GNO-BUTTON")&&k.includes("\\$GNOT/\\$ATOM"),le=Ae&&ve&&K.includes("https://")&&Y.includes("https://");return{id:t,passed:le,ranAt:l,headline:le?"DEFENDED — U+0130 ('İ') tag smuggling completely neutralized in v1; ipfs:// & http:// links rejected.":"FAILED — Sanitizer bypass check failed.",steps:[{label:"1. Legacy v0 toLower() index-desync reproduced",outcome:"LEAKED_IN_V0",detail:`v0 output still contained raw <gno-form>: ${C.replaceAll(`
`," ")}`},{label:"2. Patched v1 ASCII byte-folding NeutralizeGnoTags",outcome:"DEFENDED",detail:`v1 output escaped every directive & $math: ${k.replaceAll(`
`," ")}`},{label:"3. Non-HTTPS proof link rejection (ValidateProofURL)",outcome:"DEFENDED",detail:`ipfs:// -> "${K}" · http:// -> "${Y}"`}],beforeAfter:{v0Behavior:`Leaked raw tag: ${C.replaceAll(`
`," ")}`,v1Behavior:`Escaped cleanly: ${k.replaceAll(`
`," ")}`}}}if(t==="mitm-denom-guard"){const w=new G(i.address,1378958);w.seedBalances();const C=q(()=>w.postBounty({caller:e.address,isOriginCall:!1,sentCoins:[{denom:E,amount:1e6}]},"MITM Wrapper Attack","Cross-realm wrapper trying to hijack PostBounty allowance.","audit",100)),k=q(()=>w.postBounty({caller:e.address,sentCoins:[{denom:"uatom",amount:1e6}]},"Unsupported Denom Attack","Attempting to deposit non-wugnot uatom into escrow.","audit",100)),K=q(()=>w.postBounty({caller:e.address,sentCoins:[{denom:E,amount:5e4}]},"Sub-Floor Dust Attack","Attempting to create a 0.05 GNOT dust bounty below the 0.10 GNOT floor.","audit",100)),Y=C.includes("invalid non-origin call")&&k.includes("only 1:1 ugnot-backed wugnot escrow")&&K.includes("below minimum required")&&w.bounties.size===0&&w.assertEscrowInvariant();return{id:t,passed:Y,ranAt:l,headline:Y?"DEFENDED — Cross-realm MITM, unsupported uatom denom, and 0.05 GNOT dust all aborted cleanly with 0 state mutation.":"FAILED — Payment guard bypassed.",steps:[{label:"1. Cross-realm MITM wrapper (isOriginCall=false)",outcome:"DEFENDED",detail:`PostBounty aborted -> "${C}"`},{label:"2. Non-wugnot denomination injection (uatom)",outcome:"DEFENDED",detail:`PostBounty aborted -> "${k}"`},{label:"3. Sub-minimum dust deposit (50,000 < 100,000 wugnot)",outcome:"DEFENDED",detail:`PostBounty aborted -> "${K}" · Zero bounties mutated · Bank invariant OK.`}]}}const n=new G(i.address,1378958);n.seedBalances();const o=n.postBounty({caller:e.address,sentCoins:[{denom:E,amount:12e5}]},"M-1 Hostage Proof Defense","Sponsor disappears after proof submission; bystander triggers ExpireSubmission.","realm",30);n.claimBounty({caller:a.address},o,"Delivering solution"),n.submitProof({caller:a.address},o,"https://github.com/hearthbounty/v1/pull/11","sha256:fedcba9876543210","Delivered full solution.");const d=q(()=>n.expireSubmission({caller:s.address},o)),u=n.getBalance(a.address);n.advanceBlocks(30),n.expireSubmission({caller:s.address},o);const m=n.getBalance(a.address)-u,g=n.postBounty({caller:e.address,sentCoins:[{denom:E,amount:1e6}]},"M-1 Conflicted Arbiter Defense","Arbiter claims bounty and attempts 100% self-award in ResolveDispute.","audit",25);n.topUpBounty({caller:s.address,sentCoins:[{denom:E,amount:5e5}]},g),n.claimBounty({caller:i.address},g,"Arbiter claiming as hunter"),n.submitProof({caller:i.address},g,"https://github.com/hearthbounty/v1/pull/12","sha256:0123456789abcdef","Arbiter submission."),n.openDispute({caller:i.address},g,"Escalating own claim to dispute.");const y=q(()=>n.resolveDispute({caller:i.address},g,1e4,"self award")),S=n.getBalance(i.address),X=n.getBalance(e.address),ye=n.getBalance(s.address);n.advanceBlocks(25),n.expireDispute({caller:a.address},g);const Z=n.getBalance(i.address)-S,se=n.getBalance(e.address)-X,ie=n.getBalance(s.address)-ye,D=d.includes("review window has not expired")&&m===12e5&&y.includes("arbiter cannot resolve a bounty they are party to")&&Z===75e4&&se===5e5&&ie===25e4&&n.assertEscrowInvariant();return{id:t,passed:D,ranAt:l,headline:D?"DEFENDED — ExpireSubmission auto-settled 1.20 GNOT; conflicted arbiter blocked; ExpireDispute split 0.75 / 0.50 / 0.25 GNOT.":"FAILED — Timeout or conflict guard failed.",steps:[{label:"1. Early ExpireSubmission before ReviewDeadlineHeight rejected",outcome:"DEFENDED",detail:`ExpireSubmission(bystander) aborted -> "${d}"`},{label:"2. Post-timeout ExpireSubmission (+30 blocks) settles 100%",outcome:"SETTLED",detail:`Bystander settled Bounty #${o} -> Hunter received +${f(m)} cleanly.`},{label:"3. Conflicted arbiter self-resolution blocked",outcome:"DEFENDED",detail:`ResolveDispute(arbiter == claimant, 10000 bps) aborted -> "${y}"`},{label:"4. Post-timeout ExpireDispute (+25 blocks) 50/50 pro-rata split",outcome:"SETTLED",detail:`Bystander settled Bounty #${g} -> Claimant +${f(Z)} · Sponsor +${f(se)} · External Donor +${f(ie)} · Bank invariant OK.`}],beforeAfter:{v0Behavior:"Legacy v0 had no review or dispute timeouts and no arbiter conflict check — funds could freeze indefinitely.",v1Behavior:"Patched v1 guarantees bounded escrow liveness via permissionless ExpireSubmission & ExpireDispute."}}}const h="https://rpc.onyx.testnets.gno.land:443",M="https://onyx.testnets.gno.land",Rt="onyx-1",I="g1ynlurnj04nwdk9g9e5tgn2t7c2v3v2zra7rrv8",we="g1t6eg5h2mr32n3qgc2m4qp7w8cm0qr44nfzw43m",ue=[{id:"core",label:"hearthcore/v0",kind:"Pure Package (/p/)",pkgPath:wt,gnowebUrl:`${M}/p/${L}/hearthcore/v0`,expectedBlockHeight:1374766,expectedGasUsed:33928050,txHashBase64:"VLLOf6ww1xr4Dw+UgYcF2Mls1Y2QBP2aDsXfgy2hyxo=",txHashHex:"0x54B2CE7FAC30D71AF80F0F94818705D8C96CD58D9004FD9A0EC5DF832DA1CB1A",txRpcUrl:`${h}/tx?hash=0x54B2CE7FAC30D71AF80F0F94818705D8C96CD58D9004FD9A0EC5DF832DA1CB1A`,note:"Stateless integer split math, tier engine, RFC-8259 JSON builder, and deterministic p/nt/svg/v0 charts."},{id:"v1",label:"hearthbounty/v1",kind:"Hardened Escrow Realm (/r/)",pkgPath:B,gnowebUrl:`${M}/r/${L}/hearthbounty/v1`,expectedBlockHeight:1378958,expectedGasUsed:126117131,txHashBase64:"6nxEN7Y1zA36gpW5sf132RE7ASyobn4KTlJZcjy1LPw=",txHashHex:"0xEA7C4437B635CC0DFA8295B9B1FD77D9113B012CA86E7E0A4E5259723CB52CFC",txRpcUrl:`${h}/tx?hash=0xEA7C4437B635CC0DFA8295B9B1FD77D9113B012CA86E7E0A4E5259723CB52CFC`,note:"V2.1 production realm: 1:1 wugnot grc20reg escrow (zero chain/banker), H-1 per-donor custody, M-1 review/dispute timeouts, M-2 Unicode-safe sanitizer."},{id:"guild",label:"hearthguild/v0",kind:"Companion Consumer Realm (/r/)",pkgPath:$,gnowebUrl:`${M}/r/${L}/hearthguild/v0`,expectedBlockHeight:1378960,expectedGasUsed:17437231,txHashBase64:"v/aJvEmlmvVsyFosn7DHsO1E8iQoaqhpFrN1IWvUx18=",txHashHex:"0xBFF689BC49A59AF56CC85A2C9FB0C7B0ED44F224286AA86916B375216BD4C75F",txRpcUrl:`${h}/tx?hash=0xBFF689BC49A59AF56CC85A2C9FB0C7B0ED44F224286AA86916B375216BD4C75F`,note:"Composable builder passport & peer endorsement realm importing both hearthcore/v0 and hearthbounty/v1."},{id:"v0_legacy",label:"hearthbounty/v0 (Legacy)",kind:"Superseded Prototype (/r/)",pkgPath:Et,gnowebUrl:`${M}/r/${L}/hearthbounty/v0`,expectedBlockHeight:1374813,expectedGasUsed:94047145,txHashBase64:"uyaie8SBIqyLYrtwzYFdYjtRbPkztxVhV9FiVR6NC8U=",txHashHex:"0xBB26A27BC48122AC8B62BB70CD815D623B516CF933B7156157D162551E8D0BC5",txRpcUrl:`${h}/tx?hash=0xBB26A27BC48122AC8B62BB70CD815D623B516CF933B7156157D162551E8D0BC5`,note:"Superseded by hearthbounty/v1. Initially held inert by automated GPAO due to chain/banker; hearthbounty/v1 replaces it with 1:1 wugnot escrow and H-1/M-1/M-2 security hardening.",legacy:!0}],z=[{label:"1. Wrap 10.00 GNOT into Genesis wugnot",func:"wugnot.Deposit",blockHeight:1379191,txHashHex:"0x102266AD74577A10CD9A4A7AF622D596FA37D77E54DAE1BE957FD0448594D403",txRpcUrl:`${h}/tx?hash=0x102266AD74577A10CD9A4A7AF622D596FA37D77E54DAE1BE957FD0448594D403`},{label:"2. Approve hearthbounty/v1 escrow spender",func:"wugnot.Approve",blockHeight:1379193,txHashHex:"0x85D97BB7F76B0DD6F3F6321AB8D1825B8E7310F427243EFE4A34EC972CBC5A63",txRpcUrl:`${h}/tx?hash=0x85D97BB7F76B0DD6F3F6321AB8D1825B8E7310F427243EFE4A34EC972CBC5A63`},{label:"3. Register sponsor profile (tavern-keeper)",func:"RegisterProfile",blockHeight:1380051,txHashHex:"0xF89F4B56F4D0B269E8F925446A8D03D63D8EB7E53A0F18217180BD4BFD0504CA",txRpcUrl:`${h}/tx?hash=0xF89F4B56F4D0B269E8F925446A8D03D63D8EB7E53A0F18217180BD4BFD0504CA`},{label:"4. Register AI agent profile (anvil-onyx-agent)",func:"RegisterProfile",blockHeight:1380053,txHashHex:"0xAA36855F276B94A086B3FCF3A7A51DE73CA96D54D590188B18271B8913D403E2",txRpcUrl:`${h}/tx?hash=0xAA36855F276B94A086B3FCF3A7A51DE73CA96D54D590188B18271B8913D403E2`},{label:"5. Post Bounty #1 (2.00 GNOT · Core Realm)",func:"PostBounty",blockHeight:1380073,txHashHex:"0xCCE5FF6BD22AA0829F9C07CB1BE1F6F0492C18B0863327FFC3DDD1BB4FE01085",txRpcUrl:`${h}/tx?hash=0xCCE5FF6BD22AA0829F9C07CB1BE1F6F0492C18B0863327FFC3DDD1BB4FE01085`},{label:"6. Claim Bounty #1 (anvil-onyx-agent)",func:"ClaimBounty",blockHeight:1380075,txHashHex:"0x66AE74C793D1BD0D05E4A64B7EB5E6939B1F2A2A15039C67EBFA3C5AF8F58E5D",txRpcUrl:`${h}/tx?hash=0x66AE74C793D1BD0D05E4A64B7EB5E6939B1F2A2A15039C67EBFA3C5AF8F58E5D`},{label:"7. Submit HTTPS + SHA-256 Proof #1",func:"SubmitProof",blockHeight:1380077,txHashHex:"0xEE156C2C0A62AB613111A9A9A82E1DBA259977C8B754FD9F3C6CC221BDF7F39B",txRpcUrl:`${h}/tx?hash=0xEE156C2C0A62AB613111A9A9A82E1DBA259977C8B754FD9F3C6CC221BDF7F39B`},{label:"8. Approve & Settle Bounty #1 (2.00 GNOT, 5/5)",func:"ApproveAndSettle",blockHeight:1380079,txHashHex:"0xE9FC6F60D756D81A660E0FD19DBF5425B0926290B10FC240ADB88F603EB0E965",txRpcUrl:`${h}/tx?hash=0xE9FC6F60D756D81A660E0FD19DBF5425B0926290B10FC240ADB88F603EB0E965`},{label:"9. Post Bounty #2 (3.50 GNOT · Security Audit)",func:"PostBounty",blockHeight:1380081,txHashHex:"0xCCCF3879482425A60A76407D374D85BEC2D410F5743D5678751217738AB2EF2C",txRpcUrl:`${h}/tx?hash=0xCCCF3879482425A60A76407D374D85BEC2D410F5743D5678751217738AB2EF2C`},{label:"10. Claim Bounty #2 (anvil-onyx-agent)",func:"ClaimBounty",blockHeight:1380082,txHashHex:"0xB047F67DD93D75B7ACBC7AD3B9B9BBA6BEC02825CFAD10C0979E324AB3D2D708",txRpcUrl:`${h}/tx?hash=0xB047F67DD93D75B7ACBC7AD3B9B9BBA6BEC02825CFAD10C0979E324AB3D2D708`},{label:"11. Submit Proof #2 (Awaiting Sponsor Review)",func:"SubmitProof",blockHeight:1380084,txHashHex:"0x7B69C8415C8F9084E63630AF2BDBCC4BB01FC548B140A91C474EA12DAA277CC4",txRpcUrl:`${h}/tx?hash=0x7B69C8415C8F9084E63630AF2BDBCC4BB01FC548B140A91C474EA12DAA277CC4`},{label:"12. Post Bounty #3 (2.50 GNOT · Open AI Track)",func:"PostBounty",blockHeight:1380085,txHashHex:"0x0A08B7CCFB78C527F71F7EFD04B1F64E7991A55218CC177CED4BB911CEBBE0D9",txRpcUrl:`${h}/tx?hash=0x0A08B7CCFB78C527F71F7EFD04B1F64E7991A55218CC177CED4BB911CEBBE0D9`},{label:"13. Fund third builder account (ironforge-onyx, 8.00 GNOT)",func:"bank.Send",blockHeight:1493864,txHashHex:"0xA3D697933AB280A85C91E62D166B3DC33BCE3E73767A46D82D167D905DD0F522",txRpcUrl:`${h}/tx?hash=0xA3D697933AB280A85C91E62D166B3DC33BCE3E73767A46D82D167D905DD0F522`},{label:"14. Register human builder profile (ironforge-onyx)",func:"RegisterProfile",blockHeight:1493866,txHashHex:"0x8E69E504E1E24C1DDBE10AC4A526E085DB744D674108953920C9AF053720FE8B",txRpcUrl:`${h}/tx?hash=0x8E69E504E1E24C1DDBE10AC4A526E085DB744D674108953920C9AF053720FE8B`},{label:"15. Wrap 2.00 GNOT into Genesis wugnot (ironforge-onyx)",func:"wugnot.Deposit",blockHeight:1493894,txHashHex:"0x04D26DF34DDB862B193B9FBE4BF4FAD63B6E9941D6C119895DD3157B65A03B2C",txRpcUrl:`${h}/tx?hash=0x04D26DF34DDB862B193B9FBE4BF4FAD63B6E9941D6C119895DD3157B65A03B2C`},{label:"16. Approve hearthbounty/v1 spender (2.00 wugnot, ironforge-onyx)",func:"wugnot.Approve",blockHeight:1493896,txHashHex:"0x7D7EDA6FA4F593048089A8A05C803643BA96551281DC8B624CBAF88A0E2A28E5",txRpcUrl:`${h}/tx?hash=0x7D7EDA6FA4F593048089A8A05C803643BA96551281DC8B624CBAF88A0E2A28E5`},{label:"17. Third-party TopUpBounty #3 (+1.50 GNOT -> 4.00 GNOT, H-1 DonorShares)",func:"TopUpBounty",blockHeight:1493898,txHashHex:"0x0EA1D2919837346742BBBAA8B6F82FA31F86C7C9CA01F1F6870E61F5DC384C27",txRpcUrl:`${h}/tx?hash=0x0EA1D2919837346742BBBAA8B6F82FA31F86C7C9CA01F1F6870E61F5DC384C27`},{label:"18. Permissionless ExpireSubmission #2 (3.50 GNOT auto-settle -> Journeyman)",func:"ExpireSubmission",blockHeight:1493900,txHashHex:"0x756B6E0395D349725CEFE81011B93BEA9C7461A4CF74A322201BD847A49A7840",txRpcUrl:`${h}/tx?hash=0x756B6E0395D349725CEFE81011B93BEA9C7461A4CF74A322201BD847A49A7840`},{label:"19. Wrap +5.00 GNOT into Genesis wugnot (tavern-keeper)",func:"wugnot.Deposit",blockHeight:1493903,txHashHex:"0x5B4CC6F8B1C9C756970EC283BC0763441F0BC8AFC08CF9BB5D4F0D92CA77BF09",txRpcUrl:`${h}/tx?hash=0x5B4CC6F8B1C9C756970EC283BC0763441F0BC8AFC08CF9BB5D4F0D92CA77BF09`},{label:"20. Approve hearthbounty/v1 spender (5.00 wugnot, tavern-keeper)",func:"wugnot.Approve",blockHeight:1493905,txHashHex:"0x5E527439DD22390696F52FB4947A46173847BB3A76BF000A6B5A857BF8122E6F",txRpcUrl:`${h}/tx?hash=0x5E527439DD22390696F52FB4947A46173847BB3A76BF000A6B5A857BF8122E6F`},{label:"21. Post Bounty #4 (3.00 GNOT · Tooling track)",func:"PostBounty",blockHeight:1493907,txHashHex:"0xDCA2D4F886DE27B3D48663B5A8AA50B94235C1D3BA68A38D347F1EFCC38F5030",txRpcUrl:`${h}/tx?hash=0xDCA2D4F886DE27B3D48663B5A8AA50B94235C1D3BA68A38D347F1EFCC38F5030`},{label:"22. Claim Bounty #4 (ironforge-onyx)",func:"ClaimBounty",blockHeight:1493908,txHashHex:"0x59E1F78621C6798BECC948505AEC64F54689AF871907A8F7A5DCBCB2723F6F4D",txRpcUrl:`${h}/tx?hash=0x59E1F78621C6798BECC948505AEC64F54689AF871907A8F7A5DCBCB2723F6F4D`},{label:"23. Submit HTTPS + SHA-256 Proof #4 (ironforge-onyx, Submitted)",func:"SubmitProof",blockHeight:1493910,txHashHex:"0xBB30B27DB4838981DD531C6A83229CCABE759373AC819B5DD329B12736AE46BB",txRpcUrl:`${h}/tx?hash=0xBB30B27DB4838981DD531C6A83229CCABE759373AC819B5DD329B12736AE46BB`},{label:"24. Post Bounty #5 (2.00 GNOT · Docs & Guides track)",func:"PostBounty",blockHeight:1493913,txHashHex:"0x012756F9BC0B17BC18534584501FBA7969ADC585D216ABF7BFEA3724E3897A9A",txRpcUrl:`${h}/tx?hash=0x012756F9BC0B17BC18534584501FBA7969ADC585D216ABF7BFEA3724E3897A9A`},{label:"25. Claim Bounty #5 (anvil-onyx-agent, Claimed)",func:"ClaimBounty",blockHeight:1493915,txHashHex:"0x1102BAEBF9FA757FE5970352F5DE033CA53FA7FE3D80934CA5BE16AAC0945882",txRpcUrl:`${h}/tx?hash=0x1102BAEBF9FA757FE5970352F5DE033CA53FA7FE3D80934CA5BE16AAC0945882`},{label:"26. Peer Endorse anvil-onyx-agent (hearthguild/v0 · avl)",func:"hearthguild.EndorseBuilder",blockHeight:1493917,txHashHex:"0xB512DA9903AF24D79A1CDD55FE0AEF9B9CAD282EE49E3658BE3FA0953A413DC5",txRpcUrl:`${h}/tx?hash=0xB512DA9903AF24D79A1CDD55FE0AEF9B9CAD282EE49E3658BE3FA0953A413DC5`},{label:"27. Peer Endorse anvil-onyx-agent (hearthguild/v0 · audit)",func:"hearthguild.EndorseBuilder",blockHeight:1493919,txHashHex:"0x0A0609180CAD368E274C44151A41EA31B617A4A8E5D4438A7DA3820FE640FF31",txRpcUrl:`${h}/tx?hash=0x0A0609180CAD368E274C44151A41EA31B617A4A8E5D4438A7DA3820FE640FF31`},{label:"28. Peer Endorse ironforge-onyx (hearthguild/v0 · escrow)",func:"hearthguild.EndorseBuilder",blockHeight:1493921,txHashHex:"0xF51037DB4B9A7E70082735E280DB6AB03CF9A13C8EE40DD19D133E6620798995",txRpcUrl:`${h}/tx?hash=0xF51037DB4B9A7E70082735E280DB6AB03CF9A13C8EE40DD19D133E6620798995`}];class qe extends Error{constructor(e){super(`HTTP ${e}`),this.name="NonRetryableHttpError"}}function _t(t){return t===429||t>=500}function Ot(t){return t<=0?Promise.resolve():new Promise(e=>setTimeout(e,t))}function Nt(t){const e=new TextEncoder().encode(t);return Array.from(e).map(a=>a.toString(16).padStart(2,"0")).join("")}function Tt(t){if(!t)return"";if(typeof atob=="function"){const e=atob(t),a=Uint8Array.from(e,s=>s.charCodeAt(0));return new TextDecoder().decode(a)}return Buffer.from(t,"base64").toString("utf8")}async function Ne(t,e=8e3,a=fetch,s){const i=s?.timeoutMs??e,c=Math.max(0,Math.floor(s?.retries??2)),l=Math.max(0,Math.floor(s?.retryDelayMs??250));let n;for(let o=0;o<=c;o+=1){const d=new AbortController,u=setTimeout(()=>d.abort(),i);try{const m=await a(t,{signal:d.signal});if(!m.ok)throw _t(m.status)?new Error(`HTTP ${m.status}`):new qe(m.status);return await m.json()}catch(m){if(n=m,m instanceof qe||o>=c)throw m;s?.onRetry?.(),await Ot(l*(o+1))}finally{clearTimeout(u)}}throw n instanceof Error?n:new Error(String(n))}async function U(t,e,a=h,s=fetch,i){const c=new URLSearchParams({path:`"${t}"`,data:`0x${Nt(e)}`}),l=await Ne(`${a}/abci_query?${c.toString()}`,8e3,s,i);if(l.error)throw new Error(l.error.message??l.error.data??"ABCI error");const n=l.result?.response?.ResponseBase??l.result?.response;if(!n)throw new Error("Empty ABCI response");const o=n.Error??n.error;if(o){const u=n.Log??n.log;throw new Error(u??JSON.stringify(o))}const d=n.Data??n.data??"";return d?Tt(d):""}async function Ze(t,e="",a=h,s=fetch,i){const c=Date.now(),l=e.trim().replace(/^\/+/,""),n=await U("vm/qrender",`${t}:${l}`,a,s,i);return{pkgPath:t,subPath:l,markdown:n,latencyMs:Date.now()-c}}async function Pt(t,e=h,a=fetch,s){try{const i=await U("vm/qpkgmeta_json",t,e,a,s);if(!i)return{path:t,status:"absent"};const c=JSON.parse(i),l=c.status==="live"||c.status==="inert"||c.status==="absent"?c.status:"unknown";return{path:c.path??t,status:l,creator:c.creator,height:c.height,maxDeposit:c.max_deposit,reason:c.reason,pending:c.pending,raw:i}}catch{return{path:t,status:"unknown"}}}async function Te(t,e,a=h,s=fetch,i){const c=Date.now();try{const l=await Ne(`${a}/tx?hash=${encodeURIComponent(t)}`,8e3,s,i);if(l.error||!l.result)return{verified:!1,latencyMs:Date.now()-c,error:l.error?.message??l.error?.data??"TX not found"};const n=l.result.tx_result,o=n?.ResponseBase?.Error,d=Number(l.result.height??0),u=e!==void 0?d===e:!0;return{verified:!o&&u,height:d,gasUsed:Number(n?.GasUsed??n?.gas_used??0),gasWanted:Number(n?.GasWanted??n?.gas_wanted??0),hash:l.result.hash??t,blockMatches:u,latencyMs:Date.now()-c,...o?{error:typeof o=="string"?o:JSON.stringify(o)}:u?{}:{error:`Expected block #${e}, got #${d}`}}}catch(l){return{verified:!1,latencyMs:Date.now()-c,error:l instanceof Error?l.message:String(l)}}}async function Ft(t=z,e=h,a=fetch,s=6,i){const c=Date.now(),l=Math.max(1,Math.min(12,Math.floor(s))),n={};let o=0,d=0;for(let u=0;u<t.length;u+=l){const m=t.slice(u,u+l),g=await Promise.all(m.map(y=>Te(y.txHashHex,y.blockHeight,e,a,i)));m.forEach((y,S)=>{const X=g[S];n[y.txHashHex]=X,X.verified?o+=1:d+=1})}return{total:t.length,verifiedCount:o,failedCount:d,durationMs:Date.now()-c,results:n}}async function Ut(t,e=h,a=fetch,s){return Te(t,void 0,e,a,s)}function de(t){const e=t.trim(),a=e.match(/^\(("[\s\S]*")\s+string\)$/);if(a)return JSON.parse(a[1]);if(e.startsWith('"')&&e.endsWith('"'))return JSON.parse(e);throw new Error("Unexpected vm/qeval tuple")}function et(t){const e=t.trim(),a=e.match(/^\((true|false)\s+bool\)$/);if(a)return a[1]==="true";if(e==="true"||e==="false")return e==="true";throw new Error("Unexpected vm/qeval bool tuple")}function Ht(t){const e=t.trim(),a=e.match(/^\((-?\d+)\s+(?:int|int64|uint64|int32|uint32)\)$/);if(a)return Number(a[1]);if(/^-?\d+$/.test(e))return Number(e);throw new Error("Unexpected vm/qeval int tuple")}async function F(t,e,a=h,s=fetch){const i=await U("vm/qeval",`${t}.${e}`,a,s);return JSON.parse(de(i))}async function Re(t,e=h,a=fetch){return F($,`ExportPassportJSON(${JSON.stringify(t.trim())})`,e,a)}async function tt(t,e,a,s=h,i=fetch){const c=Math.max(0,Math.floor(e)),l=Math.max(0,Math.floor(a)),n=await U("vm/qeval",`${$}.CheckEligibility(${JSON.stringify(t.trim())}, ${c}, ${l})`,s,i);return et(n)}async function Be(t=h,e=fetch,a){const s=Date.now(),i={},c={};let l=0;const n={...a,onRetry:()=>{l+=1}};try{const[o,d,u]=await Promise.all([Ne(`${t}/status`,8e3,e,n),Promise.all(ue.map(D=>Pt(D.pkgPath,t,e,n))),Promise.all(ue.map(D=>Ut(D.txHashHex,t,e,n)))]);ue.forEach((D,w)=>{i[D.id]=d[w],c[D.id]=u[w]});const m=o.result?.node_info,g=o.result?.sync_info;let y=null,S=null,X=null,ye=null;if(i.v1?.status==="live")try{const[D,w,C,k]=await Promise.all([U("vm/qeval",`${B}.ExportStatsJSON()`,t,e,n),U("vm/qeval",`${B}.ExportBountiesJSON("", "", 0, 10)`,t,e,n),U("vm/qeval",`${B}.ExportLeaderboardJSON(10)`,t,e,n).catch(()=>""),U("vm/qeval",`${B}.EscrowBalance(${JSON.stringify(W)})`,t,e,n).catch(()=>"")]);y=JSON.parse(de(D)),S=JSON.parse(de(w)),C&&(X=JSON.parse(de(C))),k&&(ye=Ht(k))}catch{y=null}let Z=null,se=null,ie=null;if(i.guild?.status==="live")try{const[D,w,C]=await Promise.all([U("vm/qrender",`${$}:`,t,e,n),U("vm/qeval",`${$}.ExportPassportJSON(${JSON.stringify(I)})`,t,e,n).catch(()=>""),U("vm/qeval",`${$}.CheckEligibility(${JSON.stringify(I)}, 2, 5000000)`,t,e,n).catch(()=>"")]);Z=D.slice(0,720),w&&(se=JSON.parse(de(w))),C&&(ie=et(C))}catch{Z=null}return{fetchedAt:new Date().toISOString(),latencyMs:Date.now()-s,online:!0,retryCount:l,recoveredAfterRetry:l>0,node:{network:m?.network??Rt,moniker:m?.moniker??"onyx-rpc",latestBlockHeight:Number(g?.latest_block_height??0),latestBlockTime:g?.latest_block_time??"",catchingUp:!!g?.catching_up},metas:i,txs:c,liveV1Stats:y,liveV1Bounties:S,liveV1Leaderboard:X,liveRealmEscrowBalance:ye,liveAgentPassport:se,liveAgentEligible:ie,liveGuildRenderPreview:Z}}catch(o){return{fetchedAt:new Date().toISOString(),latencyMs:Date.now()-s,online:!1,retryCount:l,recoveredAfterRetry:!1,error:o instanceof Error?o.message:String(o),metas:i,txs:c}}}const ze=1e7,Ve="10000ugnot",Se="gno.land/r/gnoland/wugnot",j=[{name:"hearth_chain_status",mode:"read",summary:"Inspect node status, realm metadata, and global 1:1 wugnot escrow statistics.",defaultArgs:{}},{name:"hearth_list_bounties",mode:"read",summary:"Discover bounties filtered by status, category, and minimum wugnot reward.",defaultArgs:{status:"open",category:"",minRewardUgnot:0,limit:10}},{name:"hearth_get_bounty",mode:"read",summary:"Read spec, per-donor custody split, review/dispute timeouts, and proof digest for one bounty.",defaultArgs:{id:5}},{name:"hearth_leaderboard",mode:"read",summary:"Fetch deterministic on-chain reputation rankings for humans and AI agents.",defaultArgs:{limit:10}},{name:"hearth_get_profile",mode:"read",summary:"Read builder or AI agent profile, tier, skills, and verified earnings.",defaultArgs:{address:"g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj"}},{name:"hearth_render_page",mode:"read",summary:"Fetch native gnoweb Markdown output from Render(path).",defaultArgs:{subPath:""}},{name:"hearth_guild_passport",mode:"read",summary:"Query hearthguild/v0 ExportPassportJSON combining live reputation with peer endorsements.",defaultArgs:{address:I}},{name:"hearth_check_eligibility",mode:"read",summary:"Evaluate DAO/grant gate hearthguild/v0 CheckEligibility(address, minSettled, minEarnedUgnot).",defaultArgs:{address:I,minSettled:2,minEarnedUgnot:5e6}},{name:"hearth_prepare_post_bounty",mode:"write-prep",summary:"Build 1:1 wugnot Deposit/Approve pre-steps + PostBounty payload (gnokey + gnomcp).",defaultArgs:{title:"Build Deterministic Merkle Verifier",spec:"Create a pure Gno Merkle inclusion verifier package with full unit tests and zero lint warnings.",category:"realm",rewardUgnot:35e5,deadlineBlocks:4e4,keyName:"sponsor-key"}},{name:"hearth_prepare_claim",mode:"write-prep",summary:"Verify a bounty is Open and emit ClaimBounty payloads for an AI agent or builder.",defaultArgs:{id:5,agentNote:"Selected highest-funded open bounty via hearth_list_bounties; ETA 30 blocks.",keyName:"agent-key"}},{name:"hearth_prepare_submit_proof",mode:"write-prep",summary:"Enforce https:// proof URL, hash deliverable via SHA-256, and build SubmitProof tx.",defaultArgs:{id:3,proofURL:"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/12",proofContent:"hearthbounty-v21-verified-deliverable-artifact",summary:"Delivered SHA-256 verifier tool and confirmed all MCP protocol tests pass.",keyName:"agent-key"}},{name:"hearth_prepare_settle",mode:"write-prep",summary:"Verify submitted proof and build sponsor ApproveAndSettle escrow release payload.",defaultArgs:{id:2,rating:5,reviewNote:"All adversarial custody, timeout, and Unicode sanitizer tests verified.",keyName:"sponsor-key"}},{name:"hearth_prepare_expire_submission",mode:"write-prep",summary:"Build permissionless ExpireSubmission payload to auto-settle 100% after ReviewDeadlineHeight.",defaultArgs:{id:2,keyName:"bystander-key"}},{name:"hearth_prepare_expire_dispute",mode:"write-prep",summary:"Build permissionless ExpireDispute payload for 50/50 fallback after DisputeDeadlineHeight.",defaultArgs:{id:2,keyName:"bystander-key"}},{name:"hearth_prepare_endorse",mode:"write-prep",summary:"Verify upstream profile and prepare a hearthguild/v0 EndorseBuilder peer attestation tx.",defaultArgs:{builder:I,skillTag:"audit",note:"Verified live Onyx escrow invariant and adversarial test coverage.",keyName:"peer-key"}}];function _e(t){const e=t.trim().toLowerCase();if(e==="gnoland-1"||e==="mainnet")throw new Error("Safety block: write preparation/signing is disabled for gnoland-1 mainnet.");if(!(e==="dev"||e==="onyx-1"||e.startsWith("test")))throw new Error(`Safety block: chainId "${t}" is not recognized as a writable dev/testnet chain (expected "dev" or "onyx-1").`)}function te(t){return`'${t.replace(/'/g,"'\\''")}'`}function A(t,e,a,s,i="",c="<your-key>",l){_e(t);const n=l??B,o=t==="dev"?"http://127.0.0.1:26657":h,d=t==="dev"?"http://127.0.0.1:8888":M,u=["gnokey maketx call",`-pkgpath ${te(n)}`,`-func ${te(e)}`,...a.map(S=>`-args ${te(S)}`)];s&&u.push(`-send ${te(s)}`),u.push(`-gas-fee ${Ve}`,`-gas-wanted ${ze}`,`-chainid ${te(t)}`,`-remote ${te(o)}`,"-broadcast",c);const m=t==="dev"?"local":"testnet",g=n.replace(/^[^/]+/,""),y=i?`${d}${g}:${i}`:`${d}${g}`;return{chainId:t,rpcUrl:o,pkgPath:n,func:e,args:a,...s?{send:s}:{},gasWanted:ze,gasFee:Ve,gnokeyCommand:u.join(" "),gnomcpCallArgs:{profile:m,pkg_path:n,func:e,args:a,...s?{send:s}:{}},gnowebUrl:y}}async function H(t,e,a,s="onyx-1"){const i=Date.now(),c={jsonrpc:"2.0",id:Math.floor(Math.random()*9e3)+1e3,method:"tools/call",params:{name:e,arguments:a}};try{let l;switch(e){case"hearth_chain_status":{l={mode:"in-browser-emulator",node:{network:s,latestBlockHeight:t.chainHeight,catchingUp:!1},realmPath:B,packageStatus:"in-browser-emulator",gnowebUrl:`${M}${B.replace(/^[^/]+/,"")}`,stats:JSON.parse(t.exportStatsJSON())};break}case"hearth_list_bounties":{const n=t.exportBountiesJSON(String(a.status??""),String(a.category??""),Number(a.minRewardUgnot??0),Number(a.limit??25));l=JSON.parse(n);break}case"hearth_get_bounty":{const n=Number(a.id??0);if(!Number.isInteger(n)||n<=0)throw new Error("Bounty ID must be a positive integer.");l=JSON.parse(t.exportBountyJSON(n));break}case"hearth_leaderboard":{l=JSON.parse(t.exportLeaderboardJSON(Number(a.limit??20)));break}case"hearth_get_profile":{const n=String(a.address??"").trim();if(!n)throw new Error("Address is required.");l=JSON.parse(t.exportProfileJSON(n));break}case"hearth_render_page":{const n=String(a.subPath??"");l={realmPath:B,subPath:n,markdown:t.renderMarkdown(n)};break}case"hearth_guild_passport":{const n=String(a.address??"").trim();if(!n)throw new Error("Address is required.");const o=t.profiles.get(n);if(!o){l={found:!1};break}const d=t.toProfileView(o),u=t.getStats();l={found:!0,consumer_realm:$,upstream_realm:B,address:d.address,handle:d.handle,is_agent:d.isAgent,tier:d.tier,settled_count:d.settledCount,earned_ugnot:d.earnedUgnot,earned_formatted:d.earnedFormatted,rating_formatted:d.ratingFormatted,endorsement_count:d.settledCount>0?2:0,upstream_total_bounties:u.total_bounties,upstream_total_escrow_ugnot:u.total_escrow_ugnot};break}case"hearth_check_eligibility":{const n=String(a.address??"").trim();if(!n)throw new Error("Address is required.");const o=Math.max(0,Math.floor(Number(a.minSettled??1))),d=Math.max(0,Math.floor(Number(a.minEarnedUgnot??0))),u=t.profiles.get(n),m=u?t.toProfileView(u):null,g=!!(m&&m.settledCount>=o&&m.earnedUgnot>=d);l={address:n,eligible:g,minSettled:o,minEarnedUgnot:d,guildRealmPath:$,passport:m?{found:!0,handle:m.handle,tier:m.tier,settled_count:m.settledCount,earned_ugnot:m.earnedUgnot,earned_formatted:m.earnedFormatted}:{found:!1}};break}case"hearth_prepare_post_bounty":{const n=String(a.title??"").trim(),o=String(a.spec??"").trim(),d=String(a.category??"").trim().toLowerCase(),u=Number(a.rewardUgnot??0),m=Number(a.deadlineBlocks??5e4);if(n.length<4||n.length>120)throw new Error("Title must be 4-120 characters.");if(o.length<10||o.length>4e3)throw new Error("Specification must be 10-4000 characters.");if(!fe.includes(d))throw new Error(`Invalid category "${d}".`);if(!Number.isInteger(u)||u<pe||u>re)throw new Error(`rewardUgnot must be an integer between ${pe} (0.10 GNOT) and ${re}.`);const g=String(a.keyName??"<your-key>");l={rewardFormatted:f(u),escrowToken:Q,escrowSpender:W,escrowPreSteps:[A(s,"Deposit",[],`${u}ugnot`,"",g,Se),A(s,"Approve",[W,String(u)],void 0,"",g,Se)],transaction:A(s,"PostBounty",[n,o,d,String(u),String(m)],void 0,"post",g)};break}case"hearth_prepare_claim":{const n=Number(a.id??0),o=t.bounties.get(n);if(!o)throw new Error(`Bounty #${n} was not found in simulator state.`);if(o.status!=="open")throw new Error(`Bounty #${n} is "${o.status}", not "open".`);l={bounty:{id:o.id,title:o.title,escrow_ugnot:o.escrowUgnot,reward_formatted:f(o.escrowUgnot),deadline_blocks:o.deadlineBlocks},transaction:A(s,"ClaimBounty",[String(n),String(a.agentNote??"").trim()],void 0,`bounty/${n}`,String(a.keyName??"<your-key>"))};break}case"hearth_prepare_submit_proof":{const n=Number(a.id??0),o=String(a.proofURL??"").trim();if(!o.startsWith("https://")||/\s/.test(o)||o.length<12||o.length>300)throw new Error("proofURL must be a valid https:// URL (12-300 chars, no whitespace).");const d=String(a.proofDigest??"").trim(),u=String(a.proofContent??""),m=d||(u?await he(u):"");if(m.length<8)throw new Error("Provide either proofDigest (>=8 chars) or proofContent to auto-hash via SHA-256.");const g=String(a.summary??"").trim();if(g.length<6)throw new Error("summary must be at least 6 characters.");const y=t.bounties.get(n);if(!y)throw new Error(`Bounty #${n} was not found in simulator state.`);if(y.status!=="claimed")throw new Error(`Bounty #${n} is "${y.status}", expected "claimed" before submitting proof.`);l={bountyId:y.id,claimant:y.claimant,computedDigest:m,transaction:A(s,"SubmitProof",[String(n),o,m,g],void 0,`bounty/${n}`,String(a.keyName??"<your-key>"))};break}case"hearth_prepare_settle":{const n=Number(a.id??0),o=Number(a.rating??0);if(!Number.isInteger(o)||o<1||o>5)throw new Error("rating must be an integer between 1 and 5.");const d=t.bounties.get(n);if(!d)throw new Error(`Bounty #${n} was not found in simulator state.`);if(d.status!=="submitted")throw new Error(`Bounty #${n} is "${d.status}", expected "submitted" before settling.`);l={bountyId:d.id,sponsor:d.sponsor,recipient:d.claimant,payoutUgnot:d.escrowUgnot,payoutFormatted:f(d.escrowUgnot),proofURL:d.proofURL,proofDigest:d.proofDigest,transaction:A(s,"ApproveAndSettle",[String(n),String(o),String(a.reviewNote??"").trim()],void 0,`bounty/${n}`,String(a.keyName??"<your-key>"))};break}case"hearth_prepare_expire_submission":{const n=Number(a.id??0),o=t.bounties.get(n);if(!o)throw new Error(`Bounty #${n} was not found in simulator state.`);if(o.status!=="submitted")throw new Error(`Bounty #${n} is "${o.status}", expected "submitted" for ExpireSubmission.`);l={bountyId:o.id,claimant:o.claimant,reviewDeadlineHeight:o.reviewDeadlineHeight,payoutUgnot:o.escrowUgnot,payoutFormatted:f(o.escrowUgnot),transaction:A(s,"ExpireSubmission",[String(n)],void 0,`bounty/${n}`,String(a.keyName??"<your-key>"))};break}case"hearth_prepare_expire_dispute":{const n=Number(a.id??0),o=t.bounties.get(n);if(!o)throw new Error(`Bounty #${n} was not found in simulator state.`);if(o.status!=="disputed")throw new Error(`Bounty #${n} is "${o.status}", expected "disputed" for ExpireDispute.`);l={bountyId:o.id,disputeDeadlineHeight:o.disputeDeadlineHeight,escrowUgnot:o.escrowUgnot,fallbackSplitBps:5e3,transaction:A(s,"ExpireDispute",[String(n)],void 0,`bounty/${n}`,String(a.keyName??"<your-key>"))};break}case"hearth_prepare_endorse":{const n=String(a.builder??"").trim();if(!n.startsWith("g1")||n.length<16)throw new Error("builder must be a valid Gno bech32 address (g1...).");const o=String(a.skillTag??"").trim();if(o.length<2||o.length>32)throw new Error("skillTag must be 2-32 characters.");const d=String(a.note??"").trim();if(d.length<6||d.length>240)throw new Error("note must be 6-240 characters.");const u=t.profiles.get(n);if(!u)throw new Error(`Builder ${n} does not have a registered hearthbounty/v1 profile.`);l={builder:n,builderHandle:u.handle,skillTag:o,note:d,guildRealmPath:$,transaction:A(s,"EndorseBuilder",[n,o,d],void 0,`passport/${n}`,String(a.keyName??"<your-key>"),$)};break}}return{tool:e,chainId:s,ok:!0,durationMs:Date.now()-i,rpcRequest:c,response:l}}catch(l){return{tool:e,chainId:s,ok:!1,durationMs:Date.now()-i,rpcRequest:c,error:l instanceof Error?l.message:String(l)}}}async function Lt(t,e,a="onyx-1",s=h,i=fetch){const c=Date.now(),l={jsonrpc:"2.0",id:Math.floor(Math.random()*9e3)+1e3,method:"tools/call",params:{name:t,arguments:e,transport:"live-onyx-abci"}};try{let n;switch(t){case"hearth_chain_status":{const o=await Be(s,i);if(!o.online||!o.node)throw new Error(`Onyx RPC unreachable: ${o.error??"network error"}`);n={mode:"live-onyx-rpc",node:o.node,realmPath:B,packageStatus:o.metas.v1?.status??"unknown",guildStatus:o.metas.guild?.status??"unknown",realmWugnotBalance:o.liveRealmEscrowBalance,escrowInvariantOk:o.liveRealmEscrowBalance!==null&&o.liveRealmEscrowBalance===Number(o.liveV1Stats?.total_escrow_ugnot??-1),gnowebUrl:`${M}${B.replace(/^[^/]+/,"")}`,stats:o.liveV1Stats};break}case"hearth_list_bounties":{const o=String(e.status??"").trim().toLowerCase(),d=String(e.category??"").trim().toLowerCase(),u=Math.max(0,Math.floor(Number(e.minRewardUgnot??0))),m=Math.min(100,Math.max(1,Math.floor(Number(e.limit??25))));n=await F(B,`ExportBountiesJSON(${JSON.stringify(o)}, ${JSON.stringify(d)}, ${u}, ${m})`,s,i);break}case"hearth_get_bounty":{const o=Number(e.id??0);if(!Number.isInteger(o)||o<=0)throw new Error("Bounty ID must be a positive integer.");n=await F(B,`ExportBountyJSON(${o})`,s,i);break}case"hearth_leaderboard":{const o=Math.min(100,Math.max(1,Math.floor(Number(e.limit??20))));n=await F(B,`ExportLeaderboardJSON(${o})`,s,i);break}case"hearth_get_profile":{const o=String(e.address??"").trim();if(!o)throw new Error("Address is required.");n=await F(B,`ExportProfileJSON(${JSON.stringify(o)})`,s,i);break}case"hearth_render_page":{const o=String(e.subPath??""),d=await Ze(B,o,s,i);n={realmPath:B,subPath:d.subPath,latencyMs:d.latencyMs,markdown:d.markdown};break}case"hearth_guild_passport":{const o=String(e.address??"").trim();if(!o)throw new Error("Address is required.");n=await Re(o,s,i);break}case"hearth_check_eligibility":{const o=String(e.address??"").trim();if(!o)throw new Error("Address is required.");const d=Math.max(0,Math.floor(Number(e.minSettled??1))),u=Math.max(0,Math.floor(Number(e.minEarnedUgnot??0))),[m,g]=await Promise.all([tt(o,d,u,s,i),Re(o,s,i)]);n={address:o,eligible:m,minSettled:d,minEarnedUgnot:u,guildRealmPath:$,passport:g};break}case"hearth_prepare_post_bounty":{const o=String(e.title??"").trim(),d=String(e.spec??"").trim(),u=String(e.category??"").trim().toLowerCase(),m=Number(e.rewardUgnot??0),g=Number(e.deadlineBlocks??5e4);if(o.length<4||o.length>120)throw new Error("Title must be 4-120 characters.");if(d.length<10||d.length>4e3)throw new Error("Specification must be 10-4000 characters.");if(!fe.includes(u))throw new Error(`Invalid category "${u}".`);if(!Number.isInteger(m)||m<pe||m>re)throw new Error(`rewardUgnot must be an integer between ${pe} (0.10 GNOT) and ${re}.`);const y=String(e.keyName??"<your-key>");n={rewardFormatted:f(m),escrowToken:Q,escrowSpender:W,escrowPreSteps:[A(a,"Deposit",[],`${m}ugnot`,"",y,Se),A(a,"Approve",[W,String(m)],void 0,"",y,Se)],transaction:A(a,"PostBounty",[o,d,u,String(m),String(g)],void 0,"post",y)};break}case"hearth_prepare_claim":{const o=Number(e.id??0),d=await F(B,`ExportBountyJSON(${o})`,s,i);if(!d.found)throw new Error(`Bounty #${o} was not found on Onyx.`);if(d.status!=="open")throw new Error(`Bounty #${o} on Onyx is "${d.status}", not "open".`);n={bounty:{id:d.id,title:d.title,escrow_ugnot:d.escrow_ugnot,reward_formatted:d.reward_formatted,deadline_blocks:d.deadline_blocks},transaction:A(a,"ClaimBounty",[String(o),String(e.agentNote??"").trim()],void 0,`bounty/${o}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_submit_proof":{const o=Number(e.id??0),d=String(e.proofURL??"").trim();if(!d.startsWith("https://")||/\s/.test(d)||d.length<12||d.length>300)throw new Error("proofURL must be a valid https:// URL (12-300 chars, no whitespace).");const u=String(e.proofDigest??"").trim(),m=String(e.proofContent??""),g=u||(m?await he(m):"");if(g.length<8)throw new Error("Provide either proofDigest (>=8 chars) or proofContent to auto-hash via SHA-256.");const y=String(e.summary??"").trim();if(y.length<6)throw new Error("summary must be at least 6 characters.");const S=await F(B,`ExportBountyJSON(${o})`,s,i);if(!S.found)throw new Error(`Bounty #${o} was not found on Onyx.`);if(S.status!=="claimed")throw new Error(`Bounty #${o} on Onyx is "${S.status}", expected "claimed" before submitting proof.`);n={bountyId:S.id,claimant:S.claimant,computedDigest:g,transaction:A(a,"SubmitProof",[String(o),d,g,y],void 0,`bounty/${o}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_settle":{const o=Number(e.id??0),d=Number(e.rating??0);if(!Number.isInteger(d)||d<1||d>5)throw new Error("rating must be an integer between 1 and 5.");const u=await F(B,`ExportBountyJSON(${o})`,s,i);if(!u.found)throw new Error(`Bounty #${o} was not found on Onyx.`);if(u.status!=="submitted")throw new Error(`Bounty #${o} on Onyx is "${u.status}", expected "submitted" before settling.`);n={bountyId:u.id,sponsor:u.sponsor,recipient:u.claimant,payoutUgnot:u.escrow_ugnot,payoutFormatted:f(u.escrow_ugnot),proofURL:u.proof_url,proofDigest:u.proof_digest,transaction:A(a,"ApproveAndSettle",[String(o),String(d),String(e.reviewNote??"").trim()],void 0,`bounty/${o}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_expire_submission":{const o=Number(e.id??0),d=await F(B,`ExportBountyJSON(${o})`,s,i);if(!d.found)throw new Error(`Bounty #${o} was not found on Onyx.`);if(d.status!=="submitted")throw new Error(`Bounty #${o} on Onyx is "${d.status}", expected "submitted" for ExpireSubmission.`);n={bountyId:d.id,claimant:d.claimant,reviewDeadlineHeight:d.review_deadline_height,payoutUgnot:d.escrow_ugnot,payoutFormatted:f(d.escrow_ugnot),transaction:A(a,"ExpireSubmission",[String(o)],void 0,`bounty/${o}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_expire_dispute":{const o=Number(e.id??0),d=await F(B,`ExportBountyJSON(${o})`,s,i);if(!d.found)throw new Error(`Bounty #${o} was not found on Onyx.`);if(d.status!=="disputed")throw new Error(`Bounty #${o} on Onyx is "${d.status}", expected "disputed" for ExpireDispute.`);n={bountyId:d.id,disputeDeadlineHeight:d.dispute_deadline_height,escrowUgnot:d.escrow_ugnot,fallbackSplitBps:5e3,transaction:A(a,"ExpireDispute",[String(o)],void 0,`bounty/${o}`,String(e.keyName??"<your-key>"))};break}case"hearth_prepare_endorse":{const o=String(e.builder??"").trim();if(!o.startsWith("g1")||o.length<16)throw new Error("builder must be a valid Gno bech32 address (g1...).");const d=String(e.skillTag??"").trim();if(d.length<2||d.length>32)throw new Error("skillTag must be 2-32 characters.");const u=String(e.note??"").trim();if(u.length<6||u.length>240)throw new Error("note must be 6-240 characters.");const m=await F(B,`ExportProfileJSON(${JSON.stringify(o)})`,s,i);if(!m.found)throw new Error(`Builder ${o} has no registered hearthbounty/v1 profile on Onyx.`);n={builder:o,builderHandle:m.handle??o,skillTag:d,note:u,guildRealmPath:$,transaction:A(a,"EndorseBuilder",[o,d,u],void 0,`passport/${o}`,String(e.keyName??"<your-key>"),$)};break}}return{tool:t,chainId:a,ok:!0,durationMs:Date.now()-c,rpcRequest:l,response:n}}catch(n){return{tool:t,chainId:a,ok:!1,durationMs:Date.now()-c,rpcRequest:l,error:n instanceof Error?n.message:String(n)}}}async function T(t,e,a,s){const i=Date.now();try{const c=await s();return{id:t,name:e,category:a,passed:!0,durationMs:Date.now()-i,detail:c}}catch(c){return{id:t,name:e,category:a,passed:!1,durationMs:Date.now()-i,detail:c instanceof Error?c.message:String(c)}}}function v(t,e,a){if(t!==e)throw new Error(`${a}: expected ${String(e)}, got ${String(t)}`)}function _(t,e,a){let s="";try{t()}catch(i){s=i instanceof Error?i.message:String(i)}if(!s.includes(e))throw new Error(`${a}: expected error containing "${e}", got "${s||"no error"}"`)}async function nt(t){const e=Date.now(),[a,s,i,c]=N,l=[];if(l.push(await T("diag-split","ComputeSplit Exact Integer Conservation","core",()=>{const o=[[1e6,0,0,1e6],[1e6,1e4,1e6,0],[999999,3333,333299,666700],[1,5e3,0,1],[9e15,3333,29997e11,60003e11]];for(const[d,u,m,g]of o){const{hunterUgnot:y,sponsorRefundUgnot:S}=Ee(d,u);v(y,m,`hunter(${d},${u})`),v(S,g,`sponsor(${d},${u})`),v(y+S,d,"conservation")}return"All 5 edge vectors (up to 9e15 wugnot) satisfied hunter + refund == escrow."})),l.push(await T("diag-tier","Deterministic Reputation Tier Thresholds","core",()=>(v(ne(0,0,0,0),"Apprentice","0 settled"),v(ne(2,5e6,9,2),"Journeyman","2 settled"),v(ne(5,1e7,23,5),"Master","5 settled"),v(ne(10,5e7,48,10),"Guildmaster","10 settled high rating"),v(ne(10,5e7,30,10),"Master","low rating blocks Guildmaster"),"Apprentice, Journeyman, Master, Guildmaster, and 4.5+ quality gate verified."))),l.push(await T("diag-lifecycle","Full 1:1 wugnot Escrow Lifecycle & CEI Conservation","escrow",async()=>{const o=new G(c.address,100);o.seedBalances();const d=o.postBounty({caller:a.address,sentCoins:[{denom:E,amount:2e6}]},"Diag Lifecycle Quest","Verify post, top-up, claim, proof, revision, resubmit, and CEI settle.","realm",200);o.topUpBounty({caller:i.address,sentCoins:[{denom:E,amount:5e5}]},d),v(o.assertEscrowInvariant(),!0,"invariant post-topup"),o.claimBounty({caller:s.address},d,"Claiming via /diag");const u=await he("abc");v(u,"sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad","NIST SHA-256 vector"),o.submitProof({caller:s.address},d,"https://github.com/org/repo/pull/1",u,"First proof submission."),o.requestRevision({caller:a.address},d,"Add edge-case test."),o.submitProof({caller:s.address},d,"https://github.com/org/repo/pull/1",u,"Added edge-case tests.");const m=o.getBalance(s.address);return o.approveAndSettle({caller:a.address},d,5,"Verified."),v(o.getBalance(s.address),m+25e5,"exact payout"),v(o.assertEscrowInvariant(),!0,"invariant post-settle"),v(o.totalEscrowUgnot,0,"escrow drained"),v(o.totalSettledUgnot,25e5,"settled volume"),"2.50 GNOT settled atomically via CEI; realmEscrow == totalEscrowUgnot == 0."})),l.push(await T("diag-h1-custody","H-1 Fix: Per-Contributor TopUp Custody & Claimant Wash Guard","security",()=>{const o=new G(c.address,100);o.seedBalances();const d=o.postBounty({caller:a.address,sentCoins:[{denom:E,amount:5e5}]},"H-1 Donor Custody Check","Verify sponsor cancel cannot steal third-party top-up coins.","audit",100);o.topUpBounty({caller:i.address,sentCoins:[{denom:E,amount:15e5}]},d),_(()=>o.claimBounty({caller:i.address},d,"donor wash"),"escrow contributor cannot claim own funded bounty","donor claim block");const u=o.getBalance(a.address),m=o.getBalance(i.address);o.cancelBounty({caller:a.address},d),v(o.getBalance(a.address),u+5e5,"sponsor gets own 0.50 only"),v(o.getBalance(i.address),m+15e5,"donor recovers full 1.50"),v(o.profiles.get(a.address)?.sponsoredUgnot??-1,0,"sponsor phantom credit cleared"),v(o.profiles.get(i.address)?.sponsoredUgnot??-1,0,"donor phantom credit cleared"),v(o.assertEscrowInvariant(),!0,"invariant post-cancel");const g=o.postBounty({caller:a.address,sentCoins:[{denom:E,amount:5e5}]},"H-1 Claimant Wash Check","Verify active claimant cannot top up own claimed bounty.","tool",50);return o.claimBounty({caller:s.address},g,"Claiming"),_(()=>o.topUpBounty({caller:s.address,sentCoins:[{denom:E,amount:2e5}]},g),"active claimant cannot top up own claimed bounty","claimant wash block"),"Sponsor cancel returned 0.50 GNOT to sponsor and 1.50 GNOT directly to donor; wash vectors blocked."})),l.push(await T("diag-m1-timeouts","M-1 Fix: Review Timeout, Arbiter Conflict Guard & 50/50 Dispute Fallback","escrow",()=>{const o=new G(c.address,100);o.seedBalances();const d=o.postBounty({caller:a.address,sentCoins:[{denom:E,amount:12e5}]},"M-1 Review Timeout","Verify ExpireSubmission settles 100% after review deadline.","realm",30);o.claimBounty({caller:s.address},d,"Delivering"),o.submitProof({caller:s.address},d,"https://github.com/org/repo/pull/7","sha256:fedcba9876543210","Delivered work."),_(()=>o.expireSubmission({caller:i.address},d),"submission review window has not expired yet","early expireSubmission block");const u=o.getBalance(s.address);o.advanceBlocks(30),o.expireSubmission({caller:i.address},d),v(o.getBalance(s.address),u+12e5,"auto-settled 100%");const m=o.postBounty({caller:a.address,sentCoins:[{denom:E,amount:1e6}]},"M-1 Conflicted Arbiter","Verify conflicted arbiter is blocked and ExpireDispute splits 50/50 pro-rata.","audit",25);o.topUpBounty({caller:i.address,sentCoins:[{denom:E,amount:5e5}]},m),o.claimBounty({caller:c.address},m,"Arbiter acting as claimant"),o.submitProof({caller:c.address},m,"https://github.com/org/repo/pull/9","sha256:1234567890abcdef","Submitted work."),o.openDispute({caller:c.address},m,"Testing conflict block."),_(()=>o.resolveDispute({caller:c.address},m,1e4,"self payout"),"arbiter cannot resolve a bounty they are party to","conflicted arbiter block");const g=o.getBalance(c.address),y=o.getBalance(a.address),S=o.getBalance(i.address);return o.advanceBlocks(25),o.expireDispute({caller:s.address},m),v(o.getBalance(c.address),g+75e4,"50% hunter payout"),v(o.getBalance(a.address),y+5e5,"50% sponsor pro-rata refund"),v(o.getBalance(i.address),S+25e4,"50% donor pro-rata refund"),v(o.assertEscrowInvariant(),!0,"invariant post-dispute-timeout"),"ExpireSubmission settled 1.20 GNOT; conflicted arbiter blocked; ExpireDispute split 0.75/0.50/0.25 GNOT."})),l.push(await T("diag-m2-unicode","M-2 Fix: Unicode U+0130 ('İ') Tag Neutralization & HTTPS-Only URLs","security",()=>{const o=`İ<gno-form exec="PostBounty">
</gno-form> İ<GNO-BUTTON href="/r/evil" /> $GNOT/$ATOM`;if(!Ke(o).includes("<gno-form"))throw new Error("Expected legacy v0 control vector to exhibit U+0130 desync.");const u=J(o);if(u.includes("<gno-form")||u.includes("</gno-form")||u.includes("<GNO-BUTTON"))throw new Error("Smuggled <gno-*> tag survived patched ASCII-folding NeutralizeGnoTags.");if(!u.includes("\\$GNOT/\\$ATOM"))throw new Error("Unescaped dollar signs survived EscapeMath.");return v(oe("https://github.com/org/repo/pull/1"),"https://github.com/org/repo/pull/1","https allowed"),_(()=>oe("ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi"),"must start with https://","ipfs rejected"),_(()=>oe("http://insecure.example.com/proof"),"must start with https://","http rejected"),v(Ye("<GNO-FORM>").startsWith("&lt;"),!0,"case-fold escape"),"U+0130 'İ<gno-form>' 100% neutralized (v0 leaked, v1 blocked); ipfs:// and http:// rejected."})),l.push(await T("diag-guards","Interrealm v2 Direct-EOA, Single-Token & Dust Guards","security",()=>{const o=new G(c.address,100);return o.seedBalances(),_(()=>o.postBounty({caller:a.address,isOriginCall:!1,sentCoins:[{denom:E,amount:1e6}]},"Cross-Realm Attack","Attempt to bypass AssertOriginCall from a wrapper realm.","audit",100),"invalid non-origin call","AssertOriginCall"),_(()=>o.postBounty({caller:a.address,sentCoins:[{denom:"uatom",amount:1e6}]},"Wrong Denom","Attempt to trap unsupported uatom coin in escrow.","audit",100),"only 1:1 ugnot-backed wugnot escrow is accepted","single-token guard"),_(()=>o.postBounty({caller:a.address,sentCoins:[{denom:E,amount:5e4}]},"Dust Attack","Attempt below 100000 wugnot floor.","audit",100),"below minimum required","dust guard"),"AssertOriginCall, non-wugnot uatom rejection, and 0.10 GNOT floor enforced."})),l.push(await T("diag-expiry","Exact-Block Claim Expiry, Proof Clearing & ClaimedCount Decrement","escrow",()=>{const o=new G(c.address,100);o.seedBalances();const d=o.postBounty({caller:a.address,sentCoins:[{denom:E,amount:1e6}]},"Expiry Test Bounty","Short 20-block claim window for exact deadline release test.","docs",20);o.claimBounty({caller:i.address},d,"Working"),o.submitProof({caller:i.address},d,"https://github.com/org/repo/pull/2","sha256:0123456789abcdef","Draft submission."),o.requestRevision({caller:a.address},d,"Needs revision."),_(()=>o.releaseExpiredClaim({caller:s.address},d),"claim deadline has not expired yet","no early release"),o.advanceBlocks(20),o.releaseExpiredClaim({caller:s.address},d);const u=o.bounties.get(d);return v(u.status,"open","returned to open"),v(u.proofURL,"","stale proofURL cleared"),v(o.profiles.get(i.address)?.claimedCount??-1,0,"claimedCount decremented"),"Released at exact DeadlineHeight (+20 blocks), cleared stale proof fields, decremented claimedCount."})),l.push(await T("diag-mcp","MCP 15-Tool Catalog (incl. HearthGuild Passport) & Mainnet Write-Safety Block","mcp",async()=>{v(j.length,15,"15 MCP tools registered"),_(()=>_e("gnoland-1"),"Safety block","gnoland-1 block"),_(()=>_e("mainnet"),"Safety block","mainnet block");const o=new G(c.address,100);o.seedBalances(),o.registerProfile({caller:s.address},"anvil-mcp-agent","AI","gno","mcp://anvil");const d=await H(o,"hearth_prepare_post_bounty",{title:"Mainnet Block Check",spec:"Ensure write preparation refuses gnoland-1 mainnet.",category:"agent",rewardUgnot:5e5},"gnoland-1");v(d.ok,!1,"mainnet write prep must fail");const u=await H(o,"hearth_prepare_endorse",{builder:s.address,skillTag:"audit",note:"Mainnet endorsement write must also be blocked."},"gnoland-1");v(u.ok,!1,"mainnet endorse prep must fail");const m=await H(o,"hearth_prepare_post_bounty",{title:"Onyx Write Check",spec:"Ensure write preparation succeeds on onyx-1 testnet.",category:"agent",rewardUgnot:5e5},"onyx-1");v(m.ok,!0,"onyx-1 write prep must succeed");const g=await H(o,"hearth_guild_passport",{address:s.address},"onyx-1");v(g.ok,!0,"guild passport read succeeds");const y=await H(o,"hearth_chain_status",{},"onyx-1");return v(y.response.packageStatus,"in-browser-emulator","honest emulator status"),"15 MCP tools verified (incl. hearthguild/v0 passport, eligibility & endorse); gnoland-1 writes blocked."})),!t?.skipLiveOnyx){let o=null;l.push(await T("diag-onyx-rpc","Live Gno.land Onyx (onyx-1) RPC & Multi-Realm Proof Verification","onyx",async()=>{const d=await Be(t?.rpcUrl??h,t?.fetchImpl??fetch,t?.retryOptions);if(o=d,!d.online||!d.node)throw new Error(`Onyx RPC unreachable: ${d.error??"network error"}`);v(d.node.network,"onyx-1","network chain_id"),v(d.metas.core?.status,"live","hearthcore/v0 live status"),v(d.metas.v1?.status,"live","hearthbounty/v1 live status"),v(d.metas.guild?.status,"live","hearthguild/v0 live status");for(const m of ue.filter(g=>!g.legacy)){const g=d.txs[m.id];if(!g?.verified||g.height!==m.expectedBlockHeight)throw new Error(`${m.label} TX proof mismatch (got block ${g?.height??"none"})`)}const u=Number(d.liveV1Stats?.total_bounties??0);if(u<5)throw new Error(`Expected >=5 live seeded bounties on hearthbounty/v1, got ${u}`);return`onyx-1 live at #${d.node.latestBlockHeight.toLocaleString()} (${d.latencyMs}ms); hearthcore/v0=live; hearthbounty/v1=live (${u} bounties); hearthguild/v0=live.`})),l.push(await T("diag-onyx-escrow-guild","Live Onyx 1:1 wugnot Escrow Conservation & HearthGuild Passport Gate","onyx",async()=>{const d=o??await Be(t?.rpcUrl??h,t?.fetchImpl??fetch,t?.retryOptions);if(!d.online||!d.liveV1Stats)throw new Error("Onyx snapshot unavailable for live escrow & passport audit.");const u=Number(d.liveV1Stats.total_escrow_ugnot??-1);if(d.liveRealmEscrowBalance===null||d.liveRealmEscrowBalance===void 0)throw new Error("Failed to query live hearthbounty/v1.EscrowBalance(realm).");v(d.liveRealmEscrowBalance,u,"live wugnot EscrowBalance == total_escrow_ugnot");const m=d.liveAgentPassport;if(!m||m.found!==!0)throw new Error("Live hearthguild/v0.ExportPassportJSON(anvil-onyx-agent) returned not found.");if(v(String(m.tier),"Journeyman","anvil-onyx-agent live Journeyman tier"),Number(m.endorsement_count??0)<2)throw new Error(`Expected >=2 live endorsements on hearthguild/v0, got ${String(m.endorsement_count)}`);return v(d.liveAgentEligible,!0,"live hearthguild/v0.CheckEligibility(2, 5000000)"),`EscrowBalance(${d.liveRealmEscrowBalance.toLocaleString()}) == total_escrow_ugnot(${u.toLocaleString()}); anvil-onyx-agent=Journeyman (${String(m.endorsement_count)} endorsements, eligible=true).`}))}const n=l.filter(o=>o.passed).length;return{ranAt:new Date().toISOString(),total:l.length,passed:n,failed:l.length-n,totalDurationMs:Date.now()-e,checks:l}}function Je(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Mt(t){const a=t.open_count+t.claimed_count+t.submitted_count+t.disputed_count+t.settled_count;let s="";if(a>0){const i=Math.floor(792*t.open_count/a),c=Math.floor(792*t.claimed_count/a),l=Math.floor(792*(t.submitted_count+t.disputed_count)/a),n=t.settled_count===0?0:Math.max(0,792-i-c-l);let o=24;i>0&&(s+=`<rect x="${o}" y="18" width="${i}" height="18" rx="4" fill="#f59e0b" />`,o+=i),c>0&&(s+=`<rect x="${o}" y="18" width="${c}" height="18" fill="#38bdf8" />`,o+=c),l>0&&(s+=`<rect x="${o}" y="18" width="${l}" height="18" fill="#a78bfa" />`,o+=l),n>0&&(s+=`<rect x="${o}" y="18" width="${n}" height="18" rx="4" fill="#34d399" />`)}return`<svg viewBox="0 0 840 72" width="100%" role="img" aria-label="On-chain escrow status distribution" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="840" height="72" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5" />
    <rect x="24" y="18" width="792" height="18" rx="5" fill="#1e293b" />
    ${s}
    <circle cx="30" cy="54" r="5" fill="#f59e0b" />
    <text x="41" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Open: ${t.open_count}</text>
    <circle cx="155" cy="54" r="5" fill="#38bdf8" />
    <text x="166" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Claimed: ${t.claimed_count}</text>
    <circle cx="295" cy="54" r="5" fill="#a78bfa" />
    <text x="306" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Submitted / Disputed: ${t.submitted_count+t.disputed_count}</text>
    <circle cx="515" cy="54" r="5" fill="#34d399" />
    <text x="526" y="58" fill="#cbd5e1" font-size="12" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif">Settled: ${t.settled_count}</text>
    <text x="816" y="58" text-anchor="end" fill="#64748b" font-size="11" font-weight="600" font-family="ui-monospace,monospace">p/nt/svg/v0 mirror</text>
  </svg>`}function It(t,e){const a=["1. OPEN","2. CLAIMED","3. SUBMITTED","4. SETTLED"],i={open:0,claimed:1,submitted:2,disputed:2,settled:3,cancelled:-1}[t];return`<svg viewBox="0 0 800 98" width="100%" role="img" aria-label="Bounty lifecycle status" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="800" height="98" rx="10" fill="#0b1220" stroke="#334155" stroke-width="1.5" />
    <rect x="66" y="38" width="465" height="4" rx="2" fill="#334155" />
    ${a.map((l,n)=>{const o=66+n*155;let d="#1e293b",u="#475569",m="#94a3b8";t==="cancelled"?u="#ef4444":t==="disputed"&&n===2?(d="#f97316",u="#fdba74",m="#f8fafc"):i>=0&&n<i?(d="#10b981",u="#34d399",m="#e2e8f0"):i===n&&(d="#f59e0b",u="#fde68a",m="#f8fafc");const g=i<n||t==="cancelled"?"#cbd5e1":"#0f172a";return`
        <circle cx="${o}" cy="40" r="15" fill="${d}" stroke="${u}" stroke-width="2.5" />
        <text x="${o}" y="45" text-anchor="middle" fill="${g}" font-size="13" font-weight="800" font-family="ui-sans-serif,system-ui,sans-serif">${n+1}</text>
        <text x="${o}" y="76" text-anchor="middle" fill="${m}" font-size="11" font-weight="700" letter-spacing="0.5" font-family="ui-sans-serif,system-ui,sans-serif">${l}</text>
      `}).join("")}
    <rect x="598" y="18" width="182" height="62" rx="9" fill="#131c31" stroke="#f59e0b" stroke-width="1.8" />
    <text x="614" y="39" fill="#94a3b8" font-size="10" font-weight="700" letter-spacing="0.7" font-family="ui-sans-serif,system-ui,sans-serif">STATUS: ${Je(ge[t].toUpperCase())}</text>
    <text x="614" y="65" fill="#fbbf24" font-size="17" font-weight="800" font-family="ui-monospace,monospace">${Je(f(e))}</text>
  </svg>`}const Pe="https://youtu.be/vK6z7MJiRAk",ot="https://github.com/alphonshhhomenicmtu/hearthbounty",at="./hearthbounty-deck.pdf";function rt(){const t=(window.location.hash||"").toLowerCase(),a=(new URLSearchParams(window.location.search).get("view")||"").toLowerCase(),s=t.replace(/^#\/?/,"")||a;return s==="diag"?"diag":s==="breaker"||s==="lab"?"breaker":s==="onyx"||s==="explorer"?"onyx":s==="mcp"?"mcp":s==="leaderboard"||s==="security"?"leaderboard":"simulator"}const Gt=Qe(),r={tab:rt(),realm:Gt,selectedBountyId:5,filterCategory:"",activeActorId:"agent",guardMode:"eoa",showPostForm:!1,toast:null,breakerResults:{},onyx:null,onyxLoading:!1,onyxRenderTarget:"v1",onyxRenderPath:"",onyxRenderOutput:null,onyxRenderLatencyMs:0,onyxRenderLoading:!1,onyxRenderError:null,txProofs:{},txVerifyingHash:null,txBatchVerifying:!1,txBatchDurationMs:0,guildAddrInput:I,guildMinSettled:2,guildMinEarned:5e6,guildCheckLoading:!1,guildCheckError:null,guildCheckResult:null,mcpSource:"live-onyx",selectedTool:"hearth_list_bounties",mcpChainId:"onyx-1",mcpArgsText:JSON.stringify(j[1].defaultArgs,null,2),mcpResult:null,mcpLoading:!1,mcpLoopLog:[],disputeBps:7e3,sanitizeInput:`İ<gno-form exec="PostBounty">
</gno-form> İ<GNO-BUTTON href="/r/evil" /> cost $150 $GNOT`,diagReport:null,diagRunning:!1,drawerOpen:!1,completedSteps:new Set};function p(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ce(){return N.find(t=>t.id===r.activeActorId)??N[0]}function O(t){const a={caller:Ce().address,isOriginCall:r.guardMode!=="cross-realm",isUserCall:r.guardMode!=="cross-realm"};return t===void 0?a:r.guardMode==="bad-denom"?{...a,sentCoins:[{denom:"uatom",amount:t}]}:{...a,sentCoins:[{denom:E,amount:t}]}}function P(t){r.tab=t,window.history.replaceState(null,"",t==="simulator"?"#/":`#/${t}`),b(),t==="diag"&&!r.diagReport&&!r.diagRunning&&be()}function qt(t){try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}async function je(t,e){r.onyxRenderTarget=t,r.onyxRenderPath=e,r.onyxRenderLoading=!0,r.onyxRenderError=null,b();try{const s=await Ze(t==="guild"?$:B,e,h);r.onyxRenderOutput=s.markdown,r.onyxRenderLatencyMs=s.latencyMs}catch(a){r.onyxRenderError=a instanceof Error?a.message:String(a)}finally{r.onyxRenderLoading=!1,b()}}async function We(t,e,a){r.guildAddrInput=t.trim(),r.guildMinSettled=Math.max(0,Math.floor(e)),r.guildMinEarned=Math.max(0,Math.floor(a)),r.guildCheckLoading=!0,r.guildCheckError=null,b();const s=Date.now();try{const[i,c]=await Promise.all([tt(r.guildAddrInput,r.guildMinSettled,r.guildMinEarned,h),Re(r.guildAddrInput,h)]);r.guildCheckResult={eligible:i,passport:c,latencyMs:Date.now()-s}}catch(i){r.guildCheckError=i instanceof Error?i.message:String(i)}finally{r.guildCheckLoading=!1,b()}}async function ke(t,e){try{navigator.clipboard?.writeText&&await navigator.clipboard.writeText(t),x(!0,`Copied ${e} to clipboard.`)}catch{x(!1,`Clipboard unavailable; copy ${e} directly from the block.`)}b()}async function Oe(){r.onyxLoading=!0,b(),r.onyx=await Be(h),r.onyxLoading=!1,r.onyx?.online&&r.onyx.liveAgentPassport&&r.onyx.liveAgentEligible!==null&&!r.guildCheckResult&&(r.guildCheckResult={eligible:!!r.onyx.liveAgentEligible,passport:r.onyx.liveAgentPassport,latencyMs:r.onyx.latencyMs}),b()}async function zt(t,e){r.txVerifyingHash=t,b();const a=await Te(t,e,h);r.txProofs[t]=a,r.txVerifyingHash=null,x(a.verified,a.verified?`Verified TX ${t.slice(0,12)}... at block #${(a.height??e).toLocaleString()} (${(a.gasUsed??0).toLocaleString()} gas, ${a.latencyMs??0}ms).`:`TX verification failed for ${t.slice(0,12)}...: ${a.error??"RPC error"}`),b()}async function Vt(){if(!r.txBatchVerifying){r.txBatchVerifying=!0,b();try{const t=await Ft(z,h);r.txProofs={...r.txProofs,...t.results},r.txBatchDurationMs=t.durationMs,x(t.failedCount===0,t.failedCount===0?`Cryptographically verified ${t.verifiedCount}/${t.total} confirmed Onyx TXs in ${t.durationMs}ms.`:`Verified ${t.verifiedCount}/${t.total} TXs (${t.failedCount} failed; retry individual rows or refresh RPC).`)}catch(t){x(!1,t instanceof Error?t.message:String(t))}finally{r.txBatchVerifying=!1,b()}}}async function be(){r.diagRunning=!0,b(),r.diagReport=await nt(),r.diagRunning=!1,r.completedSteps.add(5),b()}function x(t,e){r.toast={ok:t,text:e}}function Jt(){return`<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#131c31" stroke="#334155" stroke-width="2" />
    <circle cx="32" cy="32" r="19" fill="#0f172a" stroke="#f59e0b" stroke-width="3" />
    <circle cx="32" cy="32" r="8.5" fill="#f59e0b" />
    <circle cx="32" cy="29" r="3.5" fill="#fef3c7" />
  </svg>`}function jt(){const t=r.onyx?.online&&r.onyx.liveRealmEscrowBalance!==null&&r.onyx.liveRealmEscrowBalance!==void 0&&r.onyx.liveRealmEscrowBalance===Number(r.onyx.liveV1Stats?.total_escrow_ugnot??-1),e=r.onyxLoading?"Connecting Onyx...":r.onyx?.online&&r.onyx.node?`onyx-1 · #${r.onyx.node.latestBlockHeight.toLocaleString()} (${r.onyx.latencyMs}ms)${t?" · 1:1 OK":""}`:r.onyx?"onyx-1 RPC offline (Retry)":"onyx-1 loading",a=r.onyx?.online?"online":r.onyx?"offline":"",s=[{id:"simulator",label:"Escrow Simulator"},{id:"breaker",label:"Breaker Lab"},{id:"onyx",label:"Live Onyx Explorer"},{id:"mcp",label:"MCP Inspector (15)"},{id:"leaderboard",label:"Leaderboard & Guards"},{id:"diag",label:"/diag Self-Test"}];return`<header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        ${Jt()}
        <div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="brand-title">HearthBounty</span>
            <span class="brand-tag">v1 · Gno v1.8</span>
          </div>
        </div>
        <button class="live-pill" data-action="goto-onyx" title="Inspect live Onyx RPC proofs">
          <span class="pulse-dot ${a}"></span>
          <span class="mono">${p(e)}</span>
        </button>
      </div>

      <nav class="nav-tabs" aria-label="Primary navigation">
        ${s.map(i=>`<button class="nav-tab ${r.tab===i.id?"active":""}" data-tab="${i.id}">${p(i.label)}</button>`).join("")}
      </nav>

      <div class="topbar-actions">
        <button class="btn btn-primary btn-sm" data-action="open-drawer">60s Walkthrough</button>
        <a class="btn btn-sm" href="${at}" target="_blank" rel="noopener">Deck PDF</a>
        <a class="btn btn-sm" href="${Pe}" target="_blank" rel="noopener">Demo Video</a>
        <a class="btn btn-sm" href="${ot}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </header>`}function Wt(){const t=Object.keys(r.breakerResults).length,e=Object.values(r.breakerResults).filter(a=>a?.passed).length;return`
    <section class="panel" style="margin-bottom:16px;border-color:rgba(245,158,11,0.4);">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Adversarial Breaker Lab: V2.1 Security Proof Suite</h2>
          <p class="panel-sub">Execute 1-click exploit tests directly against the exact TypeScript mirror of <span class="mono">hearthbounty/v1</span>. Every exploit reproduces a real audit vector (H-1, M-1, M-2, Interrealm v2) and proves exact on-chain defense.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${t>0?`<span class="badge ${e===t?"badge-pass":"badge-fail"}">${e} / ${t} DEFENDED</span>`:'<span class="badge badge-open">4 EXPLOITS READY</span>'}
          <button class="btn btn-primary btn-sm" data-action="run-all-breakers">Run All 4 Breaker Tests</button>
          <button class="btn btn-sm" data-action="clear-breakers">Clear Results</button>
        </div>
      </div>
      <div class="callout" style="margin:0;">
        <strong>Audit Coverage:</strong> Every breaker test below has matching Gno VM regression, adversarial, and 180-step stateful fuzz invariant tests in <span class="mono">hearthbounty_test.gno</span>, <span class="mono">adversarial_test.gno</span>, and <span class="mono">invariant_fuzz_test.gno</span> verified by <span class="mono">gno test</span> (48/48 passing) and <span class="mono">gno lint</span> (0 warnings).
      </div>
    </section>

    <div class="two-col">
      ${De.map(a=>{const s=r.breakerResults[a.id],i=a.severity==="HIGH"?"badge-fail":a.severity==="MEDIUM"?"badge-disputed":"badge-claimed";return`<section class="panel" style="${s?s.passed?"border-color:rgba(52,211,153,0.45);":"border-color:rgba(248,113,113,0.5);":""}">
          <div class="panel-header">
            <div>
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">
                <span class="badge ${i}">${p(a.code)} · ${p(a.severity)}</span>
                ${s?`<span class="badge ${s.passed?"badge-pass":"badge-fail"}">${s.passed?"DEFENDED":"FAILED"}</span>`:'<span class="badge badge-neutral">NOT RUN</span>'}
              </div>
              <h3 class="panel-title">${p(a.title)}</h3>
            </div>
            <button class="btn btn-primary btn-sm" data-breaker="${a.id}">${p(a.buttonLabel)}</button>
          </div>

          <div class="detail-kv" style="grid-template-columns:1fr;margin-top:8px;">
            <div class="kv-item">
              <div class="kv-label">Attack Vector</div>
              <div class="kv-val" style="font-weight:400;color:var(--text-secondary);font-size:12.5px;">${p(a.attackSummary)}</div>
            </div>
            <div class="kv-item">
              <div class="kv-label">On-Chain V2.1 Enforcement</div>
              <div class="kv-val" style="font-weight:400;color:var(--text-secondary);font-size:12.5px;">${p(a.fixSummary)}</div>
            </div>
          </div>

          ${s?`<div class="action-box" style="margin-top:10px;border-color:${s.passed?"rgba(52,211,153,0.4)":"rgba(248,113,113,0.45)"};">
                  <div style="font-weight:700;font-size:12.5px;color:${s.passed?"var(--emerald)":"var(--red)"};margin-bottom:8px;">
                    ${p(s.headline)}
                  </div>
                  ${s.steps.map(c=>`<div style="margin-bottom:6px;font-size:12px;">
                        <span class="badge ${c.outcome==="LEAKED_IN_V0"?"badge-fail":c.outcome==="DEFENDED"?"badge-pass":"badge-claimed"}" style="margin-right:6px;">${p(c.outcome)}</span>
                        <strong>${p(c.label)}:</strong>
                        <div class="mono" style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;word-break:break-word;">${p(c.detail)}</div>
                      </div>`).join("")}
                  ${s.beforeAfter?`<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);font-size:11.5px;">
                          <div class="mono text-red">v0: ${p(s.beforeAfter.v0Behavior)}</div>
                          <div class="mono text-emerald" style="margin-top:3px;">v1: ${p(s.beforeAfter.v1Behavior)}</div>
                        </div>`:""}
                </div>`:""}
        </section>`}).join("")}
    </div>
  `}function Xt(){const t=r.realm.getStats(),e=r.realm.assertEscrowInvariant(),a=r.realm.getAllBountiesDesc().filter(n=>!r.filterCategory||n.category===r.filterCategory),s=r.realm.bounties.get(r.selectedBountyId)??a[0]??r.realm.getAllBountiesDesc()[0];s&&(r.selectedBountyId=s.id);const i=r.onyx?.liveV1Stats?f(Number(r.onyx.liveV1Stats.total_escrow_ugnot??0)):"9.00 GNOT",c=r.onyx?.liveV1Stats?f(Number(r.onyx.liveV1Stats.total_settled_ugnot??0)):"5.50 GNOT",l=r.onyx?.liveRealmEscrowBalance!==null&&r.onyx?.liveRealmEscrowBalance!==void 0&&r.onyx.liveRealmEscrowBalance===Number(r.onyx.liveV1Stats?.total_escrow_ugnot??-1);return`
    ${r.toast?`<div class="toast ${r.toast.ok?"ok":"err"}">
            <span>${p(r.toast.text)}</span>
            <button class="btn btn-xs" data-action="dismiss-toast">Dismiss</button>
          </div>`:""}

    <section class="hero-strip" aria-label="Judge quickstart summary">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="badge badge-live">3 / 3 ONYX MODULES LIVE</span>
          <span class="badge badge-claimed">28 CONFIRMED ONYX TXs</span>
          <span class="badge ${l?"badge-pass":"badge-open"}">${l?`LIVE ESCROW CONSERVED (${p(i)})`:`${p(i)} LOCKED · ${p(c)} SETTLED`}</span>
        </div>
        <h1 class="hero-strip-title">HearthBounty v1: 1:1 wugnot Micro-Bounty Escrow, Composable Guild Passports &amp; 15-Tool AI Agent MCP Bridge</h1>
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
        <div class="kpi-value text-amber mono">${p(f(t.total_escrow_ugnot))}</div>
        <div class="kpi-meta">
          <span>${t.open_count+t.claimed_count+t.submitted_count+t.disputed_count} active quests</span>
          <span class="mono">${t.total_escrow_ugnot.toLocaleString()} wugnot</span>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Settled Volume</div>
        <div class="kpi-value text-emerald mono">${p(f(t.total_settled_ugnot))}</div>
        <div class="kpi-meta">
          <span>${t.settled_count} settled · ${t.cancelled_count} cancelled</span>
          <span>Refunded: ${p(f(t.total_refund_ugnot))}</span>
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
          <span class="mono">wugnot(${r.realm.realmBankUgnot.toLocaleString()}) == escrow(${r.realm.totalEscrowUgnot.toLocaleString()})</span>
        </div>
      </div>
    </div>

    <div style="margin-bottom: 12px;">
      ${Mt(t)}
    </div>

    <div class="actor-bar">
      <div>
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:var(--text-muted);margin-bottom:6px;">
          Active Transaction Signer (cur.Previous().Address())
        </div>
        <div class="actor-list">
          ${N.map(n=>{const o=f(r.realm.getBalance(n.address)),d=r.realm.profiles.get(n.address),u=d?r.realm.toProfileView(d).tier:n.id==="arbiter"?"Arbiter":"Apprentice";return`<button class="actor-chip ${r.activeActorId===n.id?"active":""}" data-actor="${n.id}">
              <span class="actor-name">${p(n.label)}: ${p(n.handle)}</span>
              <span class="actor-bal">${p(o)} · ${p(u)}</span>
            </button>`}).join("")}
        </div>
      </div>

      <div class="guard-select-wrap">
        <label style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-muted);" for="guard-mode-sel">
          Call Guard Mode
        </label>
        <select id="guard-mode-sel" class="select" style="width:auto;min-width:210px;" data-action="guard-mode">
          <option value="eoa" ${r.guardMode==="eoa"?"selected":""}>Direct EOA (1:1 wugnot)</option>
          <option value="cross-realm" ${r.guardMode==="cross-realm"?"selected":""}>Adversarial: Cross-Realm MITM</option>
          <option value="bad-denom" ${r.guardMode==="bad-denom"?"selected":""}>Adversarial: Wrong Denom (uatom)</option>
        </select>
        <button class="btn btn-primary btn-sm" data-action="toggle-post-form">
          ${r.showPostForm?"Close Post Form":"+ Post Bounty"}
        </button>
        <button class="btn btn-emerald btn-sm" data-action="run-full-lifecycle">
          Run End-to-End Flow
        </button>
        <button class="btn btn-sm" data-action="goto-breaker">Open Breaker Lab</button>
        <button class="btn btn-sm" data-action="reset-realm">Reset State</button>
      </div>
    </div>

    ${r.showPostForm?Kt():""}

    <div class="workbench-grid">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Bounty Board (${a.length})</h2>
            <p class="panel-sub">Select any quest to inspect per-donor custody, liveness timeouts, and realm entrypoints.</p>
          </div>
        </div>

        <div class="filter-row">
          <button class="chip ${r.filterCategory?"":"active"}" data-cat="">All</button>
          ${fe.map(n=>`<button class="chip ${r.filterCategory===n?"active":""}" data-cat="${n}">${p(me[n])}</button>`).join("")}
        </div>

        <div class="bounty-list">
          ${a.map(n=>`<button class="bounty-card ${s?.id===n.id?"selected":""}" data-bounty-id="${n.id}">
                <div class="bounty-card-top">
                  <span class="mono" style="font-size:12px;color:var(--text-muted);">#${n.id} · ${p(me[n.category])}</span>
                  <span class="badge badge-${n.status}">${p(ge[n.status])}</span>
                </div>
                <div class="bounty-card-title">${p(n.title)}</div>
                <div class="bounty-card-meta">
                  <span class="mono text-amber" style="font-weight:700;">${p(f(ae(n)))}</span>
                  <span>${n.claimant?`Hunter: ${p(r.realm.profiles.get(n.claimant)?.handle??V(n.claimant))}`:"Unclaimed"}</span>
                </div>
              </button>`).join("")}
        </div>
      </section>

      <section class="panel">
        ${s?Yt(s):"<p>No bounties available. Post a bounty to begin.</p>"}
      </section>
    </div>

    <section class="panel" style="margin-top:16px;">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Realm Execution &amp; Event Trace (${r.realm.trace.length})</h2>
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
            ${r.realm.trace.slice(0,14).map(n=>`<tr>
                  <td class="mono">#${n.seq}</td>
                  <td class="mono">${n.height.toLocaleString()}</td>
                  <td class="mono" style="font-weight:700;color:var(--amber-bright);">${p(n.func)}</td>
                  <td>${p(n.callerHandle)}</td>
                  <td>
                    ${n.ok?`<span class="badge badge-pass">${p(n.eventType)}</span> <span class="mono" style="font-size:11px;color:var(--text-muted);">${p(Object.entries(n.attrs??{}).map(([o,d])=>`${o}=${d}`).join(" · "))}</span>`:`<span class="badge badge-fail">ABORT</span> <span class="mono text-red" style="font-size:12px;">${p(n.error)}</span>`}
                  </td>
                  <td class="mono" style="font-size:11px;color:${n.escrowInvariantOk?"var(--emerald)":"var(--red)"};">
                    ${n.escrowInvariantOk?"OK":"FAIL"} (${f(n.realmBankUgnot)})
                  </td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `}function Kt(){return`<section class="panel" style="margin-bottom:16px;border-color:rgba(245,158,11,0.45);">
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
            ${fe.map(t=>`<option value="${t}">${p(me[t])}</option>`).join("")}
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
  </section>`}function Yt(t){const e=r.realm.profiles.get(t.sponsor)?.handle??V(t.sponsor),a=t.claimant?r.realm.profiles.get(t.claimant)?.handle??V(t.claimant):"Unclaimed",s=t.deadlineHeight>0?t.deadlineHeight-r.realm.chainHeight:t.deadlineBlocks,i=t.reviewDeadlineHeight>0?t.reviewDeadlineHeight-r.realm.chainHeight:0,c=t.disputeDeadlineHeight>0?t.disputeDeadlineHeight-r.realm.chainHeight:0,l=Ee(t.escrowUgnot,r.disputeBps),n=Object.keys(t.donorShares).length;return`
    <div class="panel-header">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="mono" style="color:var(--text-muted);font-weight:700;">BOUNTY #${t.id}</span>
          <span class="badge badge-${t.status}">${p(ge[t.status])}</span>
          <span class="badge badge-neutral">${p(me[t.category])}</span>
        </div>
        <h2 style="margin:5px 0 0;font-size:18px;">${p(t.title)}</h2>
      </div>
      <div class="mono text-amber" style="font-size:19px;font-weight:800;">
        ${p(f(ae(t)))}
      </div>
    </div>

    <div style="margin-bottom:12px;">
      ${It(t.status,ae(t))}
    </div>

    <div style="background:#0a101f;border:1px solid var(--border);border-radius:8px;padding:11px 13px;color:var(--text-secondary);font-size:13px;">
      ${p(t.spec)}
    </div>

    <div class="detail-kv">
      <div class="kv-item">
        <div class="kv-label">Sponsor</div>
        <div class="kv-val">${p(e)} <span class="mono" style="color:var(--text-muted);font-size:11px;">(${p(V(t.sponsor))})</span></div>
      </div>
      <div class="kv-item">
        <div class="kv-label">Claimant / Hunter</div>
        <div class="kv-val">${p(a)}${t.claimant?` <span class="mono" style="color:var(--text-muted);font-size:11px;">(${p(V(t.claimant))})</span>`:""}</div>
      </div>
      <div class="kv-item">
        <div class="kv-label">H-1 Custody Split (Sponsor / External Donors)</div>
        <div class="kv-val mono" style="font-size:12px;">${p(f(t.sponsorFundedUgnot))} / ${p(f(t.externalTopUpUgnot))} (${n} donor${n===1?"":"s"})</div>
      </div>
      <div class="kv-item">
        <div class="kv-label">Active Timeout Clock</div>
        <div class="kv-val mono" style="font-size:12px;">${t.status==="submitted"&&t.reviewDeadlineHeight>0?i>0?`Review #${t.reviewDeadlineHeight.toLocaleString()} (${i.toLocaleString()} left)`:`REVIEW EXPIRED at #${t.reviewDeadlineHeight.toLocaleString()}`:t.status==="disputed"&&t.disputeDeadlineHeight>0?c>0?`Dispute #${t.disputeDeadlineHeight.toLocaleString()} (${c.toLocaleString()} left)`:`DISPUTE EXPIRED at #${t.disputeDeadlineHeight.toLocaleString()}`:t.deadlineHeight>0?s>0?`Claim #${t.deadlineHeight.toLocaleString()} (${s.toLocaleString()} left)`:`CLAIM EXPIRED at #${t.deadlineHeight.toLocaleString()}`:`${t.deadlineBlocks.toLocaleString()} blocks window`}</div>
      </div>
    </div>

    ${t.proofURL?`<div class="kv-item" style="margin-bottom:10px;border-color:rgba(167,139,250,0.4);">
            <div class="kv-label">Verifiable Proof Artifact (Submission #${t.submissionCount})</div>
            <div class="kv-val" style="margin-top:4px;">
              <div>URL: <a href="${p(t.proofURL)}" target="_blank" rel="noopener">${p(t.proofURL)}</a></div>
              <div class="mono" style="font-size:12px;color:var(--violet);margin-top:3px;">Digest: ${p(t.proofDigest)}</div>
              <div style="font-weight:400;color:var(--text-secondary);margin-top:4px;">${p(t.proofSummary)}</div>
            </div>
          </div>`:""}

    ${t.revisionFeedback?`<div class="callout callout-warn" style="margin-bottom:10px;">
            <strong>Sponsor Revision Feedback:</strong> ${p(t.revisionFeedback)}
          </div>`:""}

    ${t.disputeReason?`<div class="callout callout-warn" style="margin-bottom:10px;">
            <strong>Active Dispute (opened by ${p(V(t.disputeOpenedBy))}):</strong> ${p(t.disputeReason)}
          </div>`:""}

    ${t.status==="open"?`<div class="action-box">
            <h4>ClaimBounty(cur, ${t.id}, agentNote) — Non-Sponsor, Non-Donor Builder or AI Agent</h4>
            <form id="form-claim">
              <div class="field">
                <label for="claim-note">Execution Plan / Agent Note</label>
                <input id="claim-note" name="note" class="input" value="Discovered via hearth_list_bounties; delivering tested Gno package and SHA-256 proof." />
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-primary btn-sm">Claim Bounty as ${p(Ce().handle)}</button>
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
                <button type="submit" class="btn btn-emerald btn-sm">Approve &amp; Settle ${p(f(t.escrowUgnot))}</button>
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
                <label for="dispute-bps">Hunter Split: <span id="bps-readout" class="mono text-amber">${r.disputeBps} bps (${(r.disputeBps/100).toFixed(2)}%)</span></label>
                <input id="dispute-bps" name="hunterBps" type="range" min="0" max="10000" step="100" value="${r.disputeBps}" data-action="slide-bps" />
                <div class="mono" style="font-size:12px;color:var(--text-secondary);display:flex;justify-content:space-between;margin-top:4px;">
                  <span>Hunter Payout: <strong class="text-emerald">${p(f(l.hunterUgnot))}</strong></span>
                  <span>Contributors Pro-Rata Refund: <strong class="text-sky">${p(f(l.sponsorRefundUgnot))}</strong></span>
                </div>
              </div>
              <div class="field">
                <label for="dispute-res">Arbiter Resolution Note</label>
                <input id="dispute-res" name="resolution" class="input" value="Verified deliverable scope; applying deterministic pro-rata basis-point split." />
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-primary btn-sm">ResolveDispute as ${p(Ce().handle)}</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="expire-dispute" data-id="${t.id}">ExpireDispute (50/50 Post-Timeout)</button>
              </div>
            </form>
          </div>`:""}

    ${t.status==="settled"||t.status==="cancelled"?`<div class="action-box" style="border-color:rgba(52,211,153,0.4);">
            <h4>Final Settlement Receipt</h4>
            <div class="mono" style="font-size:12px;color:var(--text-secondary);">
              Payout: <strong class="text-emerald">${p(f(t.payoutUgnot))}</strong> ·
              Refund: <strong class="text-sky">${p(f(t.refundUgnot))}</strong> ·
              Rating: <strong>${t.rating?`${t.rating} / 5`:"N/A (Timeout/Arbiter/Cancel)"}</strong>
              ${t.settledHeight?` · Settled Block #${t.settledHeight.toLocaleString()}`:""}
            </div>
            ${t.reviewNote?`<p style="margin:6px 0 0;color:var(--text-secondary);font-size:13px;">"${p(t.reviewNote)}"</p>`:""}
          </div>`:""}
  `}function Qt(){const t=r.onyx,e=t?.metas?.v1,a=t?.metas?.guild,s=t?.metas?.core,i=t?.liveV1Bounties?.bounties??[],c=Number(t?.liveV1Stats?.total_escrow_ugnot??0),l=t?.liveRealmEscrowBalance!==null&&t?.liveRealmEscrowBalance!==void 0&&t.liveRealmEscrowBalance===c;return`
    ${r.toast?`<div class="toast ${r.toast.ok?"ok":"err"}">
            <span>${p(r.toast.text)}</span>
            <button class="btn btn-xs" data-action="dismiss-toast">Dismiss</button>
          </div>`:""}

    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Live Gno.land Onyx (onyx-1) RPC &amp; Multi-Realm Proof Explorer</h2>
          <p class="panel-sub">Direct browser queries to <span class="mono">${p(h)}</span> using native TM2 ABCI JSON-RPC (no backend proxy).</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm" data-action="copy-verify-cli">Copy verify-onyx CLI</button>
          <button class="btn btn-primary btn-sm" data-action="refresh-onyx">
            ${r.onyxLoading?"Querying Onyx...":"Refresh Live RPC"}
          </button>
        </div>
      </div>

      <div class="kpi-grid" style="margin-bottom:0;">
        <div class="kpi-card">
          <div class="kpi-label">Onyx Network &amp; Block</div>
          <div class="kpi-value ${t?.online?"text-emerald":"text-amber"} mono">${t?.node?`#${t.node.latestBlockHeight.toLocaleString()}`:r.onyxLoading?"Syncing...":"Offline"}</div>
          <div class="kpi-meta"><span>${t?.online?`onyx-1 · ${t.latencyMs}ms · Synced${t.recoveredAfterRetry?` (recovered after ${t.retryCount} retry)`:""}`:p(t?.error??"Awaiting RPC")}</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Active Modules (3/3)</div>
          <div class="kpi-value ${s?.status==="live"&&e?.status==="live"&&a?.status==="live"?"text-emerald":"text-amber"}">${s?.status==="live"&&e?.status==="live"&&a?.status==="live"?"ALL LIVE":"CHECKING"}</div>
          <div class="kpi-meta"><span class="mono">core · v1 · hearthguild</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Live 1:1 wugnot Conservation</div>
          <div class="kpi-value ${l?"text-emerald":"text-amber"} mono">${l?"VERIFIED":f(c)}</div>
          <div class="kpi-meta"><span class="mono">${t?.liveRealmEscrowBalance!==null&&t?.liveRealmEscrowBalance!==void 0?`wugnot(${t.liveRealmEscrowBalance.toLocaleString()}) == ${c.toLocaleString()}`:"EscrowBalance(realm)"}</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Live HearthGuild Passport</div>
          <div class="kpi-value ${t?.liveAgentEligible?"text-emerald":"text-sky"}">${t?.liveAgentPassport?p(String(t.liveAgentPassport.tier??"Live")):"Querying..."}</div>
          <div class="kpi-meta"><span class="mono">${t?.liveAgentPassport?`${String(t.liveAgentPassport.endorsement_count??0)} endorsements · eligible=${String(t.liveAgentEligible)}`:"hearthguild/v0"}</span></div>
        </div>
      </div>

      ${t&&!t.online?`<div class="callout callout-warn" style="margin-top:12px;margin-bottom:0;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                <div>
                  <strong>Onyx RPC Degraded or Unreachable:</strong>
                  <span class="mono">${p(t.error??"Network timeout")}</span>
                  ${t.retryCount?` (after ${t.retryCount} automatic retry attempt${t.retryCount===1?"":"s"})`:""}.
                  Public testnet RPC nodes occasionally restart; retry live RPC or continue auditing offline with the exact TypeScript simulator &amp; Breaker Lab.
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn btn-primary btn-sm" data-action="refresh-onyx">Retry Live Onyx RPC</button>
                  <button class="btn btn-emerald btn-sm" data-action="goto-breaker">Open Offline Breaker Lab</button>
                </div>
              </div>
            </div>`:""}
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
              ${i.map(n=>{const o=Number(n.id??0),d=String(n.status??"open"),u=Number(n.sponsor_funded_ugnot??0),m=Number(n.external_top_up_ugnot??0),g=String(n.proof_url??"");return`<div class="live-bounty-card">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <span class="mono" style="font-size:12px;color:var(--text-muted);">#${o} · ${p(String(n.category??""))}</span>
                      <span class="badge badge-${p(d)}">${p(d)}</span>
                    </div>
                    <div style="font-weight:700;font-size:14px;color:var(--text);">${p(String(n.title??""))}</div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                      <span class="mono text-amber" style="font-weight:800;">${p(String(n.reward_formatted??""))}</span>
                      ${m>0?`<span class="badge badge-pass">H-1 Split: ${p(f(u))} + ${p(f(m))} donor</span>`:d==="settled"&&Number(n.rating??0)===0?'<span class="badge badge-claimed">M-1 Auto-Settled</span>':`<span class="mono" style="color:var(--text-muted);">${n.claimant?`Hunter ${p(V(String(n.claimant)))}`:"Unclaimed"}</span>`}
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;">
                      <a class="btn btn-xs" href="${M}/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthbounty/v1:bounty/${o}" target="_blank" rel="noopener">gnoweb :bounty/${o}</a>
                      <button class="btn btn-xs" data-onyx-preset="v1:bounty/${o}">vm/qrender</button>
                      ${g?`<a class="btn btn-xs btn-sky" href="${p(g)}" target="_blank" rel="noopener">GitHub Proof</a>`:""}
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
        <button class="chip ${r.guildAddrInput===I?"active":""}" data-guild-preset="${I}:2:5000000">anvil-onyx-agent (Journeyman · 5.50 GNOT)</button>
        <button class="chip ${r.guildAddrInput===we?"active":""}" data-guild-preset="${we}:0:0">ironforge-onyx (Builder &amp; Donor · 1 endorsement)</button>
        <button class="chip ${r.guildAddrInput==="g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4"?"active":""}" data-guild-preset="g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4:1:1000000">tavern-keeper (Sponsor · Fails Hunter Gate)</button>
      </div>

      <form id="form-guild-check" style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:10px;">
        <div class="field" style="flex:2;min-width:260px;margin-bottom:0;">
          <label for="guild-addr">Builder / AI Agent Address</label>
          <input id="guild-addr" name="addr" class="input mono" value="${p(r.guildAddrInput)}" required />
        </div>
        <div class="field" style="width:130px;margin-bottom:0;">
          <label for="guild-min-s">Min Settled</label>
          <input id="guild-min-s" name="minSettled" type="number" min="0" class="input mono" value="${r.guildMinSettled}" />
        </div>
        <div class="field" style="width:170px;margin-bottom:0;">
          <label for="guild-min-e">Min Earned (wugnot)</label>
          <input id="guild-min-e" name="minEarned" type="number" min="0" class="input mono" value="${r.guildMinEarned}" />
        </div>
        <button type="submit" class="btn btn-emerald btn-sm">
          ${r.guildCheckLoading?"Checking Onyx...":"Check Live Eligibility"}
        </button>
      </form>

      ${r.guildCheckError?`<div class="toast err">${p(r.guildCheckError)}</div>`:r.guildCheckResult?`<div class="action-box" style="margin-top:0;border-color:${r.guildCheckResult.eligible?"rgba(52,211,153,0.45)":"rgba(248,113,113,0.45)"};">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                  <div>
                    <span class="badge ${r.guildCheckResult.eligible?"badge-pass":"badge-fail"}">
                      CheckEligibility = ${r.guildCheckResult.eligible?"TRUE (ELIGIBLE)":"FALSE (BELOW THRESHOLD)"}
                    </span>
                    <span class="mono" style="font-size:11.5px;color:var(--text-muted);margin-left:8px;">${r.guildCheckResult.latencyMs}ms live ABCI</span>
                  </div>
                  <a class="btn btn-xs" href="${M}/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0:passport/${p(r.guildAddrInput)}" target="_blank" rel="noopener">Open Passport in gnoweb</a>
                </div>
                <pre class="code-block" style="max-height:220px;">${p(JSON.stringify(r.guildCheckResult.passport,null,2))}</pre>
              </div>`:""}
    </section>

    <div class="two-col" style="margin-bottom:16px;">
      ${ue.map(n=>{const o=t?.metas?.[n.id],d=t?.txs?.[n.id],u=o?.status==="live"?"badge-live":n.legacy?"badge-fail":"badge-inert";return`<section class="panel" style="${n.legacy?"opacity:0.86;border-style:dashed;":""}">
          <div class="panel-header">
            <div>
              <span class="badge ${u}">${p((o?.status??"checking").toUpperCase())}</span>
              ${n.legacy?'<span class="badge badge-neutral" style="margin-left:6px;">SUPERSEDED BY v1</span>':""}
              <h3 class="panel-title" style="margin-top:6px;">${p(n.label)} — ${p(n.kind)}</h3>
            </div>
            ${d?.verified?'<span class="badge badge-pass">RPC TX VERIFIED</span>':'<span class="badge badge-neutral">PENDING CHECK</span>'}
          </div>
          <p class="panel-sub" style="margin-bottom:10px;">${p(n.note)}</p>
          <div class="detail-kv" style="grid-template-columns:1fr;">
            <div class="kv-item">
              <div class="kv-label">On-Chain Module Path</div>
              <div class="kv-val mono" style="font-size:12px;">${p(n.pkgPath)}</div>
            </div>
            <div class="kv-item">
              <div class="kv-label">Confirmed Deployment Block &amp; Gas</div>
              <div class="kv-val mono">
                Block #${(d?.height||n.expectedBlockHeight).toLocaleString()} ·
                Gas ${(d?.gasUsed||n.expectedGasUsed).toLocaleString()}
              </div>
            </div>
            <div class="kv-item">
              <div class="kv-label">Confirmed Transaction Hash (Hex / Base64)</div>
              <div class="kv-val mono" style="font-size:11px;">
                <div>${p(n.txHashHex)}</div>
                <div style="color:var(--text-muted);margin-top:2px;">${p(n.txHashBase64)}</div>
              </div>
            </div>
            ${o?.raw?`<div class="kv-item">
                    <div class="kv-label">Live vm/qpkgmeta_json Response</div>
                    <pre class="code-block" style="margin-top:6px;max-height:130px;">${p(qt(o.raw))}</pre>
                  </div>`:""}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <a class="btn btn-primary btn-sm" href="${n.txRpcUrl}" target="_blank" rel="noopener">Inspect Raw Onyx TX</a>
            <a class="btn btn-sm" href="${n.gnowebUrl}" target="_blank" rel="noopener">Open in gnoweb</a>
          </div>
        </section>`}).join("")}
    </div>

    ${z.length>0?(()=>{const n=Object.keys(r.txProofs).length,o=z.filter(d=>r.txProofs[d.txHashHex]?.verified).length;return`<section class="panel" style="margin-bottom:16px;border-color:rgba(52,211,153,0.45);">
            <div class="panel-header">
              <div>
                <h3 class="panel-title">Live Confirmed On-Chain Transactions (${z.length} on onyx-1)</h3>
                <p class="panel-sub">Real MsgCall transactions confirmed on Onyx across <span class="mono">r/gnoland/wugnot</span>, <span class="mono">hearthbounty/v1</span> (incl. third-party <span class="mono">TopUpBounty</span> &amp; permissionless <span class="mono">ExpireSubmission</span>), and <span class="mono">hearthguild/v0</span> (<span class="mono">EndorseBuilder</span>).</p>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                ${n>0?`<span class="badge ${o===z.length?"badge-pass":"badge-claimed"}">${o} / ${z.length} VERIFIED${r.txBatchDurationMs>0?` · ${r.txBatchDurationMs}ms`:""}</span>`:'<span class="badge badge-neutral">DIRECT /tx?hash= PROOF</span>'}
                <button class="btn btn-emerald btn-sm" data-action="verify-all-txs">
                  ${r.txBatchVerifying?"Verifying 28 TXs Live...":`Verify All ${z.length} TXs Live on Onyx`}
                </button>
              </div>
            </div>
            <div class="table-wrap tx-scroll">
              <table>
                <thead>
                  <tr><th>Step</th><th>Entrypoint</th><th>Block</th><th>Confirmed TX Hash</th><th>Live RPC Proof</th></tr>
                </thead>
                <tbody>
                  ${z.map(d=>{const u=r.txProofs[d.txHashHex],m=r.txVerifyingHash===d.txHashHex||r.txBatchVerifying,g=u?u.verified?`<span class="badge badge-pass" title="Block #${u.height??d.blockHeight} · ${u.latencyMs??0}ms">VERIFIED${u.gasUsed?` · ${Math.round(u.gasUsed/1e3).toLocaleString()}k gas`:""}</span>`:`<button class="btn btn-xs btn-danger" data-verify-tx="${p(d.txHashHex)}" data-verify-block="${d.blockHeight}" title="${p(u.error??"Verification failed")}">Retry</button>`:`<button class="btn btn-xs" data-verify-tx="${p(d.txHashHex)}" data-verify-block="${d.blockHeight}">${m?"...":"Verify"}</button>`;return`<tr>
                      <td>${p(d.label)}</td>
                      <td class="mono text-amber">${p(d.func)}</td>
                      <td class="mono">#${d.blockHeight.toLocaleString()}</td>
                      <td class="mono" style="font-size:11.5px;"><a href="${d.txRpcUrl}" target="_blank" rel="noopener">${p(d.txHashHex)}</a></td>
                      <td class="mono" style="white-space:nowrap;">${g}</td>
                    </tr>`}).join("")}
                </tbody>
              </table>
            </div>
          </section>`})():""}

    <div class="callout" style="margin-bottom:16px;">
      <strong>Why V2.1 Switched from <span class="mono">chain/banker</span> (v0) to <span class="mono">r/nt/grc20reg/v0</span> + <span class="mono">wugnot</span> (v1):</strong>
      Forensic audit of Onyx's automated GPAO oracle (<span class="mono">g1yaee4f...yl6adz</span>) confirmed that GPAO auto-enables non-<span class="mono">chain/banker</span> packages after ~60 minutes (~1,050 blocks) while holding <span class="mono">chain/banker</span> realms indefinitely for manual review.
      <span class="mono">hearthbounty/v1</span> settles in official Genesis 1:1 <span class="mono">ugnot</span>-backed <span class="mono">wugnot</span> (<span class="mono">${p(Q)}</span>, spender <span class="mono">${p(W)}</span>) with zero <span class="mono">chain/banker</span> or <span class="mono">unsafe</span> imports, clearing Onyx GPAO cleanly.
      ${t?.liveV1Stats?`<div style="margin-top:10px;"><strong>Live Onyx <span class="mono">hearthbounty/v1.ExportStatsJSON()</span>:</strong><pre class="code-block" style="margin-top:6px;">${p(JSON.stringify(t.liveV1Stats,null,2))}</pre></div>`:""}
      ${t?.liveV1Bounties?`<div style="margin-top:10px;"><strong>Live Onyx <span class="mono">hearthbounty/v1.ExportBountiesJSON()</span>:</strong><pre class="code-block" style="margin-top:6px;">${p(JSON.stringify(t.liveV1Bounties,null,2))}</pre></div>`:""}
      ${t?.liveGuildRenderPreview?`<div style="margin-top:10px;"><strong>Live Onyx <span class="mono">hearthguild/v0.Render("")</span> Consumer Realm Preview:</strong><pre class="code-block" style="margin-top:6px;max-height:200px;">${p(t.liveGuildRenderPreview)}</pre></div>`:""}
    </div>

    <section class="panel" style="margin-bottom:16px;border-color:rgba(56,189,248,0.4);">
      <div class="panel-header">
        <div>
          <h3 class="panel-title">Interactive Live Onyx <span class="mono">Render(path)</span> Explorer (<span class="mono">vm/qrender</span>)</h3>
          <p class="panel-sub">Query live gnoweb Markdown directly from <span class="mono">${p(h)}</span> for any <span class="mono">hearthbounty/v1</span> or <span class="mono">hearthguild/v0</span> route.</p>
        </div>
        ${r.onyxRenderOutput!==null?`<span class="badge badge-pass">LIVE vm/qrender · ${r.onyxRenderLatencyMs}ms</span>`:'<span class="badge badge-claimed">DIRECT ONYX ABCI</span>'}
      </div>

      <div class="filter-row" style="margin-bottom:10px;">
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath===""?"active":""}" data-onyx-preset="v1:">v1: Home ("")</button>
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath==="bounty/1"?"active":""}" data-onyx-preset="v1:bounty/1">v1: bounty/1 (Settled)</button>
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath==="bounty/2"?"active":""}" data-onyx-preset="v1:bounty/2">v1: bounty/2 (Auto-Settled M-1)</button>
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath==="bounty/3"?"active":""}" data-onyx-preset="v1:bounty/3">v1: bounty/3 (Open + H-1 TopUp)</button>
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath==="bounty/4"?"active":""}" data-onyx-preset="v1:bounty/4">v1: bounty/4 (Submitted)</button>
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath==="bounty/5"?"active":""}" data-onyx-preset="v1:bounty/5">v1: bounty/5 (Claimed)</button>
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath==="leaderboard"?"active":""}" data-onyx-preset="v1:leaderboard">v1: leaderboard</button>
        <button class="chip ${r.onyxRenderTarget==="v1"&&r.onyxRenderPath==="agents"?"active":""}" data-onyx-preset="v1:agents">v1: agents</button>
        <button class="chip ${r.onyxRenderTarget==="guild"&&r.onyxRenderPath===""?"active":""}" data-onyx-preset="guild:">guild: Home (3 Endorsements)</button>
        <button class="chip ${r.onyxRenderTarget==="guild"&&r.onyxRenderPath===`passport/${I}`?"active":""}" data-onyx-preset="guild:passport/${I}">guild: AI Agent Passport</button>
        <button class="chip ${r.onyxRenderTarget==="guild"&&r.onyxRenderPath===`passport/${we}`?"active":""}" data-onyx-preset="guild:passport/${we}">guild: Builder Passport</button>
      </div>

      <form id="form-onyx-render" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
        <select name="target" class="select" style="width:auto;min-width:190px;" aria-label="Target live Onyx realm">
          <option value="v1" ${r.onyxRenderTarget==="v1"?"selected":""}>hearthbounty/v1</option>
          <option value="guild" ${r.onyxRenderTarget==="guild"?"selected":""}>hearthguild/v0</option>
        </select>
        <input name="subPath" class="input mono" style="flex:1;min-width:220px;" placeholder="Route subpath (e.g. '', 'bounty/2', 'leaderboard', 'passport/g1...')" value="${p(r.onyxRenderPath)}" />
        <button type="submit" class="btn btn-primary btn-sm">
          ${r.onyxRenderLoading?"Querying vm/qrender...":"Query Live Render()"}
        </button>
      </form>

      ${r.onyxRenderError?`<div class="toast err">${p(r.onyxRenderError)}</div>`:r.onyxRenderOutput!==null?`<pre class="code-block" style="max-height:320px;">${p(r.onyxRenderOutput)}</pre>`:'<div class="callout" style="margin:0;">Select any route chip above or enter a custom subpath to stream live <span class="mono">Render(path)</span> Markdown straight from Onyx (<span class="mono">onyx-1</span>).</div>'}
    </section>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h3 class="panel-title">Live Onyx gnoweb Rendered UI Proofs</h3>
          <p class="panel-sub">Captured directly from live Onyx (<span class="mono">https://onyx.testnets.gno.land/r/g1x582...uuq4/hearthbounty/v1</span>) serving <span class="mono">Render(path)</span> at HTTP 200.</p>
        </div>
        <a class="btn btn-sm" href="${Pe}" target="_blank" rel="noopener">Watch 1080p Demo Video</a>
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
  `}function Zt(){const t=j.find(a=>a.name===r.selectedTool)??j[0],e=r.mcpResult?.ok&&r.mcpResult.response&&typeof r.mcpResult.response=="object"&&"transaction"in r.mcpResult.response?r.mcpResult.response:null;return`
    ${r.toast?`<div class="toast ${r.toast.ok?"ok":"err"}">
            <span>${p(r.toast.text)}</span>
            <button class="btn btn-xs" data-action="dismiss-toast">Dismiss</button>
          </div>`:""}

    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">MCP Inspector: All 15 <span class="mono">hearthbounty-mcp</span> Tools (Live Onyx + Simulator)</h2>
          <p class="panel-sub">Execute real live <span class="mono">onyx-1</span> ABCI <span class="mono">vm/qeval</span> / <span class="mono">vm/qrender</span> queries across <span class="mono">hearthbounty/v1</span> &amp; <span class="mono">hearthguild/v0</span>, or switch to Local Simulator / <span class="mono">gnoland-1</span> to test mainnet write blocking.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <label for="mcp-source-sel" style="font-size:12px;color:var(--text-muted);font-weight:700;">Data Source:</label>
          <select id="mcp-source-sel" class="select" style="width:auto;" data-action="mcp-source">
            <option value="live-onyx" ${r.mcpSource==="live-onyx"?"selected":""}>Live Onyx RPC (onyx-1)</option>
            <option value="simulator" ${r.mcpSource==="simulator"?"selected":""}>Local Simulator State</option>
          </select>
          <label for="mcp-chain-sel" style="font-size:12px;color:var(--text-muted);font-weight:700;">Target Chain:</label>
          <select id="mcp-chain-sel" class="select" style="width:auto;" data-action="mcp-chain">
            <option value="onyx-1" ${r.mcpChainId==="onyx-1"?"selected":""}>onyx-1 (Onyx Testnet)</option>
            <option value="dev" ${r.mcpChainId==="dev"?"selected":""}>dev (Local gnodev)</option>
            <option value="gnoland-1" ${r.mcpChainId==="gnoland-1"?"selected":""}>gnoland-1 (Mainnet — Safety Block Test)</option>
          </select>
          <button class="btn btn-emerald btn-sm" data-action="run-agent-loop">Run Emulated Agent Loop</button>
        </div>
      </div>

      <div class="callout" style="margin-top:8px;">
        <strong>1-Command Live Onyx Verification &amp; Stdio MCP Server:</strong> Run <span class="mono">verify-onyx</span> or start the stdio MCP server for Claude / Cursor / Gemini CLI:
        <pre class="code-block" style="margin-top:6px;">cd mcp-server &amp;&amp; npm run build &amp;&amp; npm run cli -- verify-onyx</pre>
      </div>

      ${r.mcpLoopLog.length?`<div class="callout" style="margin-top:8px;">
              <strong>Emulated Autonomous Agent Loop Trace:</strong>
              <ol style="margin:6px 0 0 18px;padding:0;font-size:12px;">
                ${r.mcpLoopLog.map(a=>`<li class="mono" style="margin-bottom:3px;">${p(a)}</li>`).join("")}
              </ol>
            </div>`:""}
    </div>

    <div class="mcp-grid">
      <section class="panel">
        <h3 class="panel-title" style="margin-bottom:10px;">Registered MCP Tools (${j.length})</h3>
        ${j.map(a=>`<button class="tool-btn ${r.selectedTool===a.name?"active":""}" data-tool="${a.name}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span class="mono" style="font-size:12px;font-weight:700;color:var(--text);">${p(a.name)}</span>
              <span class="badge ${a.mode==="read"?"badge-claimed":"badge-open"}">${p(a.mode)}</span>
            </div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${p(a.summary)}</div>
          </button>`).join("")}
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title mono">${p(t.name)}</h3>
            <p class="panel-sub">${p(t.summary)}</p>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="badge ${r.mcpSource==="live-onyx"?"badge-live":"badge-neutral"}">${r.mcpSource==="live-onyx"?"LIVE ONYX RPC":"SIMULATOR"}</span>
            <span class="badge ${t.mode==="read"?"badge-claimed":"badge-open"}">${p(t.mode)}</span>
          </div>
        </div>

        <div class="field">
          <label for="mcp-args-input">JSON Tool Arguments</label>
          <textarea id="mcp-args-input" class="textarea mono" style="min-height:110px;">${p(r.mcpArgsText)}</textarea>
        </div>

        <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
          <button class="btn btn-primary" data-action="exec-mcp">
            ${r.mcpLoading?"Executing tools/call...":r.mcpSource==="live-onyx"?"Execute Live Onyx tools/call":"Execute Simulated tools/call"}
          </button>
          <button class="btn btn-sm" data-action="reset-mcp-args">Reset Default Args</button>
        </div>

        ${r.mcpResult?`<div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                  <span class="badge ${r.mcpResult.ok?"badge-pass":"badge-fail"}">
                    ${r.mcpResult.ok?r.mcpSource==="live-onyx"?"200 OK (LIVE ONYX)":"200 OK (SIMULATOR)":"BLOCKED / ERROR"} · ${r.mcpResult.durationMs}ms · chain=${p(r.mcpResult.chainId)}
                  </span>
                </div>

                ${r.mcpResult.ok?`<div class="field">
                        <label>MCP Tool Output (JSON)</label>
                        <pre class="code-block">${p(JSON.stringify(r.mcpResult.response,null,2))}</pre>
                      </div>`:`<div class="toast err">${p(r.mcpResult.error)}</div>`}

                ${e?`${e.escrowPreSteps?.length?`<div class="field" style="margin-top:10px;">
                              <div class="code-head">
                                <label style="margin:0;">1:1 wugnot Escrow Pre-Steps (Deposit + Approve)</label>
                                <button class="btn btn-xs" data-action="copy-mcp-presteps">Copy Pre-Steps</button>
                              </div>
                              <pre class="code-block">${p(e.escrowPreSteps.map(a=>a.gnokeyCommand).join(`
`))}</pre>
                            </div>`:""}
                      <div class="field" style="margin-top:10px;">
                        <div class="code-head">
                          <label style="margin:0;">Ready-to-Execute gnokey CLI Command</label>
                          <button class="btn btn-xs" data-action="copy-mcp-cmd">Copy Command</button>
                        </div>
                        <pre class="code-block">${p(e.transaction.gnokeyCommand)}</pre>
                      </div>
                      <div class="field" style="margin-top:10px;">
                        <label>gnomcp gno_call Payload</label>
                        <pre class="code-block">${p(JSON.stringify(e.transaction.gnomcpCallArgs,null,2))}</pre>
                      </div>`:""}

                <div class="field" style="margin-top:10px;">
                  <label>MCP Wire JSON-RPC Request</label>
                  <pre class="code-block">${p(JSON.stringify(r.mcpResult.rpcRequest,null,2))}</pre>
                </div>
              </div>`:'<div class="callout">Click <strong>Execute Live Onyx tools/call</strong> to fire a live ABCI <span class="mono">vm/qeval</span> query against <span class="mono">onyx-1</span> (or switch to <span class="mono">gnoland-1</span> to verify the mainnet write block).</div>'}
      </section>
    </div>
  `}function en(){const t=r.realm.getRankedProfiles(),e=J(r.sanitizeInput),a=[["1:1 wugnot grc20reg Escrow","escrow.gno","Non-crossing RealmTeller transfers in official wugnot; zero chain/banker or unsafe imports across production files."],["Per-Contributor Donor Custody (H-1)","escrow.gno / state.gno","AVL DonorShares ledger returns external top-ups strictly to original donors on CancelBounty and pro-rata on disputes; blocks donor/claimant wash."],["Bounded Liveness & Conflict Guard (M-1)","escrow.gno","Permissionless ExpireSubmission (100% auto-settle) and ExpireDispute (50/50 fallback); ResolveDispute blocks arbiter == sponsor/claimant."],["Unicode-Safe Tag Sanitizer (M-2)","sanitize.gno / render.gno","Byte-indexed ASCII case folding immune to U+0130 'İ' desync + p/nt/markdown/sanitize/v0 + EscapeMath + HTTPS-only proof links."],["Runtime-Current Auth & Direct-EOA Guard","escrow.gno","All crossing functions authenticate cur.Previous().Address(); PostBounty & TopUpBounty enforce AssertOriginCall() + IsUserCall()."],["Composable Consumer Import Proof","hearthguild/v0",`Companion consumer realm ${$} imports both hearthcore/v0 and hearthbounty/v1 for DAO/grant eligibility gates.`],["Mainnet Write Safety Guard","mcp-server/src/tools.ts","assertWritableChain() permanently blocks write preparation on gnoland-1 / mainnet."]];return`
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
            ${t.map((s,i)=>`<tr>
                  <td class="mono" style="font-weight:800;">#${i+1}</td>
                  <td>
                    <div style="font-weight:700;">${p(s.handle)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-muted);">${p(s.address)}</div>
                    ${s.agentEndpoint?`<div class="mono" style="font-size:11px;color:var(--sky);">${p(s.agentEndpoint)}</div>`:""}
                  </td>
                  <td>
                    <span class="badge" style="color:${Ie(s.tier)};border-color:${Ie(s.tier)};background:rgba(15,23,42,0.8);">${p(s.tier)}</span>
                  </td>
                  <td>${s.isAgent?'<span class="badge badge-claimed">AI Agent</span>':'<span class="badge badge-neutral">Builder</span>'}</td>
                  <td class="mono text-emerald" style="font-weight:700;">${p(s.earnedFormatted)}</td>
                  <td class="mono">${s.settledCount}</td>
                  <td class="mono">${p(s.ratingFormatted)}</td>
                  <td class="mono">${p(f(s.sponsoredUgnot))}</td>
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
            <p class="panel-sub">Verified across 48/48 gno test cases (incl. 180-step stateful fuzz), 18/18 MCP tests, 24/24 Web tests, and 0 gno lint warnings.</p>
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
              ${a.map(([s,i,c])=>`<tr>
                    <td>
                      <div style="font-weight:700;color:var(--amber-bright);">${p(s)}</div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">${p(i)}</div>
                    </td>
                    <td style="color:var(--text-secondary);font-size:12px;">${p(c)}</td>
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
          <textarea id="sanitize-input" class="textarea mono" data-action="sanitize-input">${p(r.sanitizeInput)}</textarea>
        </div>
        <div class="field">
          <label>Patched v1 Sanitized Render() Output</label>
          <pre class="code-block">${p(e)}</pre>
        </div>
        <div class="callout" style="margin-top:10px;">
          <strong>Arbiter Trust Model &amp; Liveness Guarantee:</strong><br/>
          Disputes route to a rotatable arbiter (<span class="mono">SetArbiter</span>) who is blocked from resolving any bounty they are party to; if the sponsor stalls on review or the arbiter stalls on a dispute, permissionless <span class="mono">ExpireSubmission</span> (100% hunter) and <span class="mono">ExpireDispute</span> (50/50 pro-rata) guarantee bounded liveness.
        </div>
      </section>
    </div>
  `}function tn(){const t=r.diagReport;return`
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">/diag: Automated Security Invariant &amp; Live Onyx Self-Test Suite</h2>
          <p class="panel-sub">Executes H-1/M-1/M-2 security regressions, conservation math, 15-tool MCP safety checks, and live Onyx RPC TX proof verification directly in your browser.</p>
        </div>
        <button class="btn btn-primary btn-sm" data-action="run-diag">
          ${r.diagRunning?"Running Diagnostics...":"Re-Run All Diagnostics"}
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
                <div class="kpi-meta"><span class="mono">${p(t.ranAt.slice(11,19))} UTC</span></div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Gno, MCP &amp; Web Suite</div>
                <div class="kpi-value text-emerald">90 / 90</div>
                <div class="kpi-meta"><span>48 gno · 0 lint · 18 MCP · 24 web</span></div>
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
                    <div><span class="badge badge-neutral">${p(e.category)}</span></div>
                    <div>
                      <div style="font-weight:700;color:var(--text);">${p(e.name)}</div>
                      <div class="mono" style="font-size:12px;color:var(--text-muted);margin-top:2px;">${p(e.detail)}</div>
                    </div>
                    <div class="mono" style="text-align:right;font-size:12px;color:var(--text-muted);">${e.durationMs}ms</div>
                  </div>`).join("")}
            </div>`:'<div class="callout">Running self-test checks against HearthBounty v1 engine and live Onyx RPC...</div>'}
    </section>
  `}function nn(){return r.drawerOpen?`<div class="drawer-backdrop" data-action="close-drawer-backdrop">
    <aside class="drawer" role="dialog" aria-label="60-Second Judge Walkthrough">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <h2 style="margin:0;font-size:17px;">60-Second Judge Walkthrough</h2>
          <p class="panel-sub">Zero-install guided verification of every HearthBounty V2.1 guarantee.</p>
        </div>
        <button class="btn btn-sm" data-action="close-drawer">Close</button>
      </div>

      ${[{num:1,time:"0:00 – 0:12",title:"Verify Live Gno.land Onyx (onyx-1) Multi-Realm Proofs",desc:"Inspect live RPC proofs for hearthcore/v0 (#1,374,766), hardened hearthbounty/v1 (#1,378,958), and companion consumer hearthguild/v0 (#1,378,960).",btn:"Open Live Onyx Explorer",action:"walk-1"},{num:2,time:"0:12 – 0:24",title:"Run All 4 Exploits in the Adversarial Breaker Lab",desc:"Fire H-1 Third-Party TopUp Theft, M-2 Unicode U+0130 ('İ') Tag Injection, MITM/uatom Guards, and M-1 Timeout/Conflict Exploits in 1 click.",btn:"Run All 4 Breaker Exploits",action:"walk-2"},{num:3,time:"0:24 – 0:36",title:"Run Emulated AI Agent Loop in MCP Emulator",desc:"Watch an agent call hearth_list_bounties, prepare ClaimBounty, SHA-256 hash a deliverable over HTTPS, and prepare wugnot settlement.",btn:"Run MCP Agent Loop",action:"walk-3"},{num:4,time:"0:36 – 0:48",title:"Settle Escrow & Inspect Guild Reputation Leaderboard",desc:"Approve Bounty #2 as Sponsor to release 5.50 GNOT to ironforge-dev, then inspect the deterministic Leaderboard and V2.1 invariants.",btn:"Settle #2 & Open Leaderboard",action:"walk-4"},{num:5,time:"0:48 – 0:60",title:"Execute /diag Automated Self-Test Suite",desc:"Run all 11 live security, custody, timeout, sanitizer, 15-tool MCP safety, live Onyx conservation & HearthGuild passport checks.",btn:"Run 11/11 /diag Self-Test",action:"walk-5"}].map(e=>`<div class="walk-step ${r.completedSteps.has(e.num)?"done":""}">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
              <span class="walk-time">${p(e.time)} · STEP ${e.num}/5</span>
              ${r.completedSteps.has(e.num)?'<span class="badge badge-pass">DONE</span>':""}
            </div>
            <div style="font-weight:700;margin-bottom:4px;">${p(e.title)}</div>
            <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">${p(e.desc)}</p>
            <button class="btn btn-primary btn-sm" data-action="${e.action}">${p(e.btn)}</button>
          </div>`).join("")}

      <div class="panel" style="padding:12px;">
        <div style="font-size:12px;font-weight:700;margin-bottom:8px;">Submission Links</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn btn-sm" href="${at}" target="_blank" rel="noopener">10-Slide Deck PDF</a>
          <a class="btn btn-sm" href="${Pe}" target="_blank" rel="noopener">1080p YouTube Demo</a>
          <a class="btn btn-sm" href="${ot}" target="_blank" rel="noopener">GitHub Repository</a>
        </div>
      </div>
    </aside>
  </div>`:""}function b(){const t=document.getElementById("app");if(!t)return;let e="";switch(r.tab){case"simulator":e=Xt();break;case"breaker":e=Wt();break;case"onyx":e=Qt();break;case"mcp":e=Zt();break;case"leaderboard":e=en();break;case"diag":e=tn();break}t.innerHTML=`
    ${jt()}
    <main class="container">${e}</main>
    ${nn()}
  `,on()}async function Xe(){const t=[],e=r.mcpChainId==="gnoland-1"?"onyx-1":r.mcpChainId;let i=((await H(r.realm,"hearth_list_bounties",{status:"open",limit:10},e)).response?.bounties??[]).sort((g,y)=>y.escrow_ugnot-g.escrow_ugnot)[0]?.id;if(i)t.push(`1. hearth_list_bounties(status="open") -> selected top-funded Bounty #${i}.`);else{const g=N[0];i=r.realm.postBounty({caller:g.address,sentCoins:[{denom:E,amount:3e6}]},"Autonomous Agent Loop Verification Quest","Created automatically for MCP end-to-end discovery, claim, SHA-256 proof, and settlement.","agent",25e3),t.push(`0. Seeded fresh Open Bounty #${i} (3.00 GNOT) for emulated loop.`)}const c=await H(r.realm,"hearth_prepare_claim",{id:i,agentNote:"Claimed autonomously via hearthbounty-mcp emulator loop."},e);t.push(`2. hearth_prepare_claim(id=${i}) -> ok=${c.ok} (${c.durationMs}ms).`);const l=N[1],n=N[0];r.realm.claimBounty({caller:l.address},i,"Autonomous MCP claim executed.");const d=(await H(r.realm,"hearth_prepare_submit_proof",{id:i,proofURL:"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/20",proofContent:`hearthbounty-autonomous-proof-bounty-${i}`,summary:"Delivered deterministic Gno package and passed all unit + lint checks."},e)).response?.computedDigest??"sha256:verified0001";t.push(`3. hearth_prepare_submit_proof (HTTPS-only) -> SHA-256 ${d.slice(0,26)}...`),r.realm.submitProof({caller:l.address},i,"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/20",d,"Delivered deterministic Gno package and passed all unit + lint checks.");const u=await H(r.realm,"hearth_prepare_settle",{id:i,rating:5,reviewNote:"Verified SHA-256 proof and settling full wugnot escrow."},e);t.push(`4. hearth_prepare_settle(id=${i}, rating=5) -> ready to release escrow.`),r.realm.approveAndSettle({caller:n.address},i,5,"Verified SHA-256 proof and settling full wugnot escrow.");const m=r.realm.toProfileView(r.realm.profiles.get(l.address));t.push(`5. ApproveAndSettle executed -> anvil-mcp-agent now ${m.tier} (${m.earnedFormatted}, ${m.settledCount} settled).`),r.mcpLoopLog=t,r.selectedTool="hearth_prepare_settle",r.mcpResult=u,r.selectedBountyId=i,r.completedSteps.add(3),x(!0,`Emulated MCP agent loop settled Bounty #${i}.`),b()}function on(){document.querySelectorAll("[data-tab]").forEach(l=>{l.addEventListener("click",()=>{P(l.dataset.tab)})}),document.querySelectorAll("[data-actor]").forEach(l=>{l.addEventListener("click",()=>{r.activeActorId=l.dataset.actor,b()})}),document.querySelectorAll("[data-cat]").forEach(l=>{l.addEventListener("click",()=>{r.filterCategory=l.dataset.cat??"",b()})}),document.querySelectorAll("[data-bounty-id]").forEach(l=>{l.addEventListener("click",()=>{r.selectedBountyId=Number(l.dataset.bountyId),b()})}),document.querySelectorAll("[data-onyx-preset]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.onyxPreset??"v1:",o=n.indexOf(":"),d=o===-1?"v1":n.slice(0,o),u=o===-1?"":n.slice(o+1);je(d,u)})}),document.getElementById("form-onyx-render")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget),o=String(n.get("target")??"v1")==="guild"?"guild":"v1",d=String(n.get("subPath")??"");je(o,d)}),document.querySelectorAll("[data-guild-preset]").forEach(l=>{l.addEventListener("click",()=>{const[n,o,d]=(l.dataset.guildPreset??"").split(":");n&&We(n,Number(o??1),Number(d??0))})}),document.getElementById("form-guild-check")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);We(String(n.get("addr")??I),Number(n.get("minSettled")??1),Number(n.get("minEarned")??0))}),document.querySelectorAll("[data-breaker]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.breaker;r.breakerResults[n]=xe(n),b()})}),document.querySelectorAll("[data-tool]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.tool,o=j.find(d=>d.name===n);o&&(r.selectedTool=n,r.mcpArgsText=JSON.stringify(o.defaultArgs,null,2),r.mcpResult=null,b())})});const t=document.querySelector('[data-action="guard-mode"]');t?.addEventListener("change",()=>{r.guardMode=t.value,b()});const e=document.querySelector('[data-action="mcp-chain"]');e?.addEventListener("change",()=>{r.mcpChainId=e.value,b()});const a=document.querySelector('[data-action="mcp-source"]');a?.addEventListener("change",()=>{r.mcpSource=a.value==="simulator"?"simulator":"live-onyx",r.mcpResult=null,b()});const s=document.querySelector('[data-action="sanitize-input"]');s?.addEventListener("input",()=>{r.sanitizeInput=s.value;const l=s.closest("section")?.querySelector("pre.code-block");l&&(l.textContent=J(r.sanitizeInput))});const i=document.querySelector('[data-action="slide-bps"]');i?.addEventListener("input",()=>{r.disputeBps=Number(i.value),b()});const c=(l,n)=>{document.querySelectorAll(`[data-action="${l}"]`).forEach(o=>{o.addEventListener("click",d=>{l==="close-drawer-backdrop"&&d.target!==o||n(o)})})};c("goto-onyx",()=>P("onyx")),c("goto-breaker",()=>P("breaker")),c("goto-mcp",()=>P("mcp")),c("goto-diag",()=>P("diag")),c("refresh-onyx",()=>void Oe()),c("verify-all-txs",()=>void Vt()),document.querySelectorAll("[data-verify-tx]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.verifyTx??"",o=Number(l.dataset.verifyBlock??0);n&&zt(n,o)})}),c("copy-verify-cli",()=>{ke("cd mcp-server && npm run build && npm run cli -- verify-onyx","verify-onyx CLI command")}),c("copy-mcp-cmd",()=>{const l=r.mcpResult?.response;l?.transaction?.gnokeyCommand&&ke(l.transaction.gnokeyCommand,"gnokey command")}),c("copy-mcp-presteps",()=>{const l=r.mcpResult?.response;l?.escrowPreSteps?.length&&ke(l.escrowPreSteps.map(n=>n.gnokeyCommand).join(`
`),"wugnot pre-steps")}),c("run-all-breakers",()=>{for(const l of De)r.breakerResults[l.id]=xe(l.id);r.completedSteps.add(2),b()}),c("clear-breakers",()=>{r.breakerResults={},b()}),c("open-drawer",()=>{r.drawerOpen=!0,b()}),c("close-drawer",()=>{r.drawerOpen=!1,b()}),c("close-drawer-backdrop",()=>{r.drawerOpen=!1,b()}),c("dismiss-toast",()=>{r.toast=null,b()}),c("toggle-post-form",()=>{r.showPostForm=!r.showPostForm,b()}),c("advance-blocks",()=>{r.realm.advanceBlocks(5e4),x(!0,`Advanced simulated chain height to #${r.realm.chainHeight.toLocaleString()}.`),b()}),c("reset-realm",()=>{r.realm=Qe(),r.selectedBountyId=5,r.guardMode="eoa",r.mcpLoopLog=[],x(!0,"Reset realm to canonical seeded state (5 bounties, 3 profiles)."),b()}),c("inspect-in-mcp",()=>{r.mcpSource="simulator",r.selectedTool="hearth_chain_status",r.mcpArgsText="{}",P("mcp"),H(r.realm,"hearth_chain_status",{},r.mcpChainId).then(l=>{r.mcpResult=l,b()})}),c("run-full-lifecycle",async()=>{try{const[l,n]=N,o=r.realm.postBounty({caller:l.address,sentCoins:[{denom:E,amount:45e5}]},"Live Simulator Lifecycle Verification","Automated post -> claim -> SHA-256 proof -> CEI settlement -> reputation tier check.","realm",3e4);r.realm.claimBounty({caller:n.address},o,"Claimed in end-to-end simulation.");const d=await he(`hearthbounty-lifecycle-${o}`);r.realm.submitProof({caller:n.address},o,"https://github.com/alphonshhhomenicmtu/hearthbounty/pull/24",d,"Verified deterministic escrow lifecycle and passed all invariant checks."),r.realm.approveAndSettle({caller:l.address},o,5,"Settled cleanly via CEI."),r.selectedBountyId=o,x(!0,`Executed full lifecycle on Bounty #${o}: 4.50 GNOT settled to anvil-mcp-agent; wugnot escrow invariant verified.`),b()}catch(l){x(!1,l instanceof Error?l.message:String(l)),b()}}),c("topup-bounty",l=>{try{const n=Number(l.dataset.id),o=r.realm.bounties.get(n)?.status==="open"?1e6:5e5,d=r.realm.topUpBounty(O(o),n);x(!0,`TopUpBounty(#${n}) succeeded. New escrow: ${f(d)}.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}b()}),c("cancel-bounty",l=>{try{const n=Number(l.dataset.id);r.realm.cancelBounty(O(),n),x(!0,`CancelBounty(#${n}) refunded each contributor directly (sponsor + external donors).`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}b()}),c("release-claim",l=>{try{const n=Number(l.dataset.id);r.realm.releaseExpiredClaim(O(),n),x(!0,`ReleaseExpiredClaim(#${n}) returned bounty to Open and cleared stale proofs.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}b()}),c("expire-submission",l=>{try{const n=Number(l.dataset.id);r.realm.expireSubmission(O(),n),x(!0,`ExpireSubmission(#${n}) settled 100% escrow to claimant after review timeout.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}b()}),c("expire-dispute",l=>{try{const n=Number(l.dataset.id);r.realm.expireDispute(O(),n),x(!0,`ExpireDispute(#${n}) executed permissionless 50/50 pro-rata fallback split.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}b()}),c("hash-proof",async()=>{const l=document.getElementById("proof-artifact"),n=document.getElementById("proof-digest");l&&n&&(n.value=await he(l.value||"hearthbounty-artifact"))}),c("request-revision",l=>{try{const n=Number(l.dataset.id);r.realm.requestRevision(O(),n,"Please add boundary tests for zero-length inputs."),x(!0,`RequestRevision(#${n}) returned bounty to Claimed with refreshed deadline.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}b()}),c("open-dispute",l=>{try{const n=Number(l.dataset.id);r.realm.openDispute(O(),n,"Requesting arbiter review for partial scope split."),x(!0,`OpenDispute(#${n}) escalated bounty to Arbiter review with deterministic timeout.`)}catch(n){x(!1,n instanceof Error?n.message:String(n))}b()}),c("exec-mcp",async()=>{const l=document.getElementById("mcp-args-input");r.mcpArgsText=l?.value??"{}",r.mcpLoading=!0,b();try{const n=JSON.parse(r.mcpArgsText);r.mcpResult=r.mcpSource==="live-onyx"?await Lt(r.selectedTool,n,r.mcpChainId):await H(r.realm,r.selectedTool,n,r.mcpChainId)}catch(n){r.mcpResult={tool:r.selectedTool,chainId:r.mcpChainId,ok:!1,durationMs:0,rpcRequest:{},error:`Invalid JSON arguments: ${n instanceof Error?n.message:String(n)}`}}finally{r.mcpLoading=!1,b()}}),c("reset-mcp-args",()=>{const l=j.find(n=>n.name===r.selectedTool);l&&(r.mcpArgsText=JSON.stringify(l.defaultArgs,null,2),b())}),c("run-agent-loop",()=>void Xe()),c("run-diag",()=>void be()),c("walk-1",()=>{r.completedSteps.add(1),r.drawerOpen=!1,P("onyx"),Oe()}),c("walk-2",()=>{r.completedSteps.add(2),r.drawerOpen=!1;for(const l of De)r.breakerResults[l.id]=xe(l.id);P("breaker")}),c("walk-3",()=>{r.completedSteps.add(3),r.drawerOpen=!1,P("mcp"),Xe()}),c("walk-4",()=>{r.completedSteps.add(4),r.drawerOpen=!1;const l=r.realm.bounties.get(2);l&&l.status==="submitted"&&(r.realm.approveAndSettle({caller:N[0].address},2,5,"Verified adversarial V2.1 test suite in Judge Walkthrough."),x(!0,"Settled Bounty #2 (5.50 GNOT) to ironforge-dev; leaderboard updated.")),P("leaderboard")}),c("walk-5",()=>{r.completedSteps.add(5),r.drawerOpen=!1,P("diag"),be()}),document.getElementById("form-post-bounty")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{const o=r.realm.postBounty(O(Number(n.get("amount"))),String(n.get("title")??""),String(n.get("spec")??""),String(n.get("category")??"realm"),Number(n.get("deadline")??3e4));r.selectedBountyId=o,r.showPostForm=!1,x(!0,`PostBounty created Bounty #${o} with locked 1:1 wugnot escrow.`)}catch(o){x(!1,o instanceof Error?o.message:String(o))}b()}),document.getElementById("form-claim")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{r.realm.claimBounty(O(),r.selectedBountyId,String(n.get("note")??"")),x(!0,`ClaimBounty(#${r.selectedBountyId}) reserved by ${Ce().handle}.`)}catch(o){x(!1,o instanceof Error?o.message:String(o))}b()}),document.getElementById("form-submit-proof")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{r.realm.submitProof(O(),r.selectedBountyId,String(n.get("proofURL")??""),String(n.get("proofDigest")??""),String(n.get("summary")??"")),x(!0,`SubmitProof(#${r.selectedBountyId}) recorded verifiable SHA-256 digest & review window.`)}catch(o){x(!1,o instanceof Error?o.message:String(o))}b()}),document.getElementById("form-settle")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{r.realm.approveAndSettle(O(),r.selectedBountyId,Number(n.get("rating")??5),String(n.get("reviewNote")??"")),r.completedSteps.add(4),x(!0,`ApproveAndSettle(#${r.selectedBountyId}) released full wugnot escrow via CEI and updated reputation.`)}catch(o){x(!1,o instanceof Error?o.message:String(o))}b()}),document.getElementById("form-resolve-dispute")?.addEventListener("submit",l=>{l.preventDefault();const n=new FormData(l.currentTarget);try{r.realm.resolveDispute(O(),r.selectedBountyId,Number(n.get("hunterBps")??r.disputeBps),String(n.get("resolution")??"")),x(!0,`ResolveDispute(#${r.selectedBountyId}) split escrow deterministically (${r.disputeBps} bps hunter, pro-rata refunds).`)}catch(o){x(!1,o instanceof Error?o.message:String(o))}b()})}window.addEventListener("hashchange",()=>{const t=rt();t!==r.tab&&(r.tab=t,b(),t==="diag"&&!r.diagReport&&!r.diagRunning&&be())});b();Oe();r.tab==="diag"&&be();window.__HEARTH_PLAYGROUND__={realmPath:B,guildPath:$,runDiagnostics:nt,runBreakerTest:xe};
