"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sair as sairAcao } from "./acoes";

const itens = [
  { href: "/painel", nome: "Início", d: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z", ativo: ["/painel", "/painel/faturas"] },
  { href: "/painel/clientes", nome: "Clientes", d: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" },
  { href: "/painel/pagamentos", nome: "Pagamentos", d: "M12 3v12M7 10l5 5 5-5M4 20h16" },
  { href: "/painel/relatorios", nome: "Relatórios", d: "M9 11l2 2 4-4M4 4h16v16H4z" },
  { href: "/painel/utilizadores", nome: "Utilizadores", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" },
  { href: "/painel/mensagens", nome: "Mensagens", d: "M3 6h18v12H3zM3 7l9 6 9-6" },
  { href: "/painel/definicoes", nome: "Definições", d: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19 12l2-1-2-3.5-2.3.6a7 7 0 0 0-1.5-.9L14.7 5h-4.4L9.8 7.2a7 7 0 0 0-1.5.9L6 7.5 4 11l2 1a7 7 0 0 0 0 2l-2 1 2 3.5 2.3-.6a7 7 0 0 0 1.5.9L9.8 19h4.4l.5-2.2a7 7 0 0 0 1.5-.9l2.3.6 2-3.5-2-1z" },
];

const sair = { href: "/painel/sair", nome: "Sair", d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" };

function Icone({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function BarraPainel() {
  const caminho = usePathname();
  return (
    <aside className="sticky top-4 flex h-[calc(100vh-2rem)] w-[72px] shrink-0 flex-col items-center rounded-[28px] border border-[#e6e7f0] bg-white py-6">
      <Link href="/painel" title="Início" className="mb-10">
        <Image src="/logo.png" alt="Água Murizane" width={44} height={26} className="h-auto w-11" />
      </Link>
      <nav className="flex flex-1 flex-col items-center gap-4" aria-label="Menu do painel">
        {itens.map((item) => {
          const ativo = item.ativo ? item.ativo.includes(caminho) : caminho === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.nome}
              aria-label={item.nome}
              aria-current={ativo ? "page" : undefined}
              className={`relative grid size-11 place-items-center rounded-xl ${ativo ? "bg-azul/10 text-azul" : "text-[#1e1e2d] hover:bg-gelo"}`}
            >
              {ativo && <span className="absolute -left-[14px] top-1/2 h-10 w-1.5 -translate-y-1/2 rounded-r-full bg-azul" />}
              <Icone d={item.d} />
            </Link>
          );
        })}
      </nav>
      <form action={sairAcao}>
        <button type="submit" title={sair.nome} aria-label={sair.nome} className="grid size-11 cursor-pointer place-items-center rounded-xl text-red-600 hover:bg-red-50">
          <Icone d={sair.d} />
        </button>
      </form>
    </aside>
  );
}
