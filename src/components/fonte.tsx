"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import escritorio from "@/fotos/escritorio.webp";
import { Icone } from "@/components/home-4/icone";
import { passos } from "@/lib/dados";

const icones = ["gota", "deposito", "filtro", "garrafa", "etiqueta", "camiao"] as const; // um por passo

// A foto do dispensador fica sobre fundo azul-bebé e cada passo num cartão, tudo só com «sticky» (nada se mexe por JavaScript durante
// o scroll): o título fica, os cartões param 10px uns abaixo dos outros e o fim da secção sobe com a página, sempre 100px abaixo do
// último cartão. No telemóvel (ou ecrã baixo) são os passos que se fixam por baixo do cabeçalho.
export function DaFonteAMesa() {
  const linha = useRef<HTMLDivElement>(null);
  const bloco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = linha.current!;
    const ver = () => {
      const b = bloco.current;
      if (!b) return; // saiu da página antes de as letras carregarem
      const itens = [...el.querySelectorAll("li")];
      // Todos com a altura do maior, para largarem ao mesmo tempo.
      const alto = Math.max(...itens.map((item) => (item.lastElementChild as HTMLElement).offsetHeight));
      itens.forEach((item) => (item.style.minHeight = `${alto}px`));
      const topo = document.querySelector("header")?.offsetHeight ?? 65; // o cabeçalho preso
      const coluna = b.firstElementChild as HTMLElement;
      const baralho = alto + (itens.length - 1) * 10;
      const preso = innerWidth >= 768 && Math.max(coluna.offsetHeight, baralho) + 150 <= innerHeight - topo;
      coluna.style.top = preso ? `${topo + 100}px` : "";
      itens.forEach((item, i) => {
        item.style.top = preso ? `${topo + 100 + i * 10}px` : "";
        // Margem por baixo (compensada por cima) para os cartões do baralho largarem todos ao mesmo tempo.
        item.style.marginBottom = preso ? `${(itens.length - 1 - i) * 10}px` : "";
        item.style.marginTop = preso && i ? `${-(itens.length - i) * 10}px` : "";
      });
    };
    ver();
    document.fonts.ready.then(ver);
    addEventListener("resize", ver);
    return () => removeEventListener("resize", ver);
  }, []);

  return (
    <section className="relative overflow-clip bg-[linear-gradient(135deg,#ddf0fc,#fff_28%,#d3ebfb_52%,#fff_76%,#ddf0fc)] py-[100px] text-marinho [clip-path:inset(0)]">
      {/* A foto fica parada atrás enquanto a secção passa, como no banner do topo. */}
      <div className="fixed inset-0 -z-10">
        <Image src={escritorio} alt="" fill sizes="(max-width: 767px) 1900px, 100vw" className="object-cover opacity-20" />
      </div>
      <div ref={bloco} className="pagina grid gap-10 max-md:gap-[100px] md:grid-cols-[2fr_3fr] lg:grid-cols-[minmax(0,1fr)_37rem] min-[75rem]:grid-cols-[min-content_37rem] min-[75rem]:justify-center">
        <div className="md:sticky md:top-20 md:self-start">
          <p className="font-titulo text-7xl leading-none font-extrabold sm:text-8xl">68 m</p>
          <h2 className="titulo mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] min-[75rem]:whitespace-nowrap xl:text-[2.875rem]">Da fonte até à sua mesa</h2>
          <p className="texto lg:text-lg">É a profundidade do aquífero de onde vem a Água Murizane. Daí até si são seis passos.</p>
        </div>
        <div>
          <div ref={linha} className="relative">
            {/* A haste que atravessa os cartões, por trás deles, do início ao fim da secção (que a corta). */}
            <div aria-hidden="true" className="absolute -top-[84px] -bottom-[100vh] left-[22px] w-2.5 -translate-x-1/2 rounded-full bg-gradient-to-r from-slate-400 via-white to-slate-400 md:-top-[100vh]" />
            <ol className="relative flex flex-col gap-3">
              {passos.map(([nome, descricao], i) => (
                <li key={nome} className="sticky top-20 flex items-center gap-5">
                  {/* Moldura azul com o painel branco dentro; a aba da esquerda abraça a haste. */}
                  <div className="relative w-full max-w-[37rem] self-stretch rounded-xl bg-gradient-to-r from-marinho to-agua py-2.5 pr-5 pl-3 before:pointer-events-none before:absolute before:inset-y-0 before:right-0 before:left-14 before:rounded-xl before:shadow-[0_-3px_10px_rgb(11_47_107/0.15),0_10px_18px_rgb(11_47_107/0.18)]">
                    <div className="relative flex h-full items-center gap-3 rounded bg-white py-2.5 pr-3 pl-10 text-marinho shadow-[0_2px_8px_rgb(0_0_0/0.2)] lg:gap-4 lg:pr-4 lg:pl-12">
                      <div className="flex shrink-0 flex-col items-center self-stretch justify-center border-r border-marinho/20 pr-3 lg:pr-5">
                        <span className="font-titulo text-3xl leading-none font-extrabold lg:text-4xl">0{i + 1}</span>
                        <span className="text-xs font-bold lg:text-sm">Passo</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg leading-tight! font-bold text-azul sm:text-xl lg:text-2xl">{nome}</h3>
                        <p className="descricao mt-0.5 leading-snug text-marinho/80">{descricao}</p>
                      </div>
                      <Icone nome={icones[i]} className="hidden size-9 text-azul lg:block" />
                    </div>
                    {/* Troço da barra metálica: por cima da moldura do cartão e por baixo do cartãozinho. */}
                    <span aria-hidden="true" className="absolute inset-y-0 left-[17px] w-2.5 bg-gradient-to-r from-slate-400 via-white to-slate-400" />
                    <span aria-hidden="true" className="absolute top-0 bottom-2.5 left-2 w-7 rounded-sm bg-[linear-gradient(90deg,var(--color-azul),var(--color-agua)_40%,var(--color-agua)_60%,var(--color-azul))]" />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
