import type { Metadata } from "next";
import Image from "next/image";
import { FormularioContacto } from "@/components/formulario-contacto";
import { Icone } from "@/components/home-4/icone";
import { TopoPagina, Traco } from "@/components/topo-pagina";
import { produtos } from "@/lib/dados";

export const metadata: Metadata = { title: "Seja um revendedor" };

export default function Revenda() {
  return (
    <>
      <TopoPagina titulo="Seja um revendedor" texto="Abastecemos o seu negócio: mercearias, supermercados, lojas e distribuidores" />

      <div className="pagina grid items-start gap-8 pb-14 lg:grid-cols-[1fr_30rem]">
        <section className="min-w-0">
          <Traco />
          <h2 className="titulo">Tamanhos e <span className="text-azul">preços</span></h2>
          <div className="overflow-x-auto">
          <table className="mt-4 w-full min-w-[30rem] text-left">
            <thead>
              <tr className="border-b border-linha text-base lg:text-lg">
                <th className="p-3">Produto</th>
                <th className="p-3 text-right">Preço</th>
              </tr>
            </thead>
            <tbody className="descricao">
              {produtos.map((p) => (
                <tr key={p.id} className="even:bg-gelo">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <Image src={p.imagem} alt="" sizes="64px" className={`size-16 rounded-xl ${p.retrato ? "object-contain" : "object-cover"}`} />
                      <div>
                        <span className="block text-[15px] font-bold lg:text-base">{p.nome}</span>
                        {p.venda === "garrafa" ? "À garrafa" : p.embalagem}
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-right font-bold whitespace-nowrap">{p.preco || "Sob consulta"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <p className="descricao mt-4 flex gap-2"><Icone nome="camiao" className="mt-0.5 size-5 text-azul" />Transporte grátis para Maputo e Matola</p>
        </section>

        <section className="overflow-hidden rounded-2xl bg-gelo lg:sticky lg:top-24">
          <div className="flex min-h-[5.25rem] flex-col justify-center bg-marinho px-6 py-4 text-white">
            <h2 className="titulo-pequeno">Torne-se parceiro</h2>
            <p className="descricao text-white/80">Diga-nos quem é e o que precisa</p>
          </div>
          <div className="px-6 pt-2 pb-6">
            <FormularioContacto assunto="Quero ser revendedor" dica="Diga-nos o nome do negócio, a zona e as quantidades" />
          </div>
        </section>
      </div>
    </>
  );
}
