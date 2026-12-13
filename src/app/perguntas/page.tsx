import type { Metadata } from "next";
import { TemasPerguntas } from "@/components/temas-perguntas";
import { TopoPagina } from "@/components/topo-pagina";

export const metadata: Metadata = { title: "Perguntas frequentes" };

export default function Perguntas() {
  return (
    <>
      <TopoPagina titulo="Perguntas frequentes" texto="O que mais nos perguntam sobre a água e a entrega." />
      <TemasPerguntas />
    </>
  );
}
