"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icone } from "@/components/home-4/icone";
import { Onda } from "@/components/onda";
import ondas from "@/fotos/hero-1.webp";
import gelo from "@/fotos/hero-2.webp";
import escritorio from "@/fotos/hero-3.webp";
import praia from "@/fotos/hero-praia.webp";

// Os títulos seguem os cartazes da pasta Hero/referencia.
const slides = [
  {
    etiqueta: "Lucro que cresce",
    titulo: ["Seja um revendedor", "Murizane"],
    texto: "Abastecemos o seu negócio: mercearias, supermercados, lojas e distribuidores",
    accao: "Torne-se parceiro",
    href: "/revenda",
    imagem: ondas,
    // Um pouco para a direita, para as garrafas não ficarem em cima do texto.
    afastada: true,
    // O azul da borda esquerda da fotografia, que continua em ecrãs muito largos.
    fundo: "#002f5f",
    alt: "Garrafão e garrafas de Água Murizane",
    escuro: true,
  },
  {
    etiqueta: "Gelada ou natural",
    titulo: ["Como você prefere?", "Gelada ou natural"],
    texto: "O sabor puro da natureza, sempre fresco consigo",
    accao: "Ver produtos",
    href: "/produtos",
    imagem: gelo,
    fundo: "#00285f",
    alt: "Garrafas de 1,5 L e 0,5 L sobre cubos de gelo",
    escuro: true,
  },
  {
    etiqueta: "Para o seu escritório",
    titulo: ["Mais hidratação,", "mais produtividade"],
    texto: "A energia e frescura que a sua empresa precisa todos os dias",
    accao: "Fazer encomenda",
    href: "/produtos",
    imagem: escritorio,
    fundo: "#eef2f1",
    alt: "Dispensador com garrafão de Água Murizane num escritório",
    escuro: false,
  },
  {
    etiqueta: "Há mais de 12 anos",
    titulo: ["Água mineral pura", "na sua mesa"],
    texto: "Captada a 68 metros de profundidade, sem gás, em garrafas e garrafão",
    accao: "Encomendar",
    href: "/produtos",
    imagem: praia,
    fundo: "#8bbace",
    // Foto panorâmica: enche o banner de lado a lado em vez de encostar à direita.
    panoramica: true,
    veu: "opacity-100",
    alt: "Jovens na praia com uma geleira de Água Murizane",
    escuro: false,
  },
];

export function Banner() {
  const [actual, setActual] = useState(0);
  const [parado, setParado] = useState(false);
  const { escuro, accao, href, panoramica } = slides[actual];

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActual((i) => (i + 1) % slides.length), 6000);
    return () => clearTimeout(id);
  }, [actual, parado]);

  return (
    <section>
      {/* O banner ocupa a janela toda, com o texto na largura do conteúdo. No computador a foto enche a altura e o que sobra sai pela esquerda, onde só há fundo; em ecrãs muito largos a altura pára em 52rem, a foto encosta à direita e a cor do fundo dela enche o resto. */}
      <div
        aria-roledescription="carrossel"
        className={`relative flex w-full flex-col overflow-hidden bg-gelo text-marinho transition-colors duration-700 lg:aspect-[1344/800] lg:max-h-[52rem] lg:justify-center ${escuro ? "lg:text-white" : ""}`}
        onMouseEnter={() => setParado(true)}
        onMouseLeave={() => setParado(false)}
        onFocus={() => setParado(true)}
        onBlur={() => setParado(false)}
      >
        <div className="relative aspect-[1344/1000] sm:aspect-[1344/800] lg:absolute lg:inset-0 lg:aspect-auto">
          {slides.map((s, i) => (
            <div key={s.alt} aria-hidden={i !== actual} className={`absolute inset-0 transition-opacity duration-700 ${i === actual ? "opacity-100" : "opacity-0"}`} style={{ backgroundColor: s.fundo }}>
              <div className={s.panoramica ? "absolute inset-0" : `absolute inset-0 lg:left-auto lg:aspect-[1344/635] min-[85rem]:[mask-image:linear-gradient(to_right,transparent,black_15%)] ${s.afastada ? "lg:translate-x-[10%]" : ""}`}>
                <Image src={s.imagem} alt={s.alt} fill sizes={s.panoramica ? "(min-width: 64rem) 100vw, 170vw" : "(min-width: 64rem) 1700px, 170vw"} className={`object-cover ${s.panoramica ? "object-[75%_30%] lg:object-[65%_30%]" : "object-[90%_center] lg:object-center"}`} loading={i === 0 ? "eager" : "lazy"} />
              </div>
              {/* Sobreposição clara do lado do texto, só nas fotos onde as letras se perdem. */}
              {s.veu && <div className={`absolute inset-0 hidden bg-[linear-gradient(to_right,rgb(255_255_255/0.95),rgb(255_255_255/0.92)_20%,rgb(255_255_255/0.82)_34%,rgb(255_255_255/0.66)_44%,rgb(255_255_255/0.46)_53%,rgb(255_255_255/0.27)_61%,rgb(255_255_255/0.13)_69%,rgb(255_255_255/0.04)_76%,transparent_84%)] lg:block ${s.veu}`} />}
            </div>
          ))}
        </div>
        <div className="pagina relative">
          <div className="flex flex-col py-6 lg:w-1/2 lg:py-10 lg:pr-24 xl:py-12">
            <div className="grid">
              {slides.map((s, i) => {
                const Titulo = i === 0 ? "h1" : "h2";
                return (
                  <div key={s.alt} inert={i !== actual} className={`col-start-1 row-start-1 self-end ${i === actual ? "entra" : "invisible"}`}>
                    <p className={`flex w-fit items-center gap-3 py-1 text-xs font-bold tracking-wide text-azul uppercase sm:text-sm ${s.escuro ? "lg:text-[#7fd4f5] lg:[text-shadow:0_1px_2px_rgb(7_29_69/0.7)]" : ""}`}>
                      <span aria-hidden="true" className="relative flex size-2 shrink-0">
                        <span className="absolute size-full animate-ping rounded-full bg-current opacity-75 motion-reduce:animate-none" />
                        <span className="size-2 rounded-full bg-current" />
                      </span>
                      {s.etiqueta}
                    </p>
                    <Titulo className={`mt-4 text-[min(38px,10vw)] leading-[1.08] font-extrabold tracking-tight sm:text-[42px] lg:text-[43px] min-[75rem]:text-[67px] ${s.escuro ? "lg:[text-shadow:0_2px_3px_rgb(7_29_69/0.6)]" : ""}`}>
                      <span className="block min-[75rem]:whitespace-nowrap">{s.titulo[0]}</span>{" "}
                      <span className={`block min-[75rem]:whitespace-nowrap text-azul ${s.escuro ? "lg:text-[#7fd4f5]" : ""}`}>{s.titulo[1]}</span>
                    </Titulo>
                    <p className={`mt-4 max-w-md text-base lg:text-lg ${s.escuro ? "lg:[text-shadow:0_1px_2px_rgb(7_29_69/0.7)]" : ""}`}>{s.texto}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={href} className="botao gap-2">
                {accao} <Icone nome="seta" className="size-4" />
              </Link>
              <Link href="/sobre" className="botao botao-claro text-marinho ring-marinho">Conhecer a água</Link>
            </div>
            <ul className={`${escuro ? "lg:[filter:drop-shadow(0_2px_3px_rgb(7_29_69/0.75))]" : panoramica ? "lg:[text-shadow:0_1px_2px_rgb(7_29_69/0.55)]" : ""} mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold sm:flex-nowrap sm:text-[15px] sm:whitespace-nowrap lg:gap-x-3 lg:text-[13px] min-[75rem]:gap-x-4 min-[75rem]:text-[13px] xl:gap-x-4 xl:text-[15px]`}>
              <li className="flex items-center gap-2"><Icone nome="gota" />68 m de profundidade</li>
              <li className="flex items-center gap-2"><Icone nome="escudo" />Análises de laboratório</li>
              <li className="flex items-center gap-2"><Icone nome="camiao" />Transporte grátis</li>
            </ul>
            <div className="mt-4 flex items-center">
              {slides.map((s, i) => (
                <button key={s.alt} type="button" aria-label={`Mostrar: ${s.titulo.join(" ")}`} aria-current={i === actual} className="flex h-8 cursor-pointer items-center px-1" onClick={() => setActual(i)}>
                  <span className={`block h-2 rounded-full transition-all duration-300 ${i === actual ? "w-6" : "w-2 opacity-40"} bg-azul ${escuro ? "lg:bg-white" : ""}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* A onda da Home 1 no fundo do banner; no telemóvel vem depois do texto, para não o tapar. */}
        <div className="pointer-events-none relative lg:absolute lg:inset-x-0 lg:bottom-0">
          <Onda transparente />
        </div>
      </div>
    </section>
  );
}
