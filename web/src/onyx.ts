/**
 * Live Gno.land Onyx (onyx-1) RPC & On-Chain Proof Verifier.
 * Speaks native Tendermint/TM2 ABCI JSON-RPC directly from the browser
 * (rpc.onyx.testnets.gno.land serves Access-Control-Allow-Origin: *).
 */

import {
  CORE_PKG_PATH,
  DEPLOYER_NAMESPACE,
  GUILD_PKG_PATH,
  LEGACY_V0_PKG_PATH,
  REALM_ESCROW_ADDRESS,
  REALM_PKG_PATH,
} from "./engine.js";

export const ONYX_RPC_URL = "https://rpc.onyx.testnets.gno.land:443";
export const ONYX_GNOWEB_URL = "https://onyx.testnets.gno.land";
export const ONYX_CHAIN_ID = "onyx-1";
export const ONYX_AGENT_ADDR = "g1ynlurnj04nwdk9g9e5tgn2t7c2v3v2zra7rrv8";
export const ONYX_BUILDER_ADDR = "g1t6eg5h2mr32n3qgc2m4qp7w8cm0qr44nfzw43m";

export interface DeploymentArtifactSpec {
  id: "core" | "v1" | "guild" | "v0_legacy";
  label: string;
  kind: string;
  pkgPath: string;
  gnowebUrl: string;
  expectedBlockHeight: number;
  expectedGasUsed: number;
  txHashBase64: string;
  txHashHex: string;
  txRpcUrl: string;
  note: string;
  legacy?: boolean;
}

export interface SeededTxSpec {
  label: string;
  func: string;
  blockHeight: number;
  txHashHex: string;
  txRpcUrl: string;
}

export const ONYX_ARTIFACTS: DeploymentArtifactSpec[] = [
  {
    id: "core",
    label: "hearthcore/v0",
    kind: "Pure Package (/p/)",
    pkgPath: CORE_PKG_PATH,
    gnowebUrl: `${ONYX_GNOWEB_URL}/p/${DEPLOYER_NAMESPACE}/hearthcore/v0`,
    expectedBlockHeight: 1_374_766,
    expectedGasUsed: 33_928_050,
    txHashBase64: "VLLOf6ww1xr4Dw+UgYcF2Mls1Y2QBP2aDsXfgy2hyxo=",
    txHashHex: "0x54B2CE7FAC30D71AF80F0F94818705D8C96CD58D9004FD9A0EC5DF832DA1CB1A",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x54B2CE7FAC30D71AF80F0F94818705D8C96CD58D9004FD9A0EC5DF832DA1CB1A`,
    note: "Stateless integer split math, tier engine, RFC-8259 JSON builder, and deterministic p/nt/svg/v0 charts.",
  },
  {
    id: "v1",
    label: "hearthbounty/v1",
    kind: "Hardened Escrow Realm (/r/)",
    pkgPath: REALM_PKG_PATH,
    gnowebUrl: `${ONYX_GNOWEB_URL}/r/${DEPLOYER_NAMESPACE}/hearthbounty/v1`,
    expectedBlockHeight: 1_378_958,
    expectedGasUsed: 126_117_131,
    txHashBase64: "6nxEN7Y1zA36gpW5sf132RE7ASyobn4KTlJZcjy1LPw=",
    txHashHex: "0xEA7C4437B635CC0DFA8295B9B1FD77D9113B012CA86E7E0A4E5259723CB52CFC",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xEA7C4437B635CC0DFA8295B9B1FD77D9113B012CA86E7E0A4E5259723CB52CFC`,
    note: "V2.1 production realm: 1:1 wugnot grc20reg escrow (zero chain/banker), H-1 per-donor custody, M-1 review/dispute timeouts, M-2 Unicode-safe sanitizer.",
  },
  {
    id: "guild",
    label: "hearthguild/v0",
    kind: "Companion Consumer Realm (/r/)",
    pkgPath: GUILD_PKG_PATH,
    gnowebUrl: `${ONYX_GNOWEB_URL}/r/${DEPLOYER_NAMESPACE}/hearthguild/v0`,
    expectedBlockHeight: 1_378_960,
    expectedGasUsed: 17_437_231,
    txHashBase64: "v/aJvEmlmvVsyFosn7DHsO1E8iQoaqhpFrN1IWvUx18=",
    txHashHex: "0xBFF689BC49A59AF56CC85A2C9FB0C7B0ED44F224286AA86916B375216BD4C75F",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xBFF689BC49A59AF56CC85A2C9FB0C7B0ED44F224286AA86916B375216BD4C75F`,
    note: "Composable builder passport & peer endorsement realm importing both hearthcore/v0 and hearthbounty/v1.",
  },
  {
    id: "v0_legacy",
    label: "hearthbounty/v0 (Legacy)",
    kind: "Superseded Prototype (/r/)",
    pkgPath: LEGACY_V0_PKG_PATH,
    gnowebUrl: `${ONYX_GNOWEB_URL}/r/${DEPLOYER_NAMESPACE}/hearthbounty/v0`,
    expectedBlockHeight: 1_374_813,
    expectedGasUsed: 94_047_145,
    txHashBase64: "uyaie8SBIqyLYrtwzYFdYjtRbPkztxVhV9FiVR6NC8U=",
    txHashHex: "0xBB26A27BC48122AC8B62BB70CD815D623B516CF933B7156157D162551E8D0BC5",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xBB26A27BC48122AC8B62BB70CD815D623B516CF933B7156157D162551E8D0BC5`,
    note: "Superseded by hearthbounty/v1. Initially held inert by automated GPAO due to chain/banker; hearthbounty/v1 replaces it with 1:1 wugnot escrow and H-1/M-1/M-2 security hardening.",
    legacy: true,
  },
];

// Confirmed live Onyx (onyx-1) transactions against Genesis wugnot and live hearthbounty/v1.
export const ONYX_SEEDED_TXS: SeededTxSpec[] = [
  {
    label: "1. Wrap 10.00 GNOT into Genesis wugnot",
    func: "wugnot.Deposit",
    blockHeight: 1_379_191,
    txHashHex: "0x102266AD74577A10CD9A4A7AF622D596FA37D77E54DAE1BE957FD0448594D403",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x102266AD74577A10CD9A4A7AF622D596FA37D77E54DAE1BE957FD0448594D403`,
  },
  {
    label: "2. Approve hearthbounty/v1 escrow spender",
    func: "wugnot.Approve",
    blockHeight: 1_379_193,
    txHashHex: "0x85D97BB7F76B0DD6F3F6321AB8D1825B8E7310F427243EFE4A34EC972CBC5A63",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x85D97BB7F76B0DD6F3F6321AB8D1825B8E7310F427243EFE4A34EC972CBC5A63`,
  },
  {
    label: "3. Register sponsor profile (tavern-keeper)",
    func: "RegisterProfile",
    blockHeight: 1_380_051,
    txHashHex: "0xF89F4B56F4D0B269E8F925446A8D03D63D8EB7E53A0F18217180BD4BFD0504CA",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xF89F4B56F4D0B269E8F925446A8D03D63D8EB7E53A0F18217180BD4BFD0504CA`,
  },
  {
    label: "4. Register AI agent profile (anvil-onyx-agent)",
    func: "RegisterProfile",
    blockHeight: 1_380_053,
    txHashHex: "0xAA36855F276B94A086B3FCF3A7A51DE73CA96D54D590188B18271B8913D403E2",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xAA36855F276B94A086B3FCF3A7A51DE73CA96D54D590188B18271B8913D403E2`,
  },
  {
    label: "5. Post Bounty #1 (2.00 GNOT · Core Realm)",
    func: "PostBounty",
    blockHeight: 1_380_073,
    txHashHex: "0xCCE5FF6BD22AA0829F9C07CB1BE1F6F0492C18B0863327FFC3DDD1BB4FE01085",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xCCE5FF6BD22AA0829F9C07CB1BE1F6F0492C18B0863327FFC3DDD1BB4FE01085`,
  },
  {
    label: "6. Claim Bounty #1 (anvil-onyx-agent)",
    func: "ClaimBounty",
    blockHeight: 1_380_075,
    txHashHex: "0x66AE74C793D1BD0D05E4A64B7EB5E6939B1F2A2A15039C67EBFA3C5AF8F58E5D",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x66AE74C793D1BD0D05E4A64B7EB5E6939B1F2A2A15039C67EBFA3C5AF8F58E5D`,
  },
  {
    label: "7. Submit HTTPS + SHA-256 Proof #1",
    func: "SubmitProof",
    blockHeight: 1_380_077,
    txHashHex: "0xEE156C2C0A62AB613111A9A9A82E1DBA259977C8B754FD9F3C6CC221BDF7F39B",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xEE156C2C0A62AB613111A9A9A82E1DBA259977C8B754FD9F3C6CC221BDF7F39B`,
  },
  {
    label: "8. Approve & Settle Bounty #1 (2.00 GNOT, 5/5)",
    func: "ApproveAndSettle",
    blockHeight: 1_380_079,
    txHashHex: "0xE9FC6F60D756D81A660E0FD19DBF5425B0926290B10FC240ADB88F603EB0E965",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xE9FC6F60D756D81A660E0FD19DBF5425B0926290B10FC240ADB88F603EB0E965`,
  },
  {
    label: "9. Post Bounty #2 (3.50 GNOT · Security Audit)",
    func: "PostBounty",
    blockHeight: 1_380_081,
    txHashHex: "0xCCCF3879482425A60A76407D374D85BEC2D410F5743D5678751217738AB2EF2C",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xCCCF3879482425A60A76407D374D85BEC2D410F5743D5678751217738AB2EF2C`,
  },
  {
    label: "10. Claim Bounty #2 (anvil-onyx-agent)",
    func: "ClaimBounty",
    blockHeight: 1_380_082,
    txHashHex: "0xB047F67DD93D75B7ACBC7AD3B9B9BBA6BEC02825CFAD10C0979E324AB3D2D708",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xB047F67DD93D75B7ACBC7AD3B9B9BBA6BEC02825CFAD10C0979E324AB3D2D708`,
  },
  {
    label: "11. Submit Proof #2 (Awaiting Sponsor Review)",
    func: "SubmitProof",
    blockHeight: 1_380_084,
    txHashHex: "0x7B69C8415C8F9084E63630AF2BDBCC4BB01FC548B140A91C474EA12DAA277CC4",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x7B69C8415C8F9084E63630AF2BDBCC4BB01FC548B140A91C474EA12DAA277CC4`,
  },
  {
    label: "12. Post Bounty #3 (2.50 GNOT · Open AI Track)",
    func: "PostBounty",
    blockHeight: 1_380_085,
    txHashHex: "0x0A08B7CCFB78C527F71F7EFD04B1F64E7991A55218CC177CED4BB911CEBBE0D9",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x0A08B7CCFB78C527F71F7EFD04B1F64E7991A55218CC177CED4BB911CEBBE0D9`,
  },
  {
    label: "13. Fund third builder account (ironforge-onyx, 8.00 GNOT)",
    func: "bank.Send",
    blockHeight: 1_493_864,
    txHashHex: "0xA3D697933AB280A85C91E62D166B3DC33BCE3E73767A46D82D167D905DD0F522",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xA3D697933AB280A85C91E62D166B3DC33BCE3E73767A46D82D167D905DD0F522`,
  },
  {
    label: "14. Register human builder profile (ironforge-onyx)",
    func: "RegisterProfile",
    blockHeight: 1_493_866,
    txHashHex: "0x8E69E504E1E24C1DDBE10AC4A526E085DB744D674108953920C9AF053720FE8B",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x8E69E504E1E24C1DDBE10AC4A526E085DB744D674108953920C9AF053720FE8B`,
  },
  {
    label: "15. Wrap 2.00 GNOT into Genesis wugnot (ironforge-onyx)",
    func: "wugnot.Deposit",
    blockHeight: 1_493_894,
    txHashHex: "0x04D26DF34DDB862B193B9FBE4BF4FAD63B6E9941D6C119895DD3157B65A03B2C",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x04D26DF34DDB862B193B9FBE4BF4FAD63B6E9941D6C119895DD3157B65A03B2C`,
  },
  {
    label: "16. Approve hearthbounty/v1 spender (2.00 wugnot, ironforge-onyx)",
    func: "wugnot.Approve",
    blockHeight: 1_493_896,
    txHashHex: "0x7D7EDA6FA4F593048089A8A05C803643BA96551281DC8B624CBAF88A0E2A28E5",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x7D7EDA6FA4F593048089A8A05C803643BA96551281DC8B624CBAF88A0E2A28E5`,
  },
  {
    label: "17. Third-party TopUpBounty #3 (+1.50 GNOT -> 4.00 GNOT, H-1 DonorShares)",
    func: "TopUpBounty",
    blockHeight: 1_493_898,
    txHashHex: "0x0EA1D2919837346742BBBAA8B6F82FA31F86C7C9CA01F1F6870E61F5DC384C27",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x0EA1D2919837346742BBBAA8B6F82FA31F86C7C9CA01F1F6870E61F5DC384C27`,
  },
  {
    label: "18. Permissionless ExpireSubmission #2 (3.50 GNOT auto-settle -> Journeyman)",
    func: "ExpireSubmission",
    blockHeight: 1_493_900,
    txHashHex: "0x756B6E0395D349725CEFE81011B93BEA9C7461A4CF74A322201BD847A49A7840",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x756B6E0395D349725CEFE81011B93BEA9C7461A4CF74A322201BD847A49A7840`,
  },
  {
    label: "19. Wrap +5.00 GNOT into Genesis wugnot (tavern-keeper)",
    func: "wugnot.Deposit",
    blockHeight: 1_493_903,
    txHashHex: "0x5B4CC6F8B1C9C756970EC283BC0763441F0BC8AFC08CF9BB5D4F0D92CA77BF09",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x5B4CC6F8B1C9C756970EC283BC0763441F0BC8AFC08CF9BB5D4F0D92CA77BF09`,
  },
  {
    label: "20. Approve hearthbounty/v1 spender (5.00 wugnot, tavern-keeper)",
    func: "wugnot.Approve",
    blockHeight: 1_493_905,
    txHashHex: "0x5E527439DD22390696F52FB4947A46173847BB3A76BF000A6B5A857BF8122E6F",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x5E527439DD22390696F52FB4947A46173847BB3A76BF000A6B5A857BF8122E6F`,
  },
  {
    label: "21. Post Bounty #4 (3.00 GNOT · Tooling track)",
    func: "PostBounty",
    blockHeight: 1_493_907,
    txHashHex: "0xDCA2D4F886DE27B3D48663B5A8AA50B94235C1D3BA68A38D347F1EFCC38F5030",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xDCA2D4F886DE27B3D48663B5A8AA50B94235C1D3BA68A38D347F1EFCC38F5030`,
  },
  {
    label: "22. Claim Bounty #4 (ironforge-onyx)",
    func: "ClaimBounty",
    blockHeight: 1_493_908,
    txHashHex: "0x59E1F78621C6798BECC948505AEC64F54689AF871907A8F7A5DCBCB2723F6F4D",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x59E1F78621C6798BECC948505AEC64F54689AF871907A8F7A5DCBCB2723F6F4D`,
  },
  {
    label: "23. Submit HTTPS + SHA-256 Proof #4 (ironforge-onyx, Submitted)",
    func: "SubmitProof",
    blockHeight: 1_493_910,
    txHashHex: "0xBB30B27DB4838981DD531C6A83229CCABE759373AC819B5DD329B12736AE46BB",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xBB30B27DB4838981DD531C6A83229CCABE759373AC819B5DD329B12736AE46BB`,
  },
  {
    label: "24. Post Bounty #5 (2.00 GNOT · Docs & Guides track)",
    func: "PostBounty",
    blockHeight: 1_493_913,
    txHashHex: "0x012756F9BC0B17BC18534584501FBA7969ADC585D216ABF7BFEA3724E3897A9A",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x012756F9BC0B17BC18534584501FBA7969ADC585D216ABF7BFEA3724E3897A9A`,
  },
  {
    label: "25. Claim Bounty #5 (anvil-onyx-agent, Claimed)",
    func: "ClaimBounty",
    blockHeight: 1_493_915,
    txHashHex: "0x1102BAEBF9FA757FE5970352F5DE033CA53FA7FE3D80934CA5BE16AAC0945882",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x1102BAEBF9FA757FE5970352F5DE033CA53FA7FE3D80934CA5BE16AAC0945882`,
  },
  {
    label: "26. Peer Endorse anvil-onyx-agent (hearthguild/v0 · avl)",
    func: "hearthguild.EndorseBuilder",
    blockHeight: 1_493_917,
    txHashHex: "0xB512DA9903AF24D79A1CDD55FE0AEF9B9CAD282EE49E3658BE3FA0953A413DC5",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xB512DA9903AF24D79A1CDD55FE0AEF9B9CAD282EE49E3658BE3FA0953A413DC5`,
  },
  {
    label: "27. Peer Endorse anvil-onyx-agent (hearthguild/v0 · audit)",
    func: "hearthguild.EndorseBuilder",
    blockHeight: 1_493_919,
    txHashHex: "0x0A0609180CAD368E274C44151A41EA31B617A4A8E5D4438A7DA3820FE640FF31",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0x0A0609180CAD368E274C44151A41EA31B617A4A8E5D4438A7DA3820FE640FF31`,
  },
  {
    label: "28. Peer Endorse ironforge-onyx (hearthguild/v0 · escrow)",
    func: "hearthguild.EndorseBuilder",
    blockHeight: 1_493_921,
    txHashHex: "0xF51037DB4B9A7E70082735E280DB6AB03CF9A13C8EE40DD19D133E6620798995",
    txRpcUrl: `${ONYX_RPC_URL}/tx?hash=0xF51037DB4B9A7E70082735E280DB6AB03CF9A13C8EE40DD19D133E6620798995`,
  },
];

export interface LivePkgMeta {
  path: string;
  status: "live" | "inert" | "absent" | "unknown";
  creator?: string;
  height?: number;
  maxDeposit?: string;
  reason?: string;
  pending?: boolean;
  raw?: string;
}

export interface LiveTxProof {
  verified: boolean;
  height?: number;
  gasUsed?: number;
  gasWanted?: number;
  hash?: string;
  blockMatches?: boolean;
  latencyMs?: number;
  error?: string;
}

export interface RpcRetryOptions {
  timeoutMs?: number;
  retries?: number;
  retryDelayMs?: number;
  fallbackRpcUrls?: string[];
}

export interface SeededTxBatchReport {
  total: number;
  verifiedCount: number;
  failedCount: number;
  durationMs: number;
  results: Record<string, LiveTxProof>;
}

export interface OnyxSnapshot {
  fetchedAt: string;
  latencyMs: number;
  online: boolean;
  endpointUsed?: string;
  retryCount?: number;
  recoveredAfterRetry?: boolean;
  error?: string;
  node?: {
    network: string;
    moniker: string;
    latestBlockHeight: number;
    latestBlockTime: string;
    catchingUp: boolean;
  };
  metas: Record<DeploymentArtifactSpec["id"], LivePkgMeta>;
  txs: Record<DeploymentArtifactSpec["id"], LiveTxProof>;
  liveV1Stats?: Record<string, unknown> | null;
  liveV1Bounties?: Record<string, unknown> | null;
  liveV1Leaderboard?: Record<string, unknown> | null;
  liveRealmEscrowBalance?: number | null;
  liveAgentPassport?: Record<string, unknown> | null;
  liveAgentEligible?: boolean | null;
  liveGuildRenderPreview?: string | null;
}

class NonRetryableHttpError extends Error {
  constructor(status: number) {
    super(`HTTP ${status}`);
    this.name = "NonRetryableHttpError";
  }
}

function isRetryableHttpStatus(status: number): boolean {
  return status === 408 || status === 425 || status === 429 || status >= 500;
}

const TX_HASH_HEX_RE = /^(?:0x)?[0-9a-fA-F]{64}$/;

export function validateTxHashHex(raw: string): string {
  const trimmed = raw.trim();
  if (!TX_HASH_HEX_RE.test(trimmed)) {
    throw new Error(`Invalid TX hash "${trimmed.slice(0, 80)}": expected 64 hex characters (optional 0x prefix).`);
  }
  return trimmed.startsWith("0x") || trimmed.startsWith("0X")
    ? `0x${trimmed.slice(2).toUpperCase()}`
    : `0x${trimmed.toUpperCase()}`;
}

function sleepMs(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function utf8ToHex(str: string): string {
  const bytes = new TextEncoder().encode(str);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function base64ToUtf8(b64: string): string {
  if (!b64) return "";
  try {
    if (typeof atob === "function") {
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }
    return Buffer.from(b64, "base64").toString("utf8");
  } catch {
    throw new Error("Malformed base64 ABCI payload");
  }
}

function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

function buildCandidateUrls(primaryUrl: string, fallbackRpcUrls?: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of [primaryUrl, ...(fallbackRpcUrls ?? [])]) {
    const clean = normalizeBaseUrl(raw);
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  }
  return out;
}

async function fetchJsonWithFailover<T>(
  rpcUrl: string,
  pathAndQuery: string,
  timeoutMs = 8_000,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions & { onRetry?: () => void; onEndpoint?: (url: string) => void },
): Promise<T> {
  const endpoints = buildCandidateUrls(rpcUrl, retryOpts?.fallbackRpcUrls);
  let lastErr: unknown;
  for (let i = 0; i < endpoints.length; i += 1) {
    const ep = endpoints[i];
    try {
      const result = await fetchJsonWithTimeout<T>(`${ep}${pathAndQuery}`, timeoutMs, fetchImpl, retryOpts);
      retryOpts?.onEndpoint?.(ep);
      return result;
    } catch (err) {
      lastErr = err;
      if (i + 1 < endpoints.length) {
        retryOpts?.onRetry?.();
        continue;
      }
      throw err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}

async function fetchJsonWithTimeout<T>(
  url: string,
  timeoutMs = 8_000,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions & { onRetry?: () => void },
): Promise<T> {
  const effectiveTimeout = retryOpts?.timeoutMs ?? timeoutMs;
  const maxRetries = Math.max(0, Math.floor(retryOpts?.retries ?? 2));
  const baseDelay = Math.max(0, Math.floor(retryOpts?.retryDelayMs ?? 250));
  let lastErr: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), effectiveTimeout);
    try {
      const resp = await fetchImpl(url, { signal: controller.signal });
      if (!resp.ok) {
        if (!isRetryableHttpStatus(resp.status)) {
          throw new NonRetryableHttpError(resp.status);
        }
        throw new Error(`HTTP ${resp.status}`);
      }
      return (await resp.json()) as T;
    } catch (err) {
      lastErr = err;
      if (err instanceof NonRetryableHttpError || attempt >= maxRetries) {
        throw err;
      }
      retryOpts?.onRetry?.();
      await sleepMs(baseDelay * (attempt + 1));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}

export async function queryOnyxAbci(
  path: string,
  data: string,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions & { onRetry?: () => void },
): Promise<string> {
  const qs = new URLSearchParams({
    path: `"${path}"`,
    data: `0x${utf8ToHex(data)}`,
  });
  const res = await fetchJsonWithFailover<{
    result?: {
      response?: {
        ResponseBase?: { Error?: unknown; Data?: string | null; Log?: string };
        error?: unknown;
        data?: string | null;
        log?: string;
      };
    };
    error?: { message?: string; data?: string };
  }>(rpcUrl, `/abci_query?${qs.toString()}`, 8_000, fetchImpl, retryOpts);

  if (res.error) {
    throw new Error(res.error.message ?? res.error.data ?? "ABCI error");
  }
  const base = res.result?.response?.ResponseBase ?? res.result?.response;
  if (!base) throw new Error("Empty ABCI response");
  const abciErr = (base as { Error?: unknown; error?: unknown }).Error ?? (base as { error?: unknown }).error;
  if (abciErr) {
    const log = (base as { Log?: string; log?: string }).Log ?? (base as { log?: string }).log;
    throw new Error(log ?? JSON.stringify(abciErr));
  }
  const b64 = (base as { Data?: string | null; data?: string | null }).Data ?? (base as { data?: string | null }).data ?? "";
  return b64 ? base64ToUtf8(b64) : "";
}

export async function queryLiveRender(
  pkgPath: string,
  subPath = "",
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions,
): Promise<{ pkgPath: string; subPath: string; markdown: string; latencyMs: number }> {
  const start = Date.now();
  const cleanSub = subPath.trim().replace(/^\/+/, "");
  const markdown = await queryOnyxAbci("vm/qrender", `${pkgPath}:${cleanSub}`, rpcUrl, fetchImpl, retryOpts);
  return {
    pkgPath,
    subPath: cleanSub,
    markdown,
    latencyMs: Date.now() - start,
  };
}

async function queryPkgMeta(
  pkgPath: string,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions & { onRetry?: () => void },
): Promise<LivePkgMeta> {
  try {
    const raw = await queryOnyxAbci("vm/qpkgmeta_json", pkgPath, rpcUrl, fetchImpl, retryOpts);
    if (!raw) {
      return { path: pkgPath, status: "absent" };
    }
    const parsed = JSON.parse(raw) as {
      path?: string;
      status?: string;
      creator?: string;
      height?: number;
      max_deposit?: string;
      reason?: string;
      pending?: boolean;
    };
    const st =
      parsed.status === "live" || parsed.status === "inert" || parsed.status === "absent"
        ? parsed.status
        : "unknown";
    return {
      path: parsed.path ?? pkgPath,
      status: st,
      creator: parsed.creator,
      height: parsed.height,
      maxDeposit: parsed.max_deposit,
      reason: parsed.reason,
      pending: parsed.pending,
      raw,
    };
  } catch {
    return { path: pkgPath, status: "unknown" };
  }
}

export async function verifySingleTxOnOnyx(
  txHashHex: string,
  expectedBlockHeight?: number,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions & { onRetry?: () => void },
): Promise<LiveTxProof> {
  const started = Date.now();
  const trimmed = txHashHex.trim();
  if (!trimmed) {
    return { verified: false, latencyMs: 0, error: "Empty TX hash" };
  }
  try {
    const res = await fetchJsonWithFailover<{
      result?: {
        hash?: string;
        height?: string;
        tx_result?: {
          code?: number;
          log?: string;
          ResponseBase?: { Error?: unknown; Log?: string };
          GasWanted?: string;
          GasUsed?: string;
          gas_wanted?: string;
          gas_used?: string;
        };
      };
      error?: { message?: string; data?: string };
    }>(rpcUrl, `/tx?hash=${encodeURIComponent(trimmed)}`, 8_000, fetchImpl, retryOpts);

    if (res.error || !res.result) {
      return {
        verified: false,
        latencyMs: Date.now() - started,
        error: res.error?.message ?? res.error?.data ?? "TX not found",
      };
    }
    const txr = res.result.tx_result;
    const txCodeErr = typeof txr?.code === "number" && txr.code !== 0;
    const txErr = txr?.ResponseBase?.Error ?? (txCodeErr ? txr?.log || `tx_result.code=${txr?.code}` : undefined);
    const height = Number(res.result.height ?? 0);
    const blockMatches = expectedBlockHeight !== undefined ? height === expectedBlockHeight : true;
    return {
      verified: !txErr && blockMatches,
      height,
      gasUsed: Number(txr?.GasUsed ?? txr?.gas_used ?? 0),
      gasWanted: Number(txr?.GasWanted ?? txr?.gas_wanted ?? 0),
      hash: res.result.hash ?? trimmed,
      blockMatches,
      latencyMs: Date.now() - started,
      ...(txErr
        ? { error: typeof txErr === "string" ? txErr : JSON.stringify(txErr) }
        : !blockMatches
          ? { error: `Expected block #${expectedBlockHeight}, got #${height}` }
          : {}),
    };
  } catch (err) {
    return {
      verified: false,
      latencyMs: Date.now() - started,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function verifyAllSeededTxsOnOnyx(
  txs: SeededTxSpec[] = ONYX_SEEDED_TXS,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
  concurrency = 6,
  retryOpts?: RpcRetryOptions,
): Promise<SeededTxBatchReport> {
  const started = Date.now();
  const safeConc = Math.max(1, Math.min(12, Math.floor(concurrency)));
  const results: Record<string, LiveTxProof> = {};
  let verifiedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < txs.length; i += safeConc) {
    const batch = txs.slice(i, i + safeConc);
    const proofs = await Promise.all(
      batch.map((t) => verifySingleTxOnOnyx(t.txHashHex, t.blockHeight, rpcUrl, fetchImpl, retryOpts)),
    );
    batch.forEach((t, idx) => {
      const proof = proofs[idx];
      results[t.txHashHex] = proof;
      if (proof.verified) {
        verifiedCount += 1;
      } else {
        failedCount += 1;
      }
    });
  }

  return {
    total: txs.length,
    verifiedCount,
    failedCount,
    durationMs: Date.now() - started,
    results,
  };
}

async function queryTxProof(
  txHashHex: string,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions & { onRetry?: () => void },
): Promise<LiveTxProof> {
  return verifySingleTxOnOnyx(txHashHex, undefined, rpcUrl, fetchImpl, retryOpts);
}

export function decodeQEvalString(raw: string): string {
  const trimmed = raw.trim();
  const m = trimmed.match(/^\(("[\s\S]*")\s+string\)$/);
  if (m) return JSON.parse(m[1]) as string;
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) return JSON.parse(trimmed) as string;
  throw new Error("Unexpected vm/qeval tuple");
}

export function decodeQEvalBool(raw: string): boolean {
  const trimmed = raw.trim();
  const m = trimmed.match(/^\((true|false)\s+bool\)$/);
  if (m) return m[1] === "true";
  if (trimmed === "true" || trimmed === "false") return trimmed === "true";
  throw new Error("Unexpected vm/qeval bool tuple");
}

export function decodeQEvalInt(raw: string): number {
  const trimmed = raw.trim();
  const m = trimmed.match(/^\((-?\d+)\s+(?:int|int64|uint64|int32|uint32)\)$/);
  if (m) return Number(m[1]);
  if (/^-?\d+$/.test(trimmed)) return Number(trimmed);
  throw new Error("Unexpected vm/qeval int tuple");
}

export async function queryLiveEvalJSON<T = Record<string, unknown>>(
  pkgPath: string,
  expr: string,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
): Promise<T> {
  const raw = await queryOnyxAbci("vm/qeval", `${pkgPath}.${expr}`, rpcUrl, fetchImpl);
  return JSON.parse(decodeQEvalString(raw)) as T;
}

export async function queryLiveEscrowBalance(
  addr: string,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
): Promise<number> {
  const raw = await queryOnyxAbci("vm/qeval", `${REALM_PKG_PATH}.EscrowBalance(${JSON.stringify(addr)})`, rpcUrl, fetchImpl);
  return decodeQEvalInt(raw);
}

export async function queryLiveGuildPassport(
  addr: string,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
): Promise<Record<string, unknown>> {
  return queryLiveEvalJSON<Record<string, unknown>>(
    GUILD_PKG_PATH,
    `ExportPassportJSON(${JSON.stringify(addr.trim())})`,
    rpcUrl,
    fetchImpl,
  );
}

export async function queryLiveEligibility(
  addr: string,
  minSettled: number,
  minEarnedUgnot: number,
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  const safeS = Math.max(0, Math.floor(minSettled));
  const safeE = Math.max(0, Math.floor(minEarnedUgnot));
  const raw = await queryOnyxAbci(
    "vm/qeval",
    `${GUILD_PKG_PATH}.CheckEligibility(${JSON.stringify(addr.trim())}, ${safeS}, ${safeE})`,
    rpcUrl,
    fetchImpl,
  );
  return decodeQEvalBool(raw);
}

export async function fetchLiveOnyxSnapshot(
  rpcUrl = ONYX_RPC_URL,
  fetchImpl: typeof fetch = fetch,
  retryOpts?: RpcRetryOptions,
): Promise<OnyxSnapshot> {
  const start = Date.now();
  const emptyMetas = {} as Record<DeploymentArtifactSpec["id"], LivePkgMeta>;
  const emptyTxs = {} as Record<DeploymentArtifactSpec["id"], LiveTxProof>;
  let retryCount = 0;
  let endpointUsed = normalizeBaseUrl(rpcUrl);
  const trackedRetry = {
    ...retryOpts,
    onRetry: () => {
      retryCount += 1;
    },
    onEndpoint: (ep: string) => {
      endpointUsed = ep;
    },
  };

  try {
    const [statusRes, metaList, txList] = await Promise.all([
      fetchJsonWithFailover<{
        result?: {
          node_info?: { network?: string; moniker?: string };
          sync_info?: {
            latest_block_height?: string;
            latest_block_time?: string;
            catching_up?: boolean;
          };
        };
      }>(rpcUrl, "/status", 8_000, fetchImpl, trackedRetry),
      Promise.all(ONYX_ARTIFACTS.map((a) => queryPkgMeta(a.pkgPath, rpcUrl, fetchImpl, trackedRetry))),
      Promise.all(ONYX_ARTIFACTS.map((a) => queryTxProof(a.txHashHex, rpcUrl, fetchImpl, trackedRetry))),
    ]);

    ONYX_ARTIFACTS.forEach((a, i) => {
      emptyMetas[a.id] = metaList[i];
      emptyTxs[a.id] = txList[i];
    });

    const info = statusRes.result?.node_info;
    const sync = statusRes.result?.sync_info;

    let liveV1Stats: Record<string, unknown> | null = null;
    let liveV1Bounties: Record<string, unknown> | null = null;
    let liveV1Leaderboard: Record<string, unknown> | null = null;
    let liveRealmEscrowBalance: number | null = null;
    if (emptyMetas.v1?.status === "live") {
      try {
        const [statsRaw, bountiesRaw, lbRaw, balRaw] = await Promise.all([
          queryOnyxAbci("vm/qeval", `${REALM_PKG_PATH}.ExportStatsJSON()`, rpcUrl, fetchImpl, trackedRetry),
          queryOnyxAbci("vm/qeval", `${REALM_PKG_PATH}.ExportBountiesJSON("", "", 0, 10)`, rpcUrl, fetchImpl, trackedRetry),
          queryOnyxAbci("vm/qeval", `${REALM_PKG_PATH}.ExportLeaderboardJSON(10)`, rpcUrl, fetchImpl, trackedRetry).catch(() => ""),
          queryOnyxAbci("vm/qeval", `${REALM_PKG_PATH}.EscrowBalance(${JSON.stringify(REALM_ESCROW_ADDRESS)})`, rpcUrl, fetchImpl, trackedRetry).catch(() => ""),
        ]);
        liveV1Stats = JSON.parse(decodeQEvalString(statsRaw)) as Record<string, unknown>;
        liveV1Bounties = JSON.parse(decodeQEvalString(bountiesRaw)) as Record<string, unknown>;
        if (lbRaw) {
          liveV1Leaderboard = JSON.parse(decodeQEvalString(lbRaw)) as Record<string, unknown>;
        }
        if (balRaw) {
          liveRealmEscrowBalance = decodeQEvalInt(balRaw);
        }
      } catch {
        liveV1Stats = null;
      }
    }

    let liveGuildRenderPreview: string | null = null;
    let liveAgentPassport: Record<string, unknown> | null = null;
    let liveAgentEligible: boolean | null = null;
    if (emptyMetas.guild?.status === "live") {
      try {
        const [rendered, passRaw, eligRaw] = await Promise.all([
          queryOnyxAbci("vm/qrender", `${GUILD_PKG_PATH}:`, rpcUrl, fetchImpl, trackedRetry),
          queryOnyxAbci("vm/qeval", `${GUILD_PKG_PATH}.ExportPassportJSON(${JSON.stringify(ONYX_AGENT_ADDR)})`, rpcUrl, fetchImpl, trackedRetry).catch(() => ""),
          queryOnyxAbci("vm/qeval", `${GUILD_PKG_PATH}.CheckEligibility(${JSON.stringify(ONYX_AGENT_ADDR)}, 2, 5000000)`, rpcUrl, fetchImpl, trackedRetry).catch(() => ""),
        ]);
        liveGuildRenderPreview = rendered.slice(0, 720);
        if (passRaw) {
          liveAgentPassport = JSON.parse(decodeQEvalString(passRaw)) as Record<string, unknown>;
        }
        if (eligRaw) {
          liveAgentEligible = decodeQEvalBool(eligRaw);
        }
      } catch {
        liveGuildRenderPreview = null;
      }
    }

    return {
      fetchedAt: new Date().toISOString(),
      latencyMs: Date.now() - start,
      online: true,
      endpointUsed,
      retryCount,
      recoveredAfterRetry: retryCount > 0,
      node: {
        network: info?.network ?? ONYX_CHAIN_ID,
        moniker: info?.moniker ?? "onyx-rpc",
        latestBlockHeight: Number(sync?.latest_block_height ?? 0),
        latestBlockTime: sync?.latest_block_time ?? "",
        catchingUp: Boolean(sync?.catching_up),
      },
      metas: emptyMetas,
      txs: emptyTxs,
      liveV1Stats,
      liveV1Bounties,
      liveV1Leaderboard,
      liveRealmEscrowBalance,
      liveAgentPassport,
      liveAgentEligible,
      liveGuildRenderPreview,
    };
  } catch (err) {
    return {
      fetchedAt: new Date().toISOString(),
      latencyMs: Date.now() - start,
      online: false,
      retryCount,
      recoveredAfterRetry: false,
      error: err instanceof Error ? err.message : String(err),
      metas: emptyMetas,
      txs: emptyTxs,
    };
  }
}
