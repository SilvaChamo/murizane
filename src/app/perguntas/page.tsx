import type { Metadata } from "next";
import { Icone } from "@/components/home-4/icone";
import { TopoPagina } from "@/components/topo-pagina";
import { empresa, perguntas } from "@/lib/dados";

export const metadata: Metadata = { title: "Perguntas frequentes" };

export default function Perguntas() {
  return (
    <>
      <TopoPagina titulo="Perguntas frequentes" texto="O que mais nos perguntam sobre a água e a entrega." />
      <div className="pagina grid items-start gap-10 pb-14 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-24">
          <nav aria-label="Temas" className="flex flex-wrap gap-2 lg:flex-col">
            {perguntas.map((g, i) => (
              <a key={g.grupo} href={`#tema-${i}`} className="rounded-full bg-gelo px-4 py-2 text-sm font-bold hover:bg-azul hover:text-white">{g.grupo}</a>
            ))}
          </nav>
          <div className="mt-6 rounded-3xl bg-marinho p-6 text-white">
            <h2 className="titulo-pequeno">Não encontrou a resposta?</h2>
            <p className="descricao mt-1">Escreva-nos ou ligue para +258 {empresa.telefones[0]}.</p>
            <a href={`https://wa.me/${empresa.whatsapp}`} target="_blank" rel="noreferrer" className="botao botao-claro mt-4 gap-2">
              <Icone nome="whatsapp" className="size-4" /> Perguntar no WhatsApp
            </a>
          </div>
        </aside>

        <div className="grid gap-10">
          {perguntas.map((g, i) => (
            <section key={g.grupo} id={`tema-${i}`} className="scroll-mt-24">
              <h2 className="mb-3 text-2xl font-extrabold sm:text-[1.75rem] lg:text-3xl">{g.grupo}</h2>
              <div className="overflow-hidden rounded-2xl border border-linha">
                {g.itens.map(([pergunta, resposta], j) => (
                  <details key={pergunta} open={i === 0 && j === 0} className="group even:bg-gelo">
                    <summary className="titulo-pequeno flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:text-azul [&::-webkit-details-marker]:hidden">
                      {pergunta}
                      <Icone nome="baixo" className="size-5 text-azul transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="descricao px-5 pb-4">{resposta}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
