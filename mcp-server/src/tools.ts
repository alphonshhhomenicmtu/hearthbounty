import { createHash } from "node:crypto";
import { GnoRpcClient, quoteGnoExprString } from "./rpc.js";

export const VALID_CATEGORIES = ["realm", "tool", "audit", "docs", "agent"] as const;
export type BountyCategory = (typeof VALID_CATEGORIES)[number];

export const VALID_STATUSES = [
  "open",
  "claimed",
  "submitted",
  "disputed",
  "settled",
  "cancelled",
] as const;
export type BountyStatus = (typeof VALID_STATUSES)[number];

export const ESCROW_TOKEN_KEY = "gno.land/r/gnoland/wugnot.wugnot";
export const WUGNOT_PKG_PATH = "gno.land/r/gnoland/wugnot";
export const DEFAULT_V1_REALM_ADDRESS = "g1dkvpnfcp8saevy2g46x9z2ljyj9saez6akm39a";
export const DEFAULT_CORE_PKG_PATH = "gno.land/p/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthcore/v0";
export const DEFAULT_GUILD_REALM_PATH = "gno.land/r/g1x582angdzrqadgv4382j6y7ju6fj5wll6yuuq4/hearthguild/v0";
export const MIN_REWARD_UGNOT = 100_000;
export const MAX_ESCROW_UGNOT = 1_000_000_000_000;
export const DEFAULT_GAS_WANTED = 10_000_000;
export const DEFAULT_GAS_FEE = "10000ugnot";

export interface HearthConfig {
  rpcUrl: string;
  chainId: string;
  realmPath: string;
  gnowebBaseUrl: string;
  escrowRealmAddress?: string;
  guildRealmPath?: string;
  corePkgPath?: string;
}

export interface GuildPassportItem {
  found?: boolean;
  consumer_realm?: string;
  upstream_realm?: string;
  address?: string;
  handle?: string;
  is_agent?: boolean;
  tier?: string;
  settled_count?: number;
  earned_ugnot?: number;
  earned_formatted?: string;
  rating_formatted?: string;
  endorsement_count?: number;
  upstream_total_bounties?: number;
  upstream_total_escrow_ugnot?: number;
}

export interface BoardStats {
  realm_path: string;
  web_path?: string;
  escrow_token?: string;
  escrow_address?: string;
  arbiter: string;
  chain_height: number;
  total_bounties: number;
  open_count: number;
  claimed_count: number;
  submitted_count: number;
  disputed_count: number;
  settled_count: number;
  cancelled_count: number;
  profile_count: number;
  agent_count: number;
  total_escrow_ugnot: number;
  total_settled_ugnot: number;
  total_refund_ugnot: number;
}

export interface BountyItem {
  found?: boolean;
  id: number;
  title: string;
  spec: string;
  category: BountyCategory;
  status: BountyStatus;
  sponsor: string;
  claimant: string;
  claim_note: string;
  escrow_ugnot: number;
  initial_ugnot: number;
  sponsor_funded_ugnot?: number;
  external_top_up_ugnot?: number;
  external_donor_count?: number;
  payout_ugnot: number;
  refund_ugnot: number;
  reward_formatted: string;
  top_up_count: number;
  deadline_blocks: number;
  created_height: number;
  claimed_height: number;
  deadline_height: number;
  submitted_height: number;
  review_deadline_height?: number;
  disputed_height?: number;
  dispute_deadline_height?: number;
  settled_height: number;
  proof_url: string;
  proof_digest: string;
  proof_summary: string;
  submission_count: number;
  revision_feedback: string;
  rating: number;
  review_note: string;
  dispute_reason: string;
  dispute_opened_by: string;
}

export interface ProfileItem {
  found?: boolean;
  rank?: number;
  address: string;
  handle: string;
  bio: string;
  skills: string;
  agent_endpoint: string;
  is_agent: boolean;
  tier: string;
  posted_count: number;
  claimed_count: number;
  settled_count: number;
  sponsored_settled: number;
  earned_ugnot: number;
  earned_formatted: string;
  sponsored_ugnot: number;
  rating_formatted: string;
  rating_sum: number;
  rating_count: number;
}

export interface PreparedTransaction {
  chainId: string;
  rpcUrl: string;
  pkgPath: string;
  func: string;
  args: string[];
  send?: string;
  gasWanted: number;
  gasFee: string;
  gnokeyCommand: string;
  gnomcpCallArgs: {
    profile: string;
    pkg_path: string;
    func: string;
    args: string[];
    send?: string;
  };
  gnowebUrl: string;
}

/**
 * Enforces gnomcp's safety invariant: write transactions are permitted ONLY on
 * local `dev` or testnet (`onyx-1` / `test*`) chains, never on `gnoland-1` mainnet.
 */
export function assertWritableChain(chainId: string): void {
  const norm = chainId.trim().toLowerCase();
  if (norm === "gnoland-1" || norm === "mainnet") {
    throw new Error("Safety block: write preparation/signing is disabled for gnoland-1 mainnet.");
  }
  const allowed = norm === "dev" || norm === "onyx-1" || norm.startsWith("test");
  if (!allowed) {
    throw new Error(
      `Safety block: chainId "${chainId}" is not recognized as a writable dev/testnet chain (expected "dev" or "onyx-1").`,
    );
  }
}

export function computeProofDigest(content: string): string {
  const hash = createHash("sha256").update(content, "utf8").digest("hex");
  return `sha256:${hash}`;
}

export function shellQuote(arg: string): string {
  return `'${arg.replace(/'/g, `'\\''`)}'`;
}

export function formatKeyArg(keyName: string): string {
  const trimmed = keyName.trim();
  if (!trimmed || trimmed === "<your-key>") {
    return "<your-key>";
  }
  if (/^[A-Za-z0-9._-]+$/.test(trimmed)) {
    return trimmed;
  }
  return shellQuote(trimmed);
}

function clampNonNegInt(value: number | undefined, fallback: number, max?: number): number {
  const raw = value === undefined ? fallback : value;
  const safe = Number.isFinite(raw) ? Math.floor(raw) : fallback;
  const nonNeg = Math.max(0, safe);
  return max !== undefined ? Math.min(max, nonNeg) : nonNeg;
}

export function formatUgnotAsGnot(ugnot: number): string {
  const whole = Math.floor(ugnot / 1_000_000);
  const frac = Math.abs(ugnot % 1_000_000)
    .toString()
    .padStart(6, "0")
    .replace(/0+$/, "");
  const paddedFrac = frac.length < 2 ? frac.padEnd(2, "0") : frac;
  return `${whole}.${paddedFrac} GNOT`;
}

export function buildPreparedTx(
  cfg: HearthConfig,
  func: string,
  args: string[],
  send?: string,
  subRoute = "",
  keyPlaceholder = "<your-key>",
  pkgPathOverride?: string,
): PreparedTransaction {
  assertWritableChain(cfg.chainId);
  const targetPkg = pkgPathOverride ?? cfg.realmPath;
  const parts = [
    "gnokey maketx call",
    `-pkgpath ${shellQuote(targetPkg)}`,
    `-func ${shellQuote(func)}`,
    ...args.map((a) => `-args ${shellQuote(a)}`),
  ];
  if (send) {
    parts.push(`-send ${shellQuote(send)}`);
  }
  parts.push(
    `-gas-fee ${DEFAULT_GAS_FEE}`,
    `-gas-wanted ${DEFAULT_GAS_WANTED}`,
    `-chainid ${shellQuote(cfg.chainId)}`,
    `-remote ${shellQuote(cfg.rpcUrl)}`,
    "-broadcast",
    formatKeyArg(keyPlaceholder),
  );

  const profile = cfg.chainId === "dev" ? "local" : "testnet";
  const pathPart = targetPkg.replace(/^[^/]+/, "");
  const gnowebUrl = subRoute
    ? `${cfg.gnowebBaseUrl.replace(/\/+$/, "")}${pathPart}:${subRoute}`
    : `${cfg.gnowebBaseUrl.replace(/\/+$/, "")}${pathPart}`;

  return {
    chainId: cfg.chainId,
    rpcUrl: cfg.rpcUrl,
    pkgPath: targetPkg,
    func,
    args,
    ...(send ? { send } : {}),
    gasWanted: DEFAULT_GAS_WANTED,
    gasFee: DEFAULT_GAS_FEE,
    gnokeyCommand: parts.join(" "),
    gnomcpCallArgs: {
      profile,
      pkg_path: targetPkg,
      func,
      args,
      ...(send ? { send } : {}),
    },
    gnowebUrl,
  };
}

export class HearthToolbox {
  constructor(
    private readonly rpc: GnoRpcClient,
    private readonly config: HearthConfig,
  ) {}

  async chainStatus() {
    const [node, pkgMeta, stats] = await Promise.all([
      this.rpc.getStatus(),
      this.rpc.queryPackageMeta(this.config.realmPath),
      this.rpc.queryEvalJSON<BoardStats>(this.config.realmPath, "ExportStatsJSON()"),
    ]);

    return {
      node,
      realmPath: this.config.realmPath,
      packageStatus: pkgMeta.status,
      gnowebUrl: `${this.config.gnowebBaseUrl.replace(/\/+$/, "")}${this.config.realmPath.replace(/^[^/]+/, "")}`,
      stats,
    };
  }

  async listBounties(params: {
    status?: string;
    category?: string;
    minRewardUgnot?: number;
    limit?: number;
  }) {
    const status = params.status?.trim().toLowerCase() ?? "";
    const category = params.category?.trim().toLowerCase() ?? "";
    const minReward = clampNonNegInt(params.minRewardUgnot, 0);
    const limit = Math.max(1, clampNonNegInt(params.limit, 25, 100));

    const expr = `ExportBountiesJSON(${quoteGnoExprString(status)}, ${quoteGnoExprString(category)}, ${minReward}, ${limit})`;
    return this.rpc.queryEvalJSON<{
      chain_height: number;
      count: number;
      bounties: BountyItem[];
    }>(this.config.realmPath, expr);
  }

  async getBounty(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("Bounty ID must be a positive integer.");
    }
    return this.rpc.queryEvalJSON<BountyItem>(this.config.realmPath, `ExportBountyJSON(${id})`);
  }

  async getLeaderboard(limit = 20) {
    const safeLimit = Math.max(1, clampNonNegInt(limit, 20, 100));
    return this.rpc.queryEvalJSON<{
      count: number;
      leaderboard: ProfileItem[];
    }>(this.config.realmPath, `ExportLeaderboardJSON(${safeLimit})`);
  }

  async getProfile(address: string) {
    const addr = address.trim();
    if (!addr) {
      throw new Error("Address is required.");
    }
    return this.rpc.queryEvalJSON<ProfileItem>(
      this.config.realmPath,
      `ExportProfileJSON(${quoteGnoExprString(addr)})`,
    );
  }

  async renderPage(subPath = "") {
    const markdown = await this.rpc.queryRender(this.config.realmPath, subPath);
    return {
      realmPath: this.config.realmPath,
      subPath,
      markdown,
    };
  }

  preparePostBounty(params: {
    title: string;
    spec: string;
    category: BountyCategory;
    rewardUgnot: number;
    deadlineBlocks?: number;
    keyName?: string;
  }) {
    const title = params.title.trim();
    const spec = params.spec.trim();
    if (title.length < 4 || title.length > 120) {
      throw new Error("Title must be 4-120 characters.");
    }
    if (spec.length < 10 || spec.length > 4000) {
      throw new Error("Specification must be 10-4000 characters.");
    }
    if (!VALID_CATEGORIES.includes(params.category)) {
      throw new Error(`Invalid category "${params.category}". Expected one of: ${VALID_CATEGORIES.join(", ")}`);
    }
    if (!Number.isInteger(params.rewardUgnot) || params.rewardUgnot < MIN_REWARD_UGNOT || params.rewardUgnot > MAX_ESCROW_UGNOT) {
      throw new Error(`rewardUgnot must be an integer between ${MIN_REWARD_UGNOT} (0.10 GNOT) and ${MAX_ESCROW_UGNOT}.`);
    }
    const deadlineBlocks = params.deadlineBlocks ?? 50_000;
    if (!Number.isInteger(deadlineBlocks) || deadlineBlocks < 10 || deadlineBlocks > 2_000_000) {
      throw new Error("deadlineBlocks must be between 10 and 2,000,000.");
    }

    const keyName = params.keyName ?? "<your-key>";
    const spender = this.config.escrowRealmAddress ?? DEFAULT_V1_REALM_ADDRESS;

    return {
      rewardFormatted: formatUgnotAsGnot(params.rewardUgnot),
      escrowToken: ESCROW_TOKEN_KEY,
      escrowSpender: spender,
      escrowPreSteps: [
        buildPreparedTx(
          this.config,
          "Deposit",
          [],
          `${params.rewardUgnot}ugnot`,
          "",
          keyName,
          WUGNOT_PKG_PATH,
        ),
        buildPreparedTx(
          this.config,
          "Approve",
          [spender, String(params.rewardUgnot)],
          undefined,
          "",
          keyName,
          WUGNOT_PKG_PATH,
        ),
      ],
      transaction: buildPreparedTx(
        this.config,
        "PostBounty",
        [title, spec, params.category, String(params.rewardUgnot), String(deadlineBlocks)],
        undefined,
        "post",
        keyName,
      ),
    };
  }

  async prepareClaim(params: { id: number; agentNote: string; keyName?: string }) {
    const agentNote = params.agentNote.trim();
    if (agentNote.length > 600) {
      throw new Error("agentNote must be at most 600 characters.");
    }
    const bounty = await this.getBounty(params.id);
    if (!bounty.found) {
      throw new Error(`Bounty #${params.id} was not found on-chain.`);
    }
    if (bounty.status !== "open") {
      throw new Error(`Bounty #${params.id} is "${bounty.status}", not "open".`);
    }

    return {
      bounty: {
        id: bounty.id,
        title: bounty.title,
        escrow_ugnot: bounty.escrow_ugnot,
        reward_formatted: bounty.reward_formatted,
        deadline_blocks: bounty.deadline_blocks,
      },
      transaction: buildPreparedTx(
        this.config,
        "ClaimBounty",
        [String(params.id), agentNote],
        undefined,
        `bounty/${params.id}`,
        params.keyName ?? "<your-key>",
      ),
    };
  }

  async prepareSubmitProof(params: {
    id: number;
    proofURL: string;
    proofDigest?: string;
    proofContent?: string;
    summary: string;
    keyName?: string;
  }) {
    const url = params.proofURL.trim();
    if (!url.startsWith("https://") || /\s/.test(url) || url.length < 12 || url.length > 300) {
      throw new Error("proofURL must be a valid https:// URL (12-300 chars, no whitespace).");
    }
    const digest = params.proofDigest?.trim()
      ? params.proofDigest.trim()
      : params.proofContent
        ? computeProofDigest(params.proofContent)
        : "";
    if (digest.length < 8 || digest.length > 128 || /\s/.test(digest)) {
      throw new Error("Provide either proofDigest (8-128 chars, no whitespace) or proofContent to auto-hash via SHA-256.");
    }
    const summary = params.summary.trim();
    if (summary.length < 6 || summary.length > 600) {
      throw new Error("summary must be at least 6 characters (max 600).");
    }

    const bounty = await this.getBounty(params.id);
    if (!bounty.found) {
      throw new Error(`Bounty #${params.id} was not found on-chain.`);
    }
    if (bounty.status !== "claimed") {
      throw new Error(`Bounty #${params.id} is "${bounty.status}", expected "claimed" before submitting proof.`);
    }

    return {
      bountyId: bounty.id,
      claimant: bounty.claimant,
      computedDigest: digest,
      transaction: buildPreparedTx(
        this.config,
        "SubmitProof",
        [String(params.id), url, digest, summary],
        undefined,
        `bounty/${params.id}`,
        params.keyName ?? "<your-key>",
      ),
    };
  }

  async prepareSettle(params: {
    id: number;
    rating: number;
    reviewNote: string;
    keyName?: string;
  }) {
    if (!Number.isInteger(params.rating) || params.rating < 1 || params.rating > 5) {
      throw new Error("rating must be an integer between 1 and 5.");
    }
    const bounty = await this.getBounty(params.id);
    if (!bounty.found) {
      throw new Error(`Bounty #${params.id} was not found on-chain.`);
    }
    if (bounty.status !== "submitted") {
      throw new Error(`Bounty #${params.id} is "${bounty.status}", expected "submitted" before settling.`);
    }

    return {
      bountyId: bounty.id,
      sponsor: bounty.sponsor,
      recipient: bounty.claimant,
      payoutUgnot: bounty.escrow_ugnot,
      payoutFormatted: formatUgnotAsGnot(bounty.escrow_ugnot),
      proofURL: bounty.proof_url,
      proofDigest: bounty.proof_digest,
      transaction: buildPreparedTx(
        this.config,
        "ApproveAndSettle",
        [String(params.id), String(params.rating), params.reviewNote.trim()],
        undefined,
        `bounty/${params.id}`,
        params.keyName ?? "<your-key>",
      ),
    };
  }

  async prepareExpireSubmission(params: { id: number; keyName?: string }) {
    const bounty = await this.getBounty(params.id);
    if (!bounty.found) {
      throw new Error(`Bounty #${params.id} was not found on-chain.`);
    }
    if (bounty.status !== "submitted") {
      throw new Error(`Bounty #${params.id} is "${bounty.status}", expected "submitted" for ExpireSubmission.`);
    }
    return {
      bountyId: bounty.id,
      claimant: bounty.claimant,
      reviewDeadlineHeight: bounty.review_deadline_height ?? 0,
      payoutUgnot: bounty.escrow_ugnot,
      payoutFormatted: formatUgnotAsGnot(bounty.escrow_ugnot),
      transaction: buildPreparedTx(
        this.config,
        "ExpireSubmission",
        [String(params.id)],
        undefined,
        `bounty/${params.id}`,
        params.keyName ?? "<your-key>",
      ),
    };
  }

  async prepareExpireDispute(params: { id: number; keyName?: string }) {
    const bounty = await this.getBounty(params.id);
    if (!bounty.found) {
      throw new Error(`Bounty #${params.id} was not found on-chain.`);
    }
    if (bounty.status !== "disputed") {
      throw new Error(`Bounty #${params.id} is "${bounty.status}", expected "disputed" for ExpireDispute.`);
    }
    return {
      bountyId: bounty.id,
      disputeDeadlineHeight: bounty.dispute_deadline_height ?? 0,
      escrowUgnot: bounty.escrow_ugnot,
      fallbackSplitBps: 5000,
      transaction: buildPreparedTx(
        this.config,
        "ExpireDispute",
        [String(params.id)],
        undefined,
        `bounty/${params.id}`,
        params.keyName ?? "<your-key>",
      ),
    };
  }

  private guildPath(): string {
    return this.config.guildRealmPath ?? DEFAULT_GUILD_REALM_PATH;
  }

  private corePath(): string {
    return this.config.corePkgPath ?? DEFAULT_CORE_PKG_PATH;
  }

  async getGuildPassport(address: string) {
    const addr = address.trim();
    if (!addr) {
      throw new Error("Address is required.");
    }
    return this.rpc.queryEvalJSON<GuildPassportItem>(
      this.guildPath(),
      `ExportPassportJSON(${quoteGnoExprString(addr)})`,
    );
  }

  async checkEligibility(params: { address: string; minSettled?: number; minEarnedUgnot?: number }) {
    const addr = params.address.trim();
    if (!addr) {
      throw new Error("Address is required.");
    }
    const minSettled = clampNonNegInt(params.minSettled, 1);
    const minEarnedUgnot = clampNonNegInt(params.minEarnedUgnot, 0);
    const [eligible, passport] = await Promise.all([
      this.rpc.queryEvalBool(
        this.guildPath(),
        `CheckEligibility(${quoteGnoExprString(addr)}, ${minSettled}, ${minEarnedUgnot})`,
      ),
      this.getGuildPassport(addr),
    ]);
    return {
      address: addr,
      eligible,
      minSettled,
      minEarnedUgnot,
      guildRealmPath: this.guildPath(),
      passport,
    };
  }

  async prepareEndorse(params: { builder: string; skillTag: string; note: string; keyName?: string }) {
    const builder = params.builder.trim();
    if (!builder.startsWith("g1") || builder.length < 16) {
      throw new Error("builder must be a valid Gno bech32 address (g1...).");
    }
    const skillTag = params.skillTag.trim();
    if (skillTag.length < 2 || skillTag.length > 32) {
      throw new Error("skillTag must be 2-32 characters.");
    }
    const note = params.note.trim();
    if (note.length < 6 || note.length > 240) {
      throw new Error("note must be 6-240 characters.");
    }

    const profile = await this.getProfile(builder);
    if (!profile.found) {
      throw new Error(`Builder ${builder} does not have a registered hearthbounty/v1 profile.`);
    }

    const guildRealm = this.guildPath();
    return {
      builder,
      builderHandle: profile.handle,
      skillTag,
      note,
      guildRealmPath: guildRealm,
      transaction: buildPreparedTx(
        this.config,
        "EndorseBuilder",
        [builder, skillTag, note],
        undefined,
        `passport/${builder}`,
        params.keyName ?? "<your-key>",
        guildRealm,
      ),
    };
  }

  async verifyOnyxHealth() {
    const [node, coreMeta, v1Meta, guildMeta, stats] = await Promise.all([
      this.rpc.getStatus(),
      this.rpc.queryPackageMeta(this.corePath()),
      this.rpc.queryPackageMeta(this.config.realmPath),
      this.rpc.queryPackageMeta(this.guildPath()),
      this.rpc.queryEvalJSON<BoardStats>(this.config.realmPath, "ExportStatsJSON()"),
    ]);

    const escrowAddr = stats.escrow_address || this.config.escrowRealmAddress || DEFAULT_V1_REALM_ADDRESS;
    const realmWugnotBalance = await this.rpc.queryEvalInt(
      this.config.realmPath,
      `EscrowBalance(${quoteGnoExprString(escrowAddr)})`,
    );
    const escrowInvariantOk = realmWugnotBalance === stats.total_escrow_ugnot;
    const allModulesLive = coreMeta.status === "live" && v1Meta.status === "live" && guildMeta.status === "live";

    return {
      verified: allModulesLive && escrowInvariantOk,
      node,
      modules: {
        core: { path: this.corePath(), status: coreMeta.status },
        hearthbountyV1: { path: this.config.realmPath, status: v1Meta.status },
        hearthguildV0: { path: this.guildPath(), status: guildMeta.status },
      },
      escrowAudit: {
        escrowAddress: escrowAddr,
        realmWugnotBalance,
        reportedTotalEscrowUgnot: stats.total_escrow_ugnot,
        escrowInvariantOk,
        settledVolumeFormatted: formatUgnotAsGnot(stats.total_settled_ugnot),
        activeEscrowFormatted: formatUgnotAsGnot(stats.total_escrow_ugnot),
      },
      stats,
    };
  }
}
