import type { Metadata } from "next";
import Link from "next/link";
import { FormularioContacto } from "@/components/formulario-contacto";
import { Icone } from "@/components/home-4/icone";
import { TopoPagina } from "@/components/topo-pagina";
import { empresa } from "@/lib/dados";

export const metadata: Metadata = { title: "Contactos" };

const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(empresa.morada)}`;
const canais = [
  { icone: "telefone", titulo: "Telefone", texto: empresa.telefones.map((t) => `+258 ${t}`).join("\n"), accao: "Ligar agora", href: `tel:+258${empresa.telefones[0].replaceAll(" ", "")}` },
  { icone: "whatsapp", titulo: "WhatsApp", texto: "Encomendas e dúvidas por mensagem.", accao: "Abrir conversa", href: `https://wa.me/${empresa.whatsapp}` },
  { icone: "carta", titulo: "E-mail", texto: empresa.email, accao: "Escrever e-mail", href: `mailto:${empresa.email}` },
  { icone: "local", titulo: "Morada", texto: "Fomento, Rua 142, Matola.", accao: "Ver no mapa", href: mapa },
] as const;

export default function Contactos() {
  return (
    <>
      <TopoPagina titulo="Contactos" texto="Encomendas, revenda ou uma dúvida: fale connosco." />

      <ul className="pagina grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {canais.map((c) => (
          <li key={c.titulo} className="flex flex-col items-start rounded-3xl border border-linha p-6">
            <span className="grid size-12 place-items-center rounded-full bg-gelo text-azul">
              <Icone nome={c.icone} className="size-6" />
            </span>
            <h2 className="titulo-pequeno mt-4">{c.titulo}</h2>
            <p className="descricao mt-1 mb-5 whitespace-pre-line [overflow-wrap:anywhere]">{c.texto}</p>
            <a href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="botao mt-auto">{c.accao}</a>
          </li>
        ))}
      </ul>

      <div className="pagina grid gap-6 py-10 lg:grid-cols-2">
        <section className="rounded-3xl bg-gelo p-6 lg:p-8">
          <h2 className="titulo">Escreva para nós</h2>
          <FormularioContacto />
        </section>
        <iframe title="Mapa: Fomento, Matola" src="https://maps.google.com/maps?q=Fomento%2C%20Matola&z=14&output=embed" className="size-full min-h-96 rounded-3xl border border-linha" loading="lazy" />
      </div>

      <div className="pagina pb-14">
        <div className="flex flex-col items-start gap-4 rounded-3xl bg-marinho p-6 text-white md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="titulo-pequeno">Quer vender a Água Murizane?</h2>
            <p className="descricao">Abastecemos mercearias, supermercados, lojas e distribuidores.</p>
          </div>
          <Link href="/revenda" className="botao gap-2">
            Torne-se parceiro <Icone nome="seta" className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
