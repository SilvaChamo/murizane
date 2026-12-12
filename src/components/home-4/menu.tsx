"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icone } from "@/components/home-4/icone";
import { useCarrinho } from "@/lib/carrinho";
import { paginas, produtos } from "@/lib/dados";

// Sem acentos, com «1,5» e «5 L» escritos sempre da mesma maneira.
const simples = (t: string) => t.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll(".", ",").replace(/(\d)\s*(ml|l)\b/g, "$1 $2").trim();

function procurar(e: React.SubmitEvent<HTMLFormElement>) {
  e.preventDefault();
  const campo = e.currentTarget.querySelector("input")!;
  const termo = simples(campo.value);
  // O espaço antes do termo evita que «5 L» encontre «1,5 L».
  const achado = termo && produtos.find((p) => ` ${simples(`${p.nome} ${p.categoria} ${p.embalagem}`)}`.includes(` ${termo}`));
  if (achado) {
    campo.blur();
    // O cartão tem de estar à vista: o Next guarda escondidas as páginas anteriores.
    const cartao = [...document.querySelectorAll(`[id="produto-${achado.id}"]`)].find((e) => e.checkVisibility());
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- carregamento completo para o :target marcar o cartão
    if (!cartao) return location.assign(`/produtos#produto-${achado.id}`);
    location.hash = `produto-${achado.id}`; // o :target marca o cartão encontrado
    cartao.scrollIntoView({ block: "center" });
  } else {
    campo.setCustomValidity("Não há produtos com esse nome.");
    campo.reportValidity();
  }
}

// Recolhida num ícone; ao carregar, o campo abre para a esquerda (no telemóvel, por baixo do cabeçalho).
function Pesquisa() {
  const [aberta, setAberta] = useState(false);
  const campo = useRef<HTMLInputElement>(null);

  return (
    <form
      role="search"
      onSubmit={procurar}
      onBlur={(e) => e.currentTarget.contains(e.relatedTarget) || setAberta(false)}
      onKeyDown={(e) => e.key === "Escape" && campo.current?.blur()}
      className="size-10 sm:relative"
    >
      <input
        ref={campo}
        type="search"
        list="produtos-home-4"
        aria-label="Procurar produtos"
        placeholder="Procurar produtos…"
        tabIndex={aberta ? 0 : -1}
        onInput={(e) => e.currentTarget.setCustomValidity("")}
        className={`absolute h-10 rounded-full border border-linha bg-gelo text-sm transition-[width,opacity] duration-300 [&::-webkit-calendar-picker-indicator]:hidden! max-sm:inset-x-4 max-sm:top-[4.75rem] max-sm:px-4 sm:top-0 sm:right-0 ${aberta ? "opacity-100 sm:w-72 sm:pr-11 sm:pl-4" : "pointer-events-none opacity-0 sm:w-10"}`}
      />
      <button
        type="submit"
        aria-label="Procurar"
        aria-expanded={aberta}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          if (aberta && campo.current?.value) return;
          e.preventDefault();
          setAberta(!aberta);
          if (aberta) campo.current?.blur();
          else campo.current?.focus();
        }}
        className="relative grid size-10 cursor-pointer place-items-center rounded-full hover:bg-gelo"
      >
        <Icone nome="pesquisa" className="size-6" />
      </button>
    </form>
  );
}

export function MenuHome4() {
  const total = Object.values(useCarrinho()).reduce((a, b) => a + b, 0);
  const caminho = usePathname();

  return (
    <header className="home-4 sticky top-0 z-30 border-b border-linha bg-white">
      <datalist id="produtos-home-4">
        {produtos.map((p) => (
          <option key={p.id} value={p.nome} />
        ))}
      </datalist>
      <div className="pagina relative flex h-[4.5rem] items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Início" className="justify-self-start">
          <Image src="/logo.png" alt="Murizane — água mineral pura" width={392} height={227} className="h-12 w-auto" loading="eager" />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-6 text-[15px] font-semibold lg:flex xl:gap-8 xl:text-base">
          {paginas.map((p) => (
            <Link key={p.href} href={p.href} className={`border-b-2 py-1 hover:text-azul ${p.href === caminho ? "border-azul text-azul" : "border-transparent"}`}>
              {p.nome}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-self-end gap-2">
          <Pesquisa />
          <Link href="/conta" aria-label="A minha conta" className="grid size-10 place-items-center rounded-full hover:bg-gelo">
            <Icone nome="conta" className="size-6" />
          </Link>
          <Link href="/carrinho" aria-label={`Carrinho (${total})`} className="relative grid size-10 place-items-center rounded-full hover:bg-gelo">
            <Icone nome="carrinho" className="size-6" />
            <span className="absolute top-0 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-azul px-1 text-[11px] font-bold text-white">{total}</span>
          </Link>
          <button type="button" popoverTarget="menu-home-4" className="botao botao-claro h-10 lg:hidden">Menu</button>
        </div>
      </div>
      <nav id="menu-home-4" popover="auto" aria-label="Menu" className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[80svh] w-full overflow-y-auto border-t border-linha bg-white p-0 text-marinho shadow-lg backdrop:bg-marinho/40">
        {paginas.map((p) => (
          <Link key={p.href} href={p.href} className="block px-4 py-3 text-[15px] font-bold odd:bg-gelo" onClick={(e) => e.currentTarget.parentElement?.hidePopover()}>
            {p.nome}
          </Link>
        ))}
      </nav>
    </header>
  );
}
