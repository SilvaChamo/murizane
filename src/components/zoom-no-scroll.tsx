"use client";

import { useEffect, useRef, useState } from "react";

/** Sempre que chega ao meio do ecrã, a descer ou a subir, o conteúdo cresce no próprio lugar, com o fundo escurecido; nos ecrãs grandes passa um pouco a largura do conteúdo. */
export function ZoomNoScroll({ children }: { children: React.ReactNode }) {
  const lugar = useRef<HTMLDivElement>(null);
  const [noPonto, setNoPonto] = useState(false);

  useEffect(() => {
    // A margem deixa só uma faixa a meio do ecrã: é o «ponto».
    const observador = new IntersectionObserver(([e]) => setNoPonto(e.isIntersecting), { rootMargin: "-45% 0px" });
    observador.observe(lugar.current!);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={lugar}>
      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-20 bg-marinho/60 transition-opacity duration-700 motion-reduce:hidden ${noPonto ? "opacity-100" : "opacity-0"}`} />
      <div className={`relative z-[25] transition-[scale] duration-700 ease-out motion-reduce:scale-100! ${noPonto ? "scale-105 min-[90rem]:scale-110" : "scale-100"}`}>{children}</div>
    </div>
  );
}
