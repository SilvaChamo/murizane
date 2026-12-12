"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import shoprite from "@/fotos/transporte-1.webp";
import mercearia from "@/fotos/transporte-2.webp";
import conveniencia from "@/fotos/transporte-3.webp";

const fotos = [
  { imagem: shoprite, alt: "Descarga de água de um camião à porta de um supermercado" },
  { imagem: mercearia, alt: "Camião da Murizane a abastecer uma mercearia" },
  { imagem: conveniencia, alt: "Entrega de água numa loja de conveniência" },
];

export function SlideTransporte() {
  const [actual, setActual] = useState(0);
  const [parado, setParado] = useState(false);

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActual((i) => (i + 1) % fotos.length), 5000);
    return () => clearTimeout(id);
  }, [actual, parado]);

  return (
    <div aria-roledescription="carrossel" className="relative aspect-[3/2] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-1/2" onMouseEnter={() => setParado(true)} onMouseLeave={() => setParado(false)} onFocus={() => setParado(true)} onBlur={() => setParado(false)}>
      <div className="absolute inset-0">
        {fotos.map((f, i) => (
          <Image key={f.alt} src={f.imagem} alt={f.alt} aria-hidden={i !== actual} fill sizes="(min-width: 768px) 640px, 100vw" className={`object-cover object-[center_60%] transition-opacity duration-700 ${i === actual ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      {/* Linha de cores entre o texto e a fotografia; no telemóvel a foto fica por baixo e não leva linha. */}
      <span aria-hidden="true" className="absolute top-10 bottom-10 -left-[3px] hidden w-1.5 rounded-full bg-gradient-to-b from-marinho via-azul to-agua md:block" />
      <div className="absolute right-3 bottom-1 flex">
        {fotos.map((f, i) => (
          <button key={f.alt} type="button" aria-label={`Mostrar a foto ${i + 1}`} aria-current={i === actual} className="flex h-8 cursor-pointer items-center px-1" onClick={() => setActual(i)}>
            <span className={`block h-2 rounded-full bg-white shadow transition-all duration-300 ${i === actual ? "w-6" : "w-2 opacity-70"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
