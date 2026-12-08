/**
 * Native Tendermint/TM2 ABCI JSON-RPC client for Gno.land nodes
 * (supports local gnodev `dev` and Onyx testnet `onyx-1`).
 */

export interface NodeStatus {
  network: string;
  moniker: string;
  latestBlockHeight: number;
  latestBlockTime: string;
  catchingUp: boolean;
}

export interface PackageMeta {
  status: "live" | "inert" | "absent" | "unknown";
  raw: string;
}

export interface TxProofResult {
  verified: boolean;
  height?: number;
  gasUsed?: number;
  gasWanted?: number;
  hash?: string;
  error?: string;
}

export interface RpcClientOptions {
  rpcUrl: string;
  timeoutMs?: number;
  retries?: number;
  retryDelayMs?: number;
  fetchImpl?: typeof fetch;
}

class NonRetryableHttpError extends Error {
  constructor(status: number, url: string) {
    super(`HTTP ${status} fetching ${url}`);
    this.name = "NonRetryableHttpError";
  }
}

function isRetryableHttpStatus(status: number): boolean {
  return status === 408 || status === 425 || status === 429 || status >= 500;
}

const TX_HASH_HEX_RE = /^(?:0x)?[0-9a-fA-F]{64}$/;

/**
 * Validates and normalizes a 32-byte Tendermint/TM2 transaction hash (0x + 64 hex chars).
 */
export function validateTxHash(raw: string): string {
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

/**
 * Normalizes a Gno RPC URL by stripping trailing slashes.
 */
export function normalizeRpcUrl(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

/**
 * Decodes the Gno vm/qeval tuple return format for a single string result,
 * e.g. `("{\"total_bounties\":1}" string)` -> `{"total_bounties":1}`.
 */
export function decodeQEvalStringResult(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/^\(("[\s\S]*")\s+string\)$/);
  if (match) {
    return JSON.parse(match[1]) as string;
  }
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return JSON.parse(trimmed) as string;
  }
  throw new Error(`Unexpected vm/qeval string output: ${trimmed.slice(0, 160)}`);
}

/**
 * Decodes the Gno vm/qeval tuple return format for a single boolean result,
 * e.g. `(true bool)` -> `true`.
 */
export function decodeQEvalBoolResult(raw: string): boolean {
  const trimmed = raw.trim();
  const match = trimmed.match(/^\((true|false)\s+bool\)$/);
  if (match) {
    return match[1] === "true";
  }
  if (trimmed === "true" || trimmed === "false") {
    return trimmed === "true";
  }
  throw new Error(`Unexpected vm/qeval bool output: ${trimmed.slice(0, 160)}`);
}

/**
 * Decodes the Gno vm/qeval tuple return format for a single integer result,
 * e.g. `(6000000 int64)` -> `6000000`.
 */
export function decodeQEvalIntResult(raw: string): number {
  const trimmed = raw.trim();
  const match = trimmed.match(/^\((-?\d+)\s+(?:int|int64|uint64|int32|uint32)\)$/);
  if (match) {
    return Number(match[1]);
  }
  if (/^-?\d+$/.test(trimmed)) {
    return Number(trimmed);
  }
  throw new Error(`Unexpected vm/qeval int output: ${trimmed.slice(0, 160)}`);
}

/**
 * Quotes a string argument safely for Gno vm/qeval expression syntax.
 */
export function quoteGnoExprString(value: string): string {
  return JSON.stringify(value);
}

export class GnoRpcClient {
  readonly rpcUrl: string;
  private readonly timeoutMs: number;
  private readonly retries: number;
  private readonly retryDelayMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(options: RpcClientOptions) {
    this.rpcUrl = normalizeRpcUrl(options.rpcUrl);
    this.timeoutMs = options.timeoutMs ?? 12_000;
    this.retries = Math.max(0, Math.floor(options.retries ?? 2));
    this.retryDelayMs = Math.max(0, Math.floor(options.retryDelayMs ?? 200));
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  async getStatus(): Promise<NodeStatus> {
    const res = await this.fetchJson<{
      result?: {
        node_info?: { network?: string; moniker?: string };
        sync_info?: {
          latest_block_height?: string;
          latest_block_time?: string;
          catching_up?: boolean;
        };
      };
      error?: { message?: string; data?: string };
    }>(`${this.rpcUrl}/status`);

    if (res.error) {
      throw new Error(`RPC /status error: ${res.error.message ?? res.error.data ?? "unknown"}`);
    }
    const info = res.result?.node_info;
    const sync = res.result?.sync_info;
    return {
      network: info?.network ?? "unknown",
      moniker: info?.moniker ?? "unknown",
      latestBlockHeight: Number(sync?.latest_block_height ?? 0),
      latestBlockTime: sync?.latest_block_time ?? "",
      catchingUp: Boolean(sync?.catching_up),
    };
  }

  async abciQuery(path: string, data: string): Promise<string> {
    const hexData = Buffer.from(data, "utf8").toString("hex");
    const qs = new URLSearchParams({
      path: `"${path}"`,
      data: `0x${hexData}`,
    });
    const res = await this.fetchJson<{
      result?: {
        response?: {
          ResponseBase?: {
            Error?: unknown;
            Data?: string | null;
            Log?: string;
          };
          error?: unknown;
          data?: string | null;
          log?: string;
        };
      };
      error?: { message?: string; data?: string };
    }>(`${this.rpcUrl}/abci_query?${qs.toString()}`);

    if (res.error) {
      throw new Error(`ABCI RPC error (${path}): ${res.error.message ?? res.error.data ?? "unknown"}`);
    }

    const base:
      | {
          Error?: unknown;
          Data?: string | null;
          Log?: string;
          error?: unknown;
          data?: string | null;
          log?: string;
        }
      | undefined = res.result?.response?.ResponseBase ?? res.result?.response;
    if (!base) {
      throw new Error(`Empty ABCI query response for ${path}`);
    }

    const abciErr = base.Error ?? base.error;
    const abciLog = base.Log ?? base.log ?? "";
    if (abciErr) {
      const detail = typeof abciErr === "string" ? abciErr : JSON.stringify(abciErr);
      throw new Error(`ABCI query failed (${path}): ${abciLog || detail}`);
    }

    const b64 = base.Data ?? base.data ?? "";
    if (!b64) {
      return "";
    }
    return Buffer.from(b64, "base64").toString("utf8");
  }

  async queryPackageMeta(pkgPath: string): Promise<PackageMeta> {
    try {
      const raw = await this.abciQuery("vm/qpkgmeta_json", pkgPath);
      if (!raw) {
        return { status: "absent", raw: "" };
      }
      const parsed = JSON.parse(raw) as { status?: string };
      const st = parsed.status;
      if (st === "live" || st === "inert" || st === "absent") {
        return { status: st, raw };
      }
      return { status: "unknown", raw };
    } catch {
      return { status: "unknown", raw: "" };
    }
  }

  async queryRender(pkgPath: string, subPath = ""): Promise<string> {
    const cleanSub = subPath.replace(/^\/+/, "");
    return this.abciQuery("vm/qrender", `${pkgPath}:${cleanSub}`);
  }

  async queryEvalString(pkgPath: string, expr: string): Promise<string> {
    const raw = await this.abciQuery("vm/qeval", `${pkgPath}.${expr}`);
    return decodeQEvalStringResult(raw);
  }

  async queryEvalJSON<T>(pkgPath: string, expr: string): Promise<T> {
    const str = await this.queryEvalString(pkgPath, expr);
    return JSON.parse(str) as T;
  }

  async queryEvalBool(pkgPath: string, expr: string): Promise<boolean> {
    const raw = await this.abciQuery("vm/qeval", `${pkgPath}.${expr}`);
    return decodeQEvalBoolResult(raw);
  }

  async queryEvalInt(pkgPath: string, expr: string): Promise<number> {
    const raw = await this.abciQuery("vm/qeval", `${pkgPath}.${expr}`);
    return decodeQEvalIntResult(raw);
  }

  async getTxProof(txHashHex: string): Promise<TxProofResult> {
    const trimmed = txHashHex.trim();
    if (!trimmed) {
      return { verified: false, error: "Empty TX hash" };
    }
    try {
      const res = await this.fetchJson<{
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
      }>(`${this.rpcUrl}/tx?hash=${encodeURIComponent(trimmed)}`);

      if (res.error || !res.result) {
        return {
          verified: false,
          error: res.error?.message ?? res.error?.data ?? "TX not found",
        };
      }
      const txr = res.result.tx_result;
      const txCodeErr = typeof txr?.code === "number" && txr.code !== 0;
      const txErr = txr?.ResponseBase?.Error ?? (txCodeErr ? txr?.log || `tx_result.code=${txr?.code}` : undefined);
      return {
        verified: !txErr,
        height: Number(res.result.height ?? 0),
        gasUsed: Number(txr?.GasUsed ?? txr?.gas_used ?? 0),
        gasWanted: Number(txr?.GasWanted ?? txr?.gas_wanted ?? 0),
        hash: res.result.hash ?? trimmed,
        ...(txErr ? { error: typeof txErr === "string" ? txErr : JSON.stringify(txErr) } : {}),
      };
    } catch (err) {
      return {
        verified: false,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  private async fetchJson<T>(url: string): Promise<T> {
    let lastError: unknown;
    for (let attempt = 0; attempt <= this.retries; attempt += 1) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const resp = await this.fetchImpl(url, { signal: controller.signal });
        if (!resp.ok) {
          if (!isRetryableHttpStatus(resp.status)) {
            throw new NonRetryableHttpError(resp.status, url);
          }
          throw new Error(`HTTP ${resp.status} fetching ${url}`);
        }
        return (await resp.json()) as T;
      } catch (err) {
        lastError = err;
        if (err instanceof NonRetryableHttpError || attempt >= this.retries) {
          throw err;
        }
        await sleepMs(this.retryDelayMs * (attempt + 1));
      } finally {
        clearTimeout(timer);
      }
    }
    throw lastError instanceof Error ? lastError : new Error(String(lastError));
  }
}
