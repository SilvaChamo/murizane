import Image from "next/image";
import Link from "next/link";
import { Icone } from "@/components/home-4/icone";
import { empresa } from "@/lib/dados";

const colunas = [
  { titulo: "Ligações rápidas", ligacoes: [["Início", "/"], ["Produtos", "/produtos"], ["Sobre nós", "/sobre"], ["Contactos", "/contactos"]] },
  { titulo: "Para empresas", ligacoes: [["Ser revendedor", "/revenda"], ["Água para o escritório", "/produtos#produto-dispensador"], ["Garrafão retornável", "/produtos#produto-18l"], ["Pedir cotação", "/produtos?cotacao=1"]] },
  { titulo: "Apoio ao cliente", ligacoes: [["Perguntas", "/perguntas"], ["Carrinho", "/carrinho"], ["A minha conta", "/conta"]] },
];

const redes = [
  { nome: "Facebook", icone: "facebook", href: empresa.facebook },
  { nome: "Instagram", icone: "instagram", href: empresa.instagram },
  { nome: "WhatsApp", icone: "whatsapp", href: `https://wa.me/${empresa.whatsapp}` },
] as const;

export function RodapeHome4() {
  return (
    <footer className="home-4 bg-[#071d45] text-white">
      <div className="pagina grid gap-8 py-10 text-[15px] sm:grid-cols-2 lg:grid-cols-[3fr_2fr_2fr_2fr_3fr]">
        <div>
          <Image src="/logo.png" alt={empresa.nome} width={392} height={227} className="h-14 w-auto brightness-0 invert" />
          <p className="mt-3 max-w-xs">Água mineral pura, orgulhosamente moçambicana. Vem de um aquífero a 68 metros de profundidade, é analisada em laboratório e engarrafada pela {empresa.proprietaria}</p>
          <div className="mt-4 flex gap-3">
            {redes.map((r) => (
              <a key={r.nome} href={r.href} target="_blank" rel="noreferrer" aria-label={r.nome} className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-azul">
                <Icone nome={r.icone} />
              </a>
            ))}
          </div>
        </div>
        {colunas.map((c) => (
          <div key={c.titulo}>
            <h2 className="text-[19px] font-extrabold lg:text-[21px]">{c.titulo}</h2>
            {c.ligacoes.map(([nome, href]) => (
              // <a> nos produtos: só um carregamento completo faz o :target marcar o cartão.
              href.includes("#") ? <a key={nome} href={href} className="mt-2 block hover:underline">{nome}</a> : <Link key={nome} href={href} className="mt-2 block hover:underline">{nome}</Link>
            ))}
          </div>
        ))}
        <div>
          <h2 className="text-[19px] font-extrabold lg:text-[21px]">Contacte-nos</h2>
          <a href={`mailto:${empresa.email}`} className="mt-2 flex gap-2 hover:underline"><Icone nome="carta" className="size-4" />{empresa.email}</a>
          {empresa.telefones.map((t) => (
            <a key={t} href={`tel:+258${t.replaceAll(" ", "")}`} className="mt-2 flex gap-2 hover:underline"><Icone nome="telefone" className="size-4" />+258 {t}</a>
          ))}
          <p className="mt-2 flex gap-2"><Icone nome="local" className="size-4" />{empresa.morada}</p>
        </div>
      </div>
      <div className="bg-[#041230]">
        <p className="pagina py-4 text-xs">© 2026 {empresa.nome} — {empresa.proprietaria}. Todos os direitos reservados</p>
      </div>
    </footer>
  );
}
