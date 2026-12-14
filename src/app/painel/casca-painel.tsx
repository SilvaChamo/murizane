"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { BarraPainel } from "./barra-painel";

// As páginas de entrada, registo e recuperação ficam sem barra lateral; o resto do painel tem a barra.
export function CascaPainel({ children }: { children: ReactNode }) {
  const caminho = usePathname();
  if (["/painel/entrar", "/painel/registar", "/painel/recuperar"].includes(caminho)) return <div className="min-h-screen bg-[#f4f5fb]">{children}</div>;
  return (
    <div className="flex min-h-screen gap-4 bg-[#f4f5fb] p-4">
      <BarraPainel />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
