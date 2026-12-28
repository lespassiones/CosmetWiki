/**
 * Centralised AI client. Every AI call in the app goes through here so we
 * have one place to handle: model selection, retry, fallback, cache, logging.
 *
 * Provider strategy: OpenAI gpt-6-luna as primary for everything (text +
 * vision). Mistral / Tesseract / no-op as fallbacks per feature.
 */
import OpenAI from "openai";
import { supabaseService } from "@/lib/supabase";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;

/**
 * gpt-4o-mini et gpt-4.1 s'arrêtent le 14/01/2027 ; leur remplaçant est
 * gpt-6-luna. Retour arrière (avant cette date) : remettre les anciens noms ici,
 * `demanderIA` s'adapte au modèle. PARITÉ mobile (`_shared/aiClient.ts`).
 */
export const AI_MODEL = "gpt-6-luna";
// Analyse de cohérence "Promesses vs Formule". Mesuré le 28/12/2026 sur 13
// descriptions : gpt-6-luna juste comme gpt-4.1, plus rapide, 30 fois moins cher.
export const AI_MODEL_COHERENCE = AI_MODEL;

let _openai: OpenAI | null = null;
function openai(): OpenAI {
  if (!OPENAI_API_KEY) throw new Error("OPENAI_API_KEY missing");
  if (!_openai) _openai = new OpenAI({ apiKey: OPENAI_API_KEY });
  return _openai;
}

type ArgsIA = OpenAI.Chat.ChatCompletionCreateParamsNonStreaming;

/**
 * Une demande écrite pour gpt-4o-mini, telle que GPT-6 l'accepte : `max_tokens`
 * y est refusé (`max_completion_tokens`), et sans consigne le modèle réfléchit
 * avant de répondre, donc plus lent, plus cher, et sans `temperature`.
 */
export function reglagesOpenAI(args: ArgsIA): ArgsIA {
  if (!args.model.startsWith("gpt-6")) return args;
  const { max_tokens, ...reste } = args;
  return {
    reasoning_effort: "none",
    ...reste,
    ...(max_tokens ? { max_completion_tokens: max_tokens } : {}),
  };
}

/** Toute demande de texte ou de vision à OpenAI passe ici. */
export async function demanderIA(args: ArgsIA): Promise<OpenAI.Chat.ChatCompletion> {
  const r = await openai().chat.completions.create(reglagesOpenAI(args));
  // GPT-6 écrit « l’eau » ; les garde-fous et les textes déjà en cache ont « l'eau ».
  for (const { message } of r.choices ?? []) message.content = message.content?.replaceAll("’", "'") ?? null;
  return r;
}

export function hasOpenAI(): boolean {
  return Boolean(OPENAI_API_KEY);
}

export function hasMistral(): boolean {
  return Boolean(MISTRAL_API_KEY);
}

export type AIFeature =
  | "synthesis"
  | "advisor"
  | "ocr"
  | "typo"
  | "categorize"
  | "validate"
  | "product_search"
  | "explain"
  | "parse_inci"
  | "compare"
  | "personal-insights";

export type AIProvider = "openai" | "mistral" | "tesseract" | "cache";

type LogEntry = {
  feature: AIFeature;
  provider: AIProvider;
  status: "success" | "fallback" | "error";
  /** Modèle exact : l'admin en tire le coût. */
  model?: string | null;
  tokens_in?: number | null;
  tokens_out?: number | null;
  duration_ms?: number | null;
  user_id?: string | null;
};

/** Fire-and-forget log to cosme_check.ai_logs. */
export function logAI(entry: LogEntry): void {
  try {
    const sb = supabaseService();
    void sb
      .schema("cosme_check")
      .from("ai_logs")
      .insert({
        feature: entry.feature,
        provider: entry.provider,
        status: entry.status,
        model: entry.model ?? null,
        tokens_in: entry.tokens_in ?? null,
        tokens_out: entry.tokens_out ?? null,
        duration_ms: entry.duration_ms ?? null,
        user_id: entry.user_id ?? null,
      })
      .then(() => undefined);
  } catch {
    // never let logging break the actual flow
  }
}

/** Cache lookup helper. Returns the cached `result` payload or null. */
export async function getCached<T = unknown>(cacheKey: string): Promise<T | null> {
  try {
    const sb = supabaseService();
    const { data } = await sb
      .schema("cosme_check")
      .from("ai_cache")
      .select("result")
      .eq("cache_key", cacheKey)
      .maybeSingle();
    if (!data) return null;
    // Compteur de hits (fire-and-forget) → alimente le « cache hit rate » admin.
    // RPC cosme_check_bump_ai_cache_hit (SECURITY DEFINER) désormais en DB.
    void sb
      .schema("cosme_check")
      .rpc("cosme_check_bump_ai_cache_hit", { p_key: cacheKey })
      .then(() => undefined);
    return data.result as T;
  } catch {
    return null;
  }
}

export async function setCached(cacheKey: string, result: unknown): Promise<void> {
  try {
    const sb = supabaseService();
    await sb
      .schema("cosme_check")
      .from("ai_cache")
      .upsert({ cache_key: cacheKey, result }, { onConflict: "cache_key" });
  } catch {
    // ignore - cache miss is acceptable
  }
}

/**
 * Wraps an OpenAI call with timeout + try/fallback semantics. The caller
 * provides a `primary` async function and an optional `fallback`. Errors,
 * timeouts and rate limits trigger the fallback.
 */
export async function callWithFallback<T>(opts: {
  feature: AIFeature;
  userId?: string | null;
  /** Modèle OpenAI appelé par `primary` (défaut AI_MODEL). */
  model?: string;
  primary: () => Promise<{ value: T; tokensIn?: number; tokensOut?: number }>;
  fallback?: () => Promise<{ value: T; provider: AIProvider }>;
  timeoutMs?: number;
}): Promise<T> {
  const { feature, primary, fallback } = opts;
  const model = opts.model ?? AI_MODEL;
  const timeoutMs = opts.timeoutMs ?? 10_000;
  const t0 = Date.now();

  try {
    const result = await Promise.race<{ value: T; tokensIn?: number; tokensOut?: number }>([
      primary(),
      new Promise((_, reject) => setTimeout(() => reject(new Error("AI timeout")), timeoutMs)),
    ]);
    logAI({
      feature,
      provider: "openai",
      status: "success",
      model,
      tokens_in: result.tokensIn ?? null,
      tokens_out: result.tokensOut ?? null,
      duration_ms: Date.now() - t0,
      user_id: opts.userId ?? null,
    });
    return result.value;
  } catch (err) {
    if (!fallback) {
      logAI({
        feature,
        provider: "openai",
        status: "error",
        model,
        duration_ms: Date.now() - t0,
        user_id: opts.userId ?? null,
      });
      throw err;
    }
    try {
      const result = await fallback();
      logAI({
        feature,
        provider: result.provider,
        status: "fallback",
        model: result.provider === "openai" ? model : null,
        duration_ms: Date.now() - t0,
        user_id: opts.userId ?? null,
      });
      return result.value;
    } catch (err2) {
      logAI({
        feature,
        provider: "openai",
        status: "error",
        model,
        duration_ms: Date.now() - t0,
        user_id: opts.userId ?? null,
      });
      throw err2;
    }
  }
}
