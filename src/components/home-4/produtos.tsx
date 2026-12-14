"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Adicionar } from "@/components/adicionar";
import { Icone } from "@/components/home-4/icone";
import { produtos } from "@/lib/dados";
import { alternarFavorito, useFavoritos } from "@/lib/favoritos";

// grelha: os mesmos cartões, todos à vista e sem carrossel (página «Produtos»).
export function Produtos({ so, grelha }: { so?: string[]; grelha?: boolean }) {
  const favoritos = useFavoritos();
  const lista = useRef<HTMLUListElement>(null);
  const [inicio, setInicio] = useState(0);
  const [parado, setParado] = useState(false);
  const mostrados = produtos.filter((p) => !so || so.includes(p.id));
  const n = mostrados.length;

  // Carrossel em ciclo: desliza um cartão e o primeiro passa para o fim («order»), sem salto à vista.
  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let fim: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      const ul = lista.current!;
      if (ul.scrollWidth <= ul.clientWidth + 1) return; // cabem todos
      const passo = ul.firstElementChild!.getBoundingClientRect().width + parseFloat(getComputedStyle(ul).columnGap);
      const rodar = () => {
        const andados = Math.round(ul.scrollLeft / passo);
        if (!andados) return;
        flushSync(() => setInicio((i) => (i + andados) % n));
        ul.scrollLeft -= andados * passo;
      };
      rodar();
      ul.scrollTo({ left: passo, behavior: "smooth" });
      fim = setTimeout(rodar, 800);
    }, 3000);
    return () => {
      clearInterval(id);
      clearTimeout(fim);
    };
  }, [parado, n]);

  return (
    <ul
      ref={lista}
      aria-roledescription={grelha ? undefined : "carrossel"}
      className={grelha ? "mt-8 flex flex-wrap gap-3 lg:gap-4" : "mt-5 flex gap-3 overflow-x-auto py-1 [overflow-anchor:none] [scrollbar-width:none] lg:gap-4 [&::-webkit-scrollbar]:hidden"}
      onMouseEnter={() => setParado(true)}
      onMouseLeave={() => setParado(false)}
      onFocus={() => setParado(true)}
      onBlur={() => setParado(false)}
      onTouchStart={() => setParado(true)}
      onTouchEnd={() => setParado(false)}
    >
      {mostrados.map((p, i) => {
          const favorito = favoritos.includes(p.id);
          return (
            <li key={p.id} id={`produto-${p.id}`} style={{ order: (i - (inicio % n) + n) % n }} className="group/cartao @container flex w-full shrink-0 scroll-mt-28 flex-col sm:w-[calc(50%-0.375rem)] md:w-[calc(25%-0.5625rem)] lg:w-[calc(25%-0.75rem)] overflow-hidden rounded-2xl border border-linha bg-white shadow-sm target:ring-2 target:ring-azul">
              {/* Fotos deitadas com a garrafa ao centro: enchem o cartão e só se apara fundo dos lados. */}
              <div className="group/foto relative aspect-[6/5] overflow-hidden border-b-4 border-azul bg-[#e4f0f8]">
                <Image src={p.imagem} alt={p.nome} fill sizes="(min-width: 1024px) 430px, (min-width: 640px) 65vw, 130vw" className={`${p.retrato ? "origin-top scale-[1.08] object-contain [mask-image:linear-gradient(90deg,transparent_19%,black_30%,black_70%,transparent_81%)]" : "object-cover"} transition duration-700 ease-out motion-reduce:transition-none ${p.caixa ? "" : "group-hover/foto:scale-110 motion-reduce:group-hover/foto:scale-100"}`} />
                {p.caixa && <Image src={p.caixa} alt={`Caixa de ${p.nome}`} fill sizes="(min-width: 1024px) 430px, (min-width: 640px) 65vw, 130vw" className="object-cover [clip-path:circle(0%_at_50%_85%)] transition-[clip-path,scale] duration-700 ease-in-out group-hover/cartao:scale-105 group-hover/cartao:[clip-path:circle(100%_at_50%_85%)] group-has-[:focus-visible]/cartao:[clip-path:circle(100%_at_50%_85%)] motion-reduce:transition-none motion-reduce:group-hover/cartao:scale-100" />}
                <span className="absolute top-3 left-3 rounded-full bg-azul px-2.5 py-1 text-xs font-bold text-white">{p.etiqueta}</span>
                <button type="button" aria-pressed={favorito} aria-label={`Favorito: ${p.nome}`} onClick={() => alternarFavorito(p.id)} className="absolute top-2 right-2 grid size-8 cursor-pointer place-items-center rounded-full bg-white/80 hover:bg-white">
                  <Icone nome="coracao" className={`size-5 ${favorito ? "fill-azul text-azul" : ""}`} />
                </button>
              </div>
              <div className="flex flex-1 flex-col p-3 text-center">
                <h3 className="titulo-pequeno mb-3 whitespace-nowrap text-[length:min(1.125rem,8.8cqw)] sm:text-[length:min(1.25rem,8.8cqw)] lg:text-[length:min(1.5rem,8.8cqw)]">{p.nome}</h3>
                <div className="mt-auto">
                  <Adicionar id={p.id} nome={p.nome} preco={p.preco} mais={grelha} icone={<Icone nome="carrinho" className="size-6 [stroke-width:2.2]" />} />
                </div>
              </div>
            </li>
          );
      })}
    </ul>
  );
}
