import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/api/indexnow/route";
import { submitToIndexNow } from "@/lib/indexnow";
import { SITE_URL } from "@/lib/siteUrl";

/** IndexNow est simulé : aucun envoi réel ne part de ces tests. */
function indexNowRepond(status: number) {
  const envoi = vi.fn(async () => new Response(status === 200 ? "" : "refus", { status }));
  vi.stubGlobal("fetch", envoi);
  return envoi;
}

const appelDuCron = () =>
  GET(new NextRequest(`${SITE_URL}/api/indexnow`, { headers: { authorization: "Bearer secret-de-test" } }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("IndexNow dit la vérité", () => {
  it("un refus 429 n'est pas un envoi réussi", async () => {
    indexNowRepond(429);
    const r = await submitToIndexNow([`${SITE_URL}/faq`]);
    expect(r).toMatchObject({ ok: false, submitted: 0, statuses: [429] });
    expect(r.errors).toHaveLength(1);
  });

  it("une liste sans aucune adresse du site n'est pas un envoi réussi", async () => {
    const envoi = indexNowRepond(200);
    expect(await submitToIndexNow(["https://ailleurs.example/page"])).toMatchObject({ ok: false, submitted: 0 });
    expect(envoi).not.toHaveBeenCalled();
  });

  it("le cron reçoit 502 quand IndexNow refuse, 200 quand il accepte", async () => {
    vi.stubEnv("CRON_SECRET", "secret-de-test");
    indexNowRepond(429);
    expect((await appelDuCron()).status).toBe(502);
    indexNowRepond(200);
    expect((await appelDuCron()).status).toBe(200);
  });
});
