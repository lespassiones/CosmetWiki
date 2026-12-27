import type { Metadata } from "next";
import { Ailleurs } from "@/components/Ailleurs";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { BackgroundGlow } from "@/components/BackgroundGlow";

export const metadata: Metadata = { robots: { index: false, follow: true } };

/**
 * Aucune page 404 (consigne de Brian) : `cloudflare/absente.mjs` redirige avant que ceci ne s'affiche. Reste l'analyse partagée
 * (`/a/…`), dont la page part avant la réponse de la base : là, c'est la page elle-même qui emmène ailleurs, sans message.
 */
export default function NotFound() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-bg">
      <Ailleurs />
      <BackgroundGlow />
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Logo size="md" />
      </header>
      <main className="flex-1" />
      <Footer />
    </div>
  );
}
