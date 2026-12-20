"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { countedPages, homeFolds, type VisitKind } from "@/lib/visits";

function send(caminho: string, tipo: VisitKind, origem = "") {
  const body = JSON.stringify({ caminho, tipo, origem });
  try {
    if (navigator.sendBeacon?.("/api/acesso", body)) return;
    fetch("/api/acesso", { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {
    // Counting must never disturb the visitor.
  }
}

/**
 * Anonymous visit count (D-027): tells the site's own server which page was opened and which folds of the
 * home page were reached. No cookie, no identifier, no third party.
 */
export function VisitCounter() {
  const pathname = usePathname();
  const arrived = useRef(false);

  useEffect(() => {
    if (!Object.hasOwn(countedPages, pathname)) return;
    // the previous site only says where the visit came from on its first page
    send(pathname, "pagina", arrived.current ? "" : document.referrer);
    arrived.current = true;
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;
    // A fold counts when its top passes the middle of the screen: on phones it may be taller than the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          send(entry.target.id, "secao");
        }
      },
      { rootMargin: "0px 0px -50% 0px" },
    );
    for (const id of Object.keys(homeFolds)) {
      const fold = document.getElementById(id);
      if (fold) observer.observe(fold);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
