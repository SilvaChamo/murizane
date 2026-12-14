"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// O painel (/painel) não mostra o cabeçalho nem o rodapé do site.
export function SiteOuPainel({ cabecalho, rodape, children }: { cabecalho: ReactNode; rodape: ReactNode; children: ReactNode }) {
  const caminho = usePathname();
  if (caminho === "/painel" || caminho.startsWith("/painel/")) {
    return <main className="flex min-h-screen flex-1 flex-col">{children}</main>;
  }
  return (
    <>
      {cabecalho}
      <main className="flex-1">{children}</main>
      {rodape}
    </>
  );
}
