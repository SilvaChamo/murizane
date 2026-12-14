import type { Metadata } from "next";
import { PaginaEmConstrucao } from "../em-construcao";

export const metadata: Metadata = { title: "Definições" };

export default function Pagina() {
  return <PaginaEmConstrucao titulo="Definições" texto="Dados da empresa e do painel" />;
}
