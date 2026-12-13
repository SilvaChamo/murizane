import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icone } from "@/components/home-4/icone";
import { TopoPagina } from "@/components/topo-pagina";
import mar from "@/fotos/fundo-mar.webp";
import { empresa } from "@/lib/dados";

export const metadata: Metadata = { title: "Sobre nós" };

const cuidados = [
  { icone: "filtro", titulo: "Higiene no processamento", texto: "Mantemos os locais de processamento em óptimas condições de higiene, para evitar a contaminação." },
  { icone: "escudo", titulo: "Água protegida", texto: "Conservamos a água protegida da luz e de substâncias nocivas." },
  { icone: "gota", titulo: "Análises de laboratório", texto: "Certificamos a qualidade que chega ao cliente." },
] as const;

const zonas = ["Matola", "Cidade de Maputo", "Província de Maputo", "Xai-Xai"];

export default function Sobre() {
  return (
    <>
      <TopoPagina titulo="Sobre nós" texto="Água é vida. Por isso mantemo-la em condições de ser comprada a um preço acessível." />

      <section className="pagina grid items-center gap-10 pb-14 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <div>
          <h2 className="titulo">O que fazemos</h2>
          <p className="descricao mt-2">A {empresa.proprietaria} faz a captação e a comercialização da Água Mineral Murizane, suave, agradável e muito acessível no mercado.</p>
          <ul className="mt-6 divide-y divide-linha border-y border-linha">
            {cuidados.map((c) => (
              <li key={c.titulo} className="flex gap-4 py-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gelo text-azul">
                  <Icone nome={c.icone} className="size-6" />
                </span>
                <div>
                  <h3 className="titulo-pequeno">{c.titulo}</h3>
                  <p className="descricao">{c.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {/* No computador a fotografia tem a altura do texto ao lado. */}
        <div className="relative">
          <Image src="/fotos/modelo.webp" alt="Jovem com uma garrafa de Água Murizane" width={555} height={330} className="h-auto w-full rounded-2xl lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-[55%_center]" />
        </div>
      </section>

      <section className="relative overflow-hidden bg-marinho text-white">
        <Image src={mar} alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <blockquote className="pagina relative py-20 text-center [text-shadow:0_1px_8px_rgb(7_29_69/0.8)] lg:py-28">
          <p className="mx-auto max-w-3xl font-titulo text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">A diferença está na qualidade.</p>
          <p className="mt-3 text-base lg:text-lg">Beba água com qualidade, para o bem da sua saúde.</p>
        </blockquote>
      </section>

      <section className="pagina grid gap-8 py-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="titulo">Onde levamos a água</h2>
          <p className="descricao mt-2 flex gap-2"><Icone nome="local" className="mt-0.5 size-5 text-azul" />{empresa.morada}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/contactos" className="botao gap-2">
              Falar connosco <Icone nome="seta" className="size-4" />
            </Link>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(empresa.morada)}`} target="_blank" rel="noreferrer" className="botao botao-claro">Ver no mapa</a>
          </div>
        </div>
        <ul className="grid grid-cols-2 content-start gap-3">
          {zonas.map((z) => (
            <li key={z} className="titulo-pequeno rounded-2xl bg-gelo p-5">{z}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
