/**
 * Live recruiting cycle from the membership platform (server only).
 *
 * Reads the view `recruiting_public_cycle` with the server-only anon key and
 * calls the three website RPCs (`recruiting_submit_application`,
 * `recruiting_withdraw_preview`, `recruiting_withdraw_application`). The cycle
 * is cached for 60 seconds; when the platform is unreachable or has no cycle,
 * callers get `null` and render the closed fallback from src/content/site.ts.
 */
import type {
  PublicCycle,
  RecruitingCycle,
  RecruitingCyclePhase,
  RecruitingFormDefinition,
} from "@/types/recruiting";

/** Seconds the cycle is cached (pages that read it revalidate as often). */
export const RECRUITING_REVALIDATE_SECONDS = 60;
const REQUEST_TIMEOUT_MS = 8000;

interface PublicCycleRow {
  id: string;
  name: string;
  opens_at: string;
  closes_at: string;
  phase: RecruitingCyclePhase;
  form_version: number;
  form_definition: RecruitingFormDefinition | null;
}

const PHASES: readonly RecruitingCyclePhase[] = ["upcoming", "open", "screening", "closed"];

export interface SupabaseConfig {
  baseUrl: string;
  anonKey: string;
}

export const getSupabaseConfig = (): SupabaseConfig | null => {
  const url = process.env.SUPABASE_URL?.trim();
  const anonKey = process.env.SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  return { baseUrl: url.replace(/\/+$/, ""), anonKey };
};

export const supabaseHeaders = (config: SupabaseConfig): Record<string, string> => ({
  apikey: config.anonKey,
  Authorization: `Bearer ${config.anonKey}`,
});

const isValidDefinition = (value: unknown): value is RecruitingFormDefinition => {
  if (!value || typeof value !== "object") return false;
  const definition = value as RecruitingFormDefinition;
  return Array.isArray(definition.steps) && Array.isArray(definition.fields);
};

const toCycle = (row: PublicCycleRow): RecruitingCycle | null => {
  if (
    typeof row?.id !== "string" ||
    typeof row.name !== "string" ||
    Number.isNaN(Date.parse(row.opens_at)) ||
    Number.isNaN(Date.parse(row.closes_at))
  ) {
    return null;
  }
  return {
    id: row.id,
    name: row.name,
    opensAt: row.opens_at,
    closesAt: row.closes_at,
    phase: PHASES.includes(row.phase) ? row.phase : "closed",
    formVersion: row.form_version,
    // Published versions keep their original questions. The supported formats are a storage setting.
    formDefinition: isValidDefinition(row.form_definition)
      ? {
          ...row.form_definition,
          fields: row.form_definition.fields.map((field) => {
            if (field.type !== "file") return field;
            const note = field.help === "PDF, at most 5 MB." ? "" : field.help;
            const formats = "PDF or DOCX, up to 5 MB. We convert DOCX files to PDF after submission.";
            return { ...field, help: [note, formats].filter(Boolean).join(" ") };
          }),
        }
      : null,
  };
};

const readCycle = async (cache: "revalidate" | "no-store"): Promise<RecruitingCycle | null> => {
  const config = getSupabaseConfig();
  if (!config) {
    console.warn("SUPABASE_URL and SUPABASE_ANON_KEY are not set; showing applications as closed.");
    return null;
  }

  try {
    const res = await fetch(`${config.baseUrl}/rest/v1/recruiting_public_cycle?select=*`, {
      headers: supabaseHeaders(config),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      ...(cache === "no-store"
        ? { cache: "no-store" as const }
        : { next: { revalidate: RECRUITING_REVALIDATE_SECONDS, tags: ["recruiting-cycle"] } }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as PublicCycleRow[];
    return Array.isArray(rows) && rows.length > 0 ? toCycle(rows[0]) : null;
  } catch (error) {
    console.warn(
      "Could not read the recruiting cycle; showing applications as closed:",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
};

/**
 * The open cycle, else the next upcoming one, else the most recently closed
 * one, with its form definition. Cached for 60 seconds. Null on any failure.
 */
export const fetchRecruitingCycle = () => readCycle("revalidate");

/** Same, bypassing the cache (route handlers that act on the cycle). */
export const fetchRecruitingCycleUncached = () => readCycle("no-store");

/** The cycle without the form definition, for client components. */
export const toPublicCycle = (cycle: RecruitingCycle | null): PublicCycle | null =>
  cycle
    ? {
        id: cycle.id,
        name: cycle.name,
        opensAt: cycle.opensAt,
        closesAt: cycle.closesAt,
        phase: cycle.phase,
      }
    : null;

export class RecruitingUnavailableError extends Error {}

/** Calls a website RPC with the anon key. Throws RecruitingUnavailableError on transport errors. */
export const callRecruitingRpc = async <T>(name: string, args: Record<string, unknown>): Promise<T> => {
  const config = getSupabaseConfig();
  if (!config) throw new RecruitingUnavailableError("SUPABASE_URL and SUPABASE_ANON_KEY are not set");

  let res: Response;
  try {
    res = await fetch(`${config.baseUrl}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { ...supabaseHeaders(config), "Content-Type": "application/json" },
      body: JSON.stringify(args),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS * 2),
    });
  } catch (error) {
    throw new RecruitingUnavailableError(
      `${name} failed: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  if (!res.ok) {
    // Never log the request body: it holds the applicant's answers.
    throw new RecruitingUnavailableError(`${name} failed with HTTP ${res.status}`);
  }
  return (await res.json()) as T;
};

export interface WithdrawPreview {
  ok: boolean;
  status: "active" | "withdrawn" | "decided" | "invalid";
  cycle_name: string | null;
  first_name: string | null;
}

export interface WithdrawResult {
  ok: boolean;
  status: "withdrawn" | "decided" | "invalid";
}

/** Read-only, safe for link scanners. */
export const previewWithdrawal = (token: string) =>
  callRecruitingRpc<WithdrawPreview>("recruiting_withdraw_preview", { p_token: token });

/** Withdraws. Call only from the button's POST, never on GET. */
export const withdrawApplication = (token: string) =>
  callRecruitingRpc<WithdrawResult>("recruiting_withdraw_application", { p_token: token });
