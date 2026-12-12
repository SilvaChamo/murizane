"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import emCasa from "@/fotos/em-casa.jpg";
import cozinha from "@/fotos/cozinha.webp";
import escritorio from "@/fotos/hero-3.webp";
import praia from "@/fotos/hero-praia.webp";

// Mais do que uma foto: o cartão alterna entre elas.
const momentos: { produto: string; nome: string; texto: string; tamanhos: string[]; fotos: { src: StaticImageData; foco: string }[] }[] = [
  { produto: "5l", nome: "Em casa", texto: "Para a mesa de todos os dias e para o dispensador da família.", tamanhos: ["5 L", "12 L", "18,9 L"], fotos: [{ src: emCasa, foco: "object-[50%_8%]" }, { src: cozinha, foco: "object-[42%_center]" }] },
  { produto: "350ml", nome: "Na praia e em passeio", texto: "Garrafas que cabem na geleira e na mochila.", tamanhos: ["350 ml", "0,5 L", "1,5 L"], fotos: [{ src: praia, foco: "object-[72%_center]" }] },
  { produto: "18l", nome: "No escritório", texto: "Garrafão no dispensador e garrafas para as reuniões.", tamanhos: ["0,5 L", "12 L", "18,9 L"], fotos: [{ src: escritorio, foco: "object-[82%_center]" }] },
];

// No computador o primeiro painel está aberto; o apontado abre e os outros encolhem; no telemóvel ficam uns por baixo dos outros, já com tudo à vista.
export function Momentos() {
  const [aberto, setAberto] = useState(0);
  const [passo, setPasso] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const relogio = setInterval(() => setPasso((n) => n + 1), 5000);
    return () => clearInterval(relogio);
  }, []);

  return (
    <ul className="mt-5 flex flex-col gap-3 md:h-[340px] md:flex-row lg:gap-4" onMouseLeave={() => setAberto(0)}>
      {momentos.map((m, i) => (
        <li key={m.nome} onMouseEnter={() => setAberto(i)} onFocus={() => setAberto(i)} className={`flex min-w-0 md:basis-0 md:transition-[flex-grow] md:duration-500 md:ease-out motion-reduce:transition-none ${i === aberto ? "md:grow-[2.2]" : "md:grow"}`}>
          <a href={`/produtos#produto-${m.produto}`} className="relative flex aspect-[3/2] w-full flex-col justify-end overflow-hidden rounded-2xl p-5 text-white md:aspect-auto">
            {m.fotos.map((f, n) => (
              <Image key={f.src.src} src={f.src} alt="" fill sizes="(min-width: 768px) 1100px, 180vw" className={`object-cover transition-opacity duration-1000 ${f.foco} ${n === passo % m.fotos.length ? "" : "opacity-0"}`} />
            ))}
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-marinho from-10% via-marinho/55 via-45% to-transparent to-75%" />
            <span className="relative block max-w-[17rem]">
              <span className="titulo-pequeno block font-titulo font-extrabold">{m.nome}</span>
              <span className="descricao mt-1 block leading-snug">{m.texto}</span>
              <span className="mt-3 flex flex-wrap gap-1.5">
                {m.tamanhos.map((t) => (
                  <span key={t} className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-marinho">{t}</span>
                ))}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
