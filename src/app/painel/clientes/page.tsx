import type { Metadata } from "next";
import { PaginaEmConstrucao } from "../em-construcao";

export const metadata: Metadata = { title: "Clientes" };

export default function Pagina() {
  return <PaginaEmConstrucao titulo="Clientes" texto="Os clientes que compram água à Murizane" />;
}
