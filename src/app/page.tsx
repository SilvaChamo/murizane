import Link from "next/link";
import { DaFonteAMesa } from "@/components/fonte";
import { Banner } from "@/components/home-4/banner";
import { Icone } from "@/components/home-4/icone";
import { Momentos } from "@/components/home-4/momentos";
import { Newsletter } from "@/components/home-4/newsletter";
import { Produtos } from "@/components/home-4/produtos";
import { DuasCores, Traco } from "@/components/topo-pagina";
import { SlideTransporte } from "@/components/home-4/slide-transporte";
import { empresa } from "@/lib/dados";

function Cabeca({ titulo, ligacao, descricao }: { titulo: string; ligacao?: string; descricao?: string }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <Traco />
        <h2 className="titulo text-[28px] sm:text-[44px] md:text-[56px]"><DuasCores texto={titulo} /></h2>
        {descricao && <p className="descricao text-[15px] sm:text-base lg:text-lg">{descricao}</p>}
      </div>
      {ligacao && (
        <Link href="/produtos" className="flex items-center gap-2 pb-1 text-sm font-bold hover:text-azul sm:text-base">
          {ligacao} <Icone nome="seta" className="size-4" />
        </Link>
      )}
    </div>
  );
}

const vantagens = [
  { icone: "camiao", titulo: "Transporte grátis", texto: "Para Maputo e Matola" },
  { icone: "escudo", titulo: "Água analisada", texto: "Ensaios de laboratório" },
  { icone: "retorno", titulo: "Garrafão retornável", texto: "De 18,9 litros" },
  { icone: "telefone", titulo: "Fale connosco", texto: `+258 ${empresa.telefones[0]}` },
] as const;

export default function Inicio() {
  return (
    <div className="home-4">
      <Banner />

      <section className="pagina py-10">
        <Cabeca titulo="Os nossos produtos" ligacao="Ver produtos" />
        <Produtos />
      </section>

      {/* A margem de cima vem da secção anterior: fica igual à de baixo. */}
      <section className="pb-10">
        <div className="pagina">
          <div className="relative flex flex-col overflow-hidden rounded-2xl bg-gelo md:min-h-72 md:flex-row">
            <div className="relative flex flex-col justify-center p-6 md:w-1/2 lg:p-10">
              <p className="w-fit rounded-full bg-white px-3 py-1 text-xs font-bold sm:text-sm">Entrega sem custo</p>
              <h2 className="titulo text-[28px] sm:text-[44px] md:text-[56px] mt-3">
                Transporte <span className="text-azul">grátis</span>
              </h2>
              <p className="mt-1 text-base lg:text-lg">Para Maputo e Matola, em casa ou no escritório</p>
              <Link href="/produtos" className="botao mt-5 w-fit gap-2 bg-marinho hover:bg-azul">
                Fazer encomenda <Icone nome="seta" className="size-4" />
              </Link>
            </div>
            <SlideTransporte />
          </div>
        </div>
      </section>

      <DaFonteAMesa />

      <section className="pagina pt-10">
        <Cabeca titulo="Tamanho por ocasião" descricao="Oferecemos diferentes medidas de garrafas para cada momento, dentro ou fora de casa" />
        <Momentos />
      </section>

      <section aria-label="Vantagens" className="pagina py-8">
        <ul className="grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-linha">
          {vantagens.map((v) => (
            <li key={v.titulo} className="flex items-center gap-3 lg:justify-center">
              <Icone nome={v.icone} className="size-8" />
              <div>
                <h3 className="titulo-pequeno">{v.titulo}</h3>
                {v.icone === "telefone" ? (
                  <a href={`tel:+258${empresa.telefones[0].replaceAll(" ", "")}`} className="descricao hover:text-azul">{v.texto}</a>
                ) : (
                  <p className="descricao">{v.texto}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Newsletter />
    </div>
  );
}
