"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ABRIR_GAVETA } from "@/components/gaveta-carrinho";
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
      className={`size-8 sm:relative sm:flex sm:justify-end sm:transition-[width] sm:duration-500 sm:ease-in-out ${aberta ? "sm:w-56 lg:w-36 min-[75rem]:w-52 xl:w-60" : "sm:w-8"}`}
    >
      <input
        ref={campo}
        type="search"
        list="produtos-home-4"
        aria-label="Procurar produtos"
        placeholder="Procurar produtos…"
        tabIndex={aberta ? 0 : -1}
        onInput={(e) => e.currentTarget.setCustomValidity("")}
        className={`absolute rounded-full border border-linha bg-gelo text-sm duration-500 ease-in-out [&::-webkit-calendar-picker-indicator]:hidden! max-sm:inset-x-4 max-sm:top-full max-sm:mt-1 max-sm:h-10 max-sm:px-4 sm:inset-0 sm:h-8 sm:w-full sm:min-w-0 ${aberta ? "visible transition-[clip-path,padding] sm:pr-9 sm:pl-4 [clip-path:inset(0_0_0_0_round_9999px)]" : "invisible text-transparent placeholder:text-transparent transition-[clip-path,visibility,padding] sm:px-0 max-sm:[clip-path:inset(0_0_0_100%_round_9999px)] sm:[clip-path:inset(0_0_0_calc(100%_-_2rem)_round_9999px)]"}`}
      />
      <button
        type="submit"
        aria-label="Procurar"
        aria-expanded={aberta}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          // Aberto, o botão é um «X» que fecha; o Enter no campo (clique sem rato) deixa o formulário pesquisar.
          if (aberta && e.detail === 0 && document.activeElement === campo.current && campo.current?.value) return;
          e.preventDefault();
          // O campo tem de estar visível antes de receber o cursor.
          flushSync(() => setAberta(!aberta));
          if (aberta) campo.current?.blur();
          else campo.current?.focus();
        }}
        className={`relative grid size-8 shrink-0 cursor-pointer place-items-center rounded-full ${aberta ? "text-white sm:text-marinho" : "text-white transition-colors duration-500 hover:bg-white/15"}`}
      >
        <Icone nome={aberta ? "fechar" : "pesquisa"} className="size-[18px]" />
      </button>
    </form>
  );
}

export function MenuHome4() {
  const total = Object.values(useCarrinho()).reduce((a, b) => a + b, 0);
  const caminho = usePathname();
  const [fixa, setFixa] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);

  // A barra sai com a página e só depois desce, presa ao topo; volta ao sítio quando lá se chega outra vez.
  useEffect(() => {
    const ver = () => setFixa((antes) => scrollY > 220 || (scrollY > 40 && antes));
    const primeira = requestAnimationFrame(ver);
    addEventListener("scroll", ver, { passive: true });
    return () => {
      cancelAnimationFrame(primeira);
      removeEventListener("scroll", ver);
    };
  }, []);

  return (
    // A caixa guarda o lugar da barra, para a página não saltar quando ela se prende.
    <div className="relative z-30 h-[calc(4.5rem+1px)]">
    <header className={`home-4 border-b border-linha bg-white ${fixa ? "fixed inset-x-0 top-0 animate-[descer_350ms_ease-out] shadow-[0_6px_18px_rgb(11_47_107/0.16)]" : "relative"}`}>
      <datalist id="produtos-home-4">
        {produtos.map((p) => (
          <option key={p.id} value={p.nome} />
        ))}
      </datalist>
      <div className={`${fixa ? "h-[3.75rem]" : "h-[4.5rem]"} pagina relative flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]`}>
        <Link href="/" aria-label="Início" className="justify-self-start">
          <Image src="/logo.png" alt="Murizane — água mineral pura" width={392} height={227} className={`w-auto ${fixa ? "h-11" : "h-12 min-[360px]:h-14"}`} loading="eager" />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-6 text-[16.5px] font-semibold lg:flex xl:gap-8 xl:text-[17.5px]">
          {paginas.map((p) => (
            <Link key={p.href} href={p.href} className={`relative py-1.5 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-azul after:transition-transform after:duration-300 hover:text-azul hover:after:scale-x-100 focus-visible:after:scale-x-100 ${p.href === caminho ? "text-azul after:scale-x-100" : "after:scale-x-0"}`}>
              {p.nome}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-self-end gap-2">
          {/* Pesquisa à esquerda, «Entrar» ao centro e carrinho à direita, na mesma cápsula. */}
          <div className="flex items-center gap-1 rounded-full bg-marinho p-[3px]">
            <Pesquisa />
            <Link href="/painel" className="flex h-8 items-center gap-2 rounded-full max-[359px]:w-8 max-[359px]:justify-center max-[359px]:px-0 bg-azul px-3.5 text-[13px] font-bold text-white transition-colors hover:bg-white hover:text-marinho">
              <Icone nome="conta" className="size-[18px]" />
              <span className="max-[359px]:sr-only">Entrar</span>
            </Link>
            {/* O carrinho abre a barra lateral; o clique com Ctrl, Cmd ou botão do meio continua a ir à página. */}
            <Link
              href="/carrinho"
              aria-label={`Carrinho (${total})`}
              onClick={(e) => {
                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || caminho === "/carrinho") return;
                e.preventDefault();
                dispatchEvent(new Event(ABRIR_GAVETA));
              }}
              className="relative grid size-8 place-items-center rounded-full text-white transition-colors hover:bg-white/15">
              <Icone nome="carrinho" className="size-[18px]" />
              <span className="absolute -top-1 -right-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#7fd4f5] px-1 text-[11px] font-bold text-marinho ring-2 ring-marinho">{total}</span>
            </Link>
          </div>
          <button ref={botaoMenu} type="button" popoverTarget="menu-home-4" className="botao h-[38px] bg-marinho text-white hover:bg-azul lg:hidden">Menu</button>
        </div>
      </div>
      {/* Abre por baixo do botão «Menu», à direita, e não no fundo do ecrã. */}
      <nav
        id="menu-home-4"
        popover="auto"
        aria-label="Menu"
        onToggle={(e) => {
          if (e.newState !== "open" || !botaoMenu.current) return;
          e.currentTarget.style.top = `${botaoMenu.current.getBoundingClientRect().bottom + 8}px`;
        }}
        className="fixed top-auto right-4 bottom-auto left-auto m-0 max-h-[calc(100svh-6rem)] w-[min(20rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-linha bg-white p-0 text-marinho shadow-xl backdrop:bg-marinho/40"
      >
        {paginas.map((p) => (
          <Link key={p.href} href={p.href} aria-current={p.href === caminho ? "page" : undefined} className={`block px-5 py-3.5 text-lg font-bold odd:bg-gelo hover:text-azul ${p.href === caminho ? "text-azul" : ""}`} onClick={(e) => e.currentTarget.parentElement?.hidePopover()}>
            {p.nome}
          </Link>
        ))}
      </nav>
    </header>
    </div>
  );
}
