import type { Metadata } from "next";
import { AvisoCotacao } from "@/components/aviso-cotacao";
import { Produtos as CartoesProdutos } from "@/components/home-4/produtos";
import { TopoPagina } from "@/components/topo-pagina";

export const metadata: Metadata = { title: "Produtos" };

export default function Produtos() {
  return (
    <>
      <AvisoCotacao />
      <TopoPagina titulo="Produtos" texto="Seis tamanhos, a mesma água. Transporte grátis para Maputo e Matola" />
      <div className="pagina pb-14">
        <CartoesProdutos grelha />
      </div>
    </>
  );
}
