import type { Metadata } from "next";
import { PaginaEmConstrucao } from "../em-construcao";

export const metadata: Metadata = { title: "Mensagens" };

export default function Pagina() {
  return <PaginaEmConstrucao titulo="Mensagens" texto="As mensagens enviadas aos clientes" />;
}
