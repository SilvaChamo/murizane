import type { Metadata } from "next";
import { Encomenda } from "@/components/encomenda";
import { TopoPagina } from "@/components/topo-pagina";

export const metadata: Metadata = { title: "Carrinho" };

export default function PaginaCarrinho() {
  return (
    <>
      <TopoPagina titulo="O seu carrinho" texto="Confirme as quantidades e diga-nos onde entregar." />
      <div className="pagina pb-14">
        <Encomenda />
      </div>
    </>
  );
}
