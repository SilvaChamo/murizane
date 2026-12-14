import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icone } from "@/components/home-4/icone";
import { Onda } from "@/components/onda";
import { TopoPagina, Traco } from "@/components/topo-pagina";
import mar from "@/fotos/fundo-mar.webp";
import emCasa from "@/fotos/em-casa.jpg";
import caixaGelo from "@/fotos/hero-1.webp";
import cascata from "@/fotos/quem-somos.webp";
import entrega from "@/fotos/transporte-2.webp";
import { empresa } from "@/lib/dados";

export const metadata: Metadata = { title: "Sobre nós" };

const principios = [
  { icone: "gota", titulo: "Missão", texto: "Levar água mineral de qualidade a casas, escritórios e comércios, a um preço acessível, com higiene em cada etapa e respeito por quem compra" },
  { icone: "olho", titulo: "Visão", texto: "Ser a água de confiança das famílias moçambicanas, a começar por Maputo, Matola e Xai-Xai, reconhecida pela qualidade que se mantém sempre igual" },
] as const;

const cuidados = [
  { icone: "filtro", titulo: "Higiene no processamento", texto: "Mantemos os locais de processamento em óptimas condições de higiene, para evitar a contaminação" },
  { icone: "escudo", titulo: "Água protegida", texto: "Conservamos a água protegida da luz e de substâncias nocivas" },
  { icone: "gota", titulo: "Análises de laboratório", texto: "Certificamos a qualidade que chega ao cliente" },
] as const;

const zonas = ["Matola", "Cidade de Maputo", "Província de Maputo", "Xai-Xai"];

export default function Sobre() {
  return (
    <>
      <TopoPagina titulo="Sobre nós" texto={"Água é vida. Por isso mantemo-la em condições de ser\ncomprada a um preço acessível"} />

      <section className="pagina grid items-center gap-10 pb-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-bold tracking-wide text-azul uppercase sm:text-sm">Água Murizane</p>
          <h2 className="titulo text-[33px] sm:text-[41px] md:text-[53px]">Quem <span className="text-azul">somos</span></h2>
          <p className="descricao mt-2 text-[15px] leading-relaxed sm:text-base lg:text-lg">A Murizane nasceu na Matola com uma ideia simples: pôr na mesa das famílias uma água mineral de confiança, a um preço que se pode pagar todos os dias. Vem de um aquífero a 68 metros de profundidade, onde a terra a guarda longe de óleos e impurezas, e chega à garrafa com a suavidade da origem</p>
          <p className="descricao mt-3 text-[15px] leading-relaxed sm:text-base lg:text-lg">Há valores de que não abrimos mão: a mesma qualidade em cada garrafa, higiene do enchimento à tampa, honestidade no preço e palavra cumprida nas entregas. E o mesmo respeito por todos os clientes, seja uma família, um escritório ou uma mercearia</p>
        </div>
        <div className="grid gap-3 max-sm:[&>div]:aspect-[4/3] sm:aspect-[4/3] sm:grid-cols-2 sm:grid-rows-2 lg:order-first lg:aspect-[6/5]">
          <div className="relative sm:row-span-2">
            <Image src={emCasa} alt="Família à mesa com Água Murizane" fill sizes="(min-width: 1024px) 420px, 70vw" className="rounded-2xl object-cover" />
          </div>
          <div className="relative">
            <Image src={entrega} alt="Entrega de garrafões a uma mercearia" fill sizes="(min-width: 1024px) 420px, 70vw" className="rounded-2xl object-cover" />
          </div>
          <div className="relative">
            <Image src={caixaGelo} alt="Garrafas de Água Murizane em gelo" fill sizes="(min-width: 1024px) 700px, 120vw" className="rounded-2xl object-cover object-right" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-marinho">
        <Image src={cascata} alt="" fill sizes="(max-width: 767px) 1600px, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#071d45]/40" />
        <div className="relative -mt-0.5 rotate-180">
          <Onda />
        </div>
        <h2 className="sr-only">Missão e visão</h2>
        <ul className="relative mx-auto grid w-full max-w-[calc(70rem+2rem)] gap-4 px-4 pt-6 pb-16 md:grid-cols-2 md:gap-6 lg:pb-24">
          {principios.map((p) => (
            <li key={p.titulo} className="relative flex flex-col items-center rounded-2xl bg-white px-6 py-6 text-center shadow-[0_14px_34px_rgb(7_29_69/0.35)] lg:px-10 after:absolute after:inset-x-6 after:bottom-0 after:h-1 after:rounded-full after:bg-agua">
              <span className="grid size-11 place-items-center rounded-full bg-azul text-white outline-2 outline-offset-4 outline-agua">
                <Icone nome={p.icone} className="size-5" />
              </span>
              <h3 className="titulo-pequeno mt-3 text-[26px] sm:text-3xl lg:text-[34px]">{p.titulo}</h3>
              <p className="descricao mt-1 leading-normal">{p.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-gray-100">
        <div className="pagina grid items-center gap-10 py-14 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          <div>
            <Traco />
            <h2 className="titulo text-[33px] sm:text-[41px] md:text-[53px]">O que <span className="text-azul">fazemos</span></h2>
            <p className="descricao mt-2 text-[15px] sm:text-base lg:text-lg">A {empresa.proprietaria} faz a captação e a comercialização da Água Mineral Murizane, suave, agradável e muito acessível no mercado</p>
            <ul className="mt-6 divide-y divide-linha border-y border-linha">
              {cuidados.map((c) => (
                <li key={c.titulo} className="flex gap-4 py-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-azul ring-2 ring-azul">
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
        </div>
      </section>

      <section className="relative overflow-hidden bg-marinho text-white">
        <Image src={mar} alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <blockquote className="pagina relative py-14 text-center [text-shadow:0_1px_8px_rgb(7_29_69/0.8)] lg:py-20">
          <Icone nome="gota" className="mx-auto size-18 stroke-1" />
          <p className="titulo mx-auto max-w-4xl font-titulo text-[25px] sm:text-[41px] md:text-[53px]">A diferença está na <span className="text-[#7fd4f5]">qualidade</span></p>
          <p className="mx-auto max-w-2xl text-base lg:text-lg">Beba água com qualidade, para o bem da sua saúde e da sua família, vinda <br className="hidden sm:block" />de um aquífero a 68 metros de profundidade</p>
        </blockquote>
      </section>

      <section className="pagina py-14 text-center lg:py-20">
        <h2 className="titulo text-[25px] sm:text-[41px] md:text-[53px]">Onde levamos a <span className="text-azul">água</span></h2>
        <p className="descricao mt-2 flex justify-center gap-2 text-[15px] sm:text-base lg:text-lg"><Icone nome="local" className="mt-0.5 size-5 text-azul" />{empresa.morada}</p>
        <div className="relative mt-10">
          {/* A linha do percurso: ao alto no telemóvel, deitada a partir do tablet. */}
          <span aria-hidden="true" className="absolute top-6 bottom-6 left-6 border-l-2 border-dashed border-agua md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:border-t-2 md:border-l-0" />
          <ol className="relative grid gap-6 md:grid-cols-4 md:gap-3">
            {zonas.map((z, i) => (
              <li key={z} className="flex items-center gap-4 text-left md:flex-col md:text-center">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-azul text-white ring-8 ring-white outline-2 outline-offset-[5px] outline-agua">
                  <Icone nome={i ? "local" : "camiao"} className="size-6" />
                </span>
                <span className="titulo-pequeno">{z}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/contactos" className="botao gap-2">
            Falar connosco <Icone nome="seta" className="size-4" />
          </Link>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(empresa.morada)}`} target="_blank" rel="noreferrer" className="botao botao-claro">Ver no mapa</a>
        </div>
      </section>
    </>
  );
}
