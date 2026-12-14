import type { Metadata } from "next";
import { PaginaEmConstrucao } from "../em-construcao";

export const metadata: Metadata = { title: "Pagamentos" };

export default function Pagina() {
  return <PaginaEmConstrucao titulo="Pagamentos" texto="Os pagamentos recebidos e por confirmar" />;
}
