"use client";

import { useState } from "react";
import { Icone } from "@/components/home-4/icone";
import { empresa, perguntas } from "@/lib/dados";

// Os temas são separadores: há sempre um activo e só as perguntas dele ficam à vista.
export function TemasPerguntas() {
  const [activo, setActivo] = useState(0);

  return (
    <div className="pagina grid items-start gap-8 pb-14 lg:grid-cols-[21rem_1fr]">
      {/* No telemóvel o cartão de ajuda vai para o fim, para as respostas ficarem logo a seguir aos botões. */}
      <aside className="max-lg:contents lg:sticky lg:top-24">
        <nav aria-label="Temas" className="flex flex-wrap gap-2 lg:flex-col lg:gap-4">
          {perguntas.map((g, i) => (
            <button key={g.grupo} type="button" aria-pressed={i === activo} aria-controls={`tema-${i}`} onClick={() => setActivo(i)} className={`cursor-pointer rounded-full px-5 py-2.5 text-center text-[15px] font-bold text-white transition-colors sm:text-base lg:text-[17px] ${i === activo ? "bg-marinho" : "bg-azul hover:bg-marinho"}`}>
              {g.grupo}
            </button>
          ))}
        </nav>
        <div className="rounded-2xl bg-marinho px-4 py-6 text-center text-white max-lg:order-last lg:mt-4">
          <h2 className="titulo-pequeno lg:whitespace-nowrap">Não encontrou a resposta?</h2>
          <p className="descricao mt-1">Escreva-nos ou ligue para <span className="whitespace-nowrap">+258 {empresa.telefones[0]}</span></p>
          <a href={`https://wa.me/${empresa.whatsapp}`} target="_blank" rel="noreferrer" className="botao botao-claro mt-4 gap-2">
            <Icone nome="whatsapp" className="size-4" /> Perguntar no WhatsApp
          </a>
        </div>
      </aside>

      <div>
        {perguntas.map((g, i) => (
          <section key={g.grupo} id={`tema-${i}`} hidden={i !== activo}>
            <h2 className="sr-only">{g.grupo}</h2>
            <div className="grid gap-4">
              {g.itens.map(([pergunta, resposta]) => (
                <article key={pergunta} className="overflow-hidden rounded-2xl border border-linha">
                  <h3 className="bg-gelo px-5 py-3 text-base leading-tight font-bold sm:text-lg lg:text-xl">{pergunta}</h3>
                  <p className="descricao px-5 py-4">{resposta}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
