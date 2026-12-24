import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2026-06-24.dahlia",
  // Sur Cloudflare, le client par défaut (node:https) reste figé : passer par fetch.
  httpClient: Stripe.createFetchHttpClient(),
});

export const STRIPE_PRICES = {
  monthly: process.env.STRIPE_PRICE_MONTHLY!,
  yearly: process.env.STRIPE_PRICE_YEARLY!,
  creditPack: process.env.STRIPE_PRICE_CREDIT_PACK!,
} as const;
