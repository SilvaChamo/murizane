import type { Metadata } from "next";
import { Conta } from "@/components/home-4/conta";
import { TopoPagina } from "@/components/topo-pagina";

export const metadata: Metadata = { title: "A minha conta" };

export default function PaginaConta() {
  return (
    <>
      <TopoPagina titulo="A minha conta" texto="Os seus favoritos e o carrinho, guardados neste aparelho." />
      <div className="pagina pb-14">
        <Conta />
      </div>
    </>
  );
}
