import type { Metadata } from "next";
import { PaginaEmConstrucao } from "../em-construcao";

export const metadata: Metadata = { title: "Relatórios" };

export default function Pagina() {
  return <PaginaEmConstrucao titulo="Relatórios" texto="Resumos de vendas e de cobranças" />;
}
