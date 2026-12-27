"use client";

import { useEffect } from "react";
import { destination } from "@/cloudflare/absente.mjs";

/** Emmène tout de suite vers une vraie page, sans laisser l'adresse morte dans l'historique. */
export function Ailleurs() {
  useEffect(() => {
    window.location.replace(destination(window.location.pathname));
  }, []);
  return null;
}
