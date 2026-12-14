import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { carregarFaturas } from "./faturas-bd";
import { MetodosPagamento } from "./metodos-pagamento";
import {
  barrasProximoMes,
  formatarMT,
  linhaDias,
  meses,
  resumo,
  type Fatura,
} from "./dados";

export const metadata: Metadata = { title: "Faturas" };

type Separador = "todas" | "rascunho" | "porPagar";

const caminhos = {
  painel: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  faturas: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  calendario: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  pesquisa: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3",
  mais: "M12 5v14M5 12h14",
  seta: "M7 17L17 7M9 7h8v8",
  setaBaixo: "M7 7l10 10M17 9v8H9",
  seta_voltar: "M19 12H5M12 19l-7-7 7-7",
  alerta: "M12 8v5M12 16h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  relogio: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  caixa: "M3 7h18v12H3zM7 7V5h10v2M3 12h18",
  filtro: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M18 18h2",
  ligacao: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  mais_pequeno: "M12 5v14M5 12h14",
  mensagem: "M4 6h16v12H4zM4 7l8 6 8-6",
  definicoes: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 12h2M18 12h2M12 4v2M12 18v2",
  sair: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  sino: "M18 16v-5a6 6 0 0 0-12 0v5l-2 2h16zM10 21h4",
  utilizador: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  pessoas: "M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
};

function Icone({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Iniciais({ nome, className = "" }: { nome: string; className?: string }) {
  const letras = nome.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("");
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-azul to-agua text-xs font-bold text-white ${className}`} aria-hidden="true">
      {letras}
    </span>
  );
}

function Ilustracao() {
  return (
    <svg viewBox="0 0 260 120" className="absolute inset-x-0 bottom-0 h-32 w-full" aria-hidden="true">
      <rect x="0" y="100" width="260" height="20" rx="4" fill="#dbe9f7" />
      <path d="M26 74H56L52 100H30Z" fill="#1565c8" />
      <ellipse cx="34" cy="62" rx="9" ry="14" fill="#29a8e0" transform="rotate(-25 34 62)" />
      <ellipse cx="46" cy="58" rx="9" ry="16" fill="#0b2f6b" transform="rotate(20 46 58)" />
      <ellipse cx="40" cy="48" rx="7" ry="12" fill="#29a8e0" />
      <rect x="88" y="58" width="80" height="44" rx="5" fill="#cfe3f5" stroke="#1565c8" strokeWidth="2" />
      <rect x="95" y="65" width="66" height="30" rx="2" fill="#ffffff" />
      <rect x="78" y="102" width="104" height="6" rx="3" fill="#9cc6ea" />
      <rect x="186" y="82" width="16" height="18" rx="3" fill="#1565c8" />
      <path d="M202 86a5 5 0 0 1 0 9" stroke="#1565c8" strokeWidth="2.5" fill="none" />
      <ellipse cx="226" cy="100" rx="14" ry="4" fill="#0b2f6b" />
      <path d="M226 98L232 62L216 44" stroke="#0b2f6b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M204 38L224 34L228 50L208 52Z" fill="#1565c8" />
    </svg>
  );
}

function Barras({ valores }: { valores: number[] }) {
  return (
    <div className="flex h-28 items-end gap-3">
      {valores.map((v, i) => (
        <div key={i} className="flex h-full flex-1 flex-col justify-end gap-2">
          <div className={`w-full rounded-md ${i === valores.length - 1 ? "bg-azul" : "bg-gradient-to-t from-azul/60 to-agua/30"}`} style={{ height: `${v}%` }} />
          <span className="text-center text-[11px] text-marinho/50">{meses[i]}</span>
        </div>
      ))}
    </div>
  );
}

function Linha({ valores }: { valores: number[] }) {
  const max = Math.max(...valores);
  const min = Math.min(...valores);
  const pontos = valores.map((v, i) => {
    const x = (i / (valores.length - 1)) * 300;
    const y = 80 - ((v - min) / (max - min || 1)) * 60;
    return { x, y };
  });
  const caminho = pontos.map((p) => `${p.x},${p.y}`).join(" ");
  return (
    <svg viewBox="0 0 300 90" className="h-24 w-full" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={caminho} fill="none" stroke="#1565c8" strokeWidth="2.5" strokeLinejoin="round" />
      {pontos.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="#fff" stroke="#1565c8" strokeWidth="2" />
      ))}
    </svg>
  );
}

function Estado({ estado, escuro = false }: { estado: Fatura["estado"]; escuro?: boolean }) {
  const cor = escuro
    ? "bg-white/10 text-white"
    : estado === "Por pagar" ? "bg-marinho text-white" : "bg-gelo text-marinho/70";
  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${cor}`}>{estado}</span>;
}

function listaDoSeparador(separador: Separador, faturas: Fatura[], rascunhos: Fatura[]) {
  if (separador === "rascunho") return rascunhos;
  if (separador === "porPagar") return faturas.filter((f) => f.estado === "Por pagar");
  return faturas;
}

export default function PaginaPainel(props: PageProps<"/painel">) {
  return (
    <Suspense fallback={null}>
      <ConteudoPainel searchParams={props.searchParams} />
    </Suspense>
  );
}

async function ConteudoPainel({ searchParams }: { searchParams: PageProps<"/painel">["searchParams"] }) {
  const { fatura, separador: separadorBruto } = await searchParams;
  const separador: Separador = separadorBruto === "rascunho" || separadorBruto === "porPagar" ? separadorBruto : "todas";
  const { faturas, rascunhos } = await carregarFaturas();
  const lista = listaDoSeparador(separador, faturas, rascunhos);
  const selecionada = lista.find((f) => f.numero === fatura) ?? lista[0] ?? faturas[0];
  if (!selecionada) {
    return <p className="descricao p-6 text-marinho/70">Ainda não há faturas</p>;
  }
  const total = selecionada.itens.reduce((s, i) => s + i.valor, 0);
  const pagamentos = [
    { nome: "Banco", final: "4242", destaque: false },
    { nome: "M-Pesa", final: "6789", destaque: true },
    { nome: "Dinheiro", final: "1234", destaque: false },
  ];
  const separadores: { chave: Separador; nome: string; n: number }[] = [
    { chave: "todas", nome: "Todas as faturas", n: faturas.length },
    { chave: "rascunho", nome: "Rascunhos", n: rascunhos.length },
    { chave: "porPagar", nome: "Por pagar", n: faturas.filter((f) => f.estado === "Por pagar").length },
  ];

  return (
    <div>
      <div className="mx-auto w-full max-w-[1280px] space-y-6 px-1 pb-10 md:px-3">
          {/* Cabeçalho */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full border border-linha bg-white text-marinho/70">
                <Icone d={caminhos.seta_voltar} />
              </span>
              <div>
                <h1 className="titulo font-extrabold">Faturas</h1>
                <p className="descricao mt-1 text-marinho/60">Gerir e acompanhar todas as faturas num só sítio</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-linha bg-white text-marinho/70">
                <Icone d={caminhos.filtro} />
              </span>
              <button type="button" className="botao gap-2">
                <Icone d={caminhos.mais} className="size-5" />
                Criar fatura
              </button>
            </div>
          </div>

          {/* Cartões de resumo */}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="relative overflow-hidden rounded-2xl border border-linha bg-white p-5">
              <div className="flex items-start justify-between">
                <p className="titulo-pequeno">Vencidas</p>
                <span className="grid size-9 place-items-center rounded-full bg-red-50 text-red-500">
                  <Icone d={caminhos.alerta} className="size-5" />
                </span>
              </div>
              <p className="mt-6 text-3xl font-extrabold">{formatarMT(resumo.vencidas)}</p>
              <p className="descricao mt-2 font-bold text-red-500">Mais 12,5% do mês passado</p>
              <div className="relative mt-6 h-28">
                <Ilustracao />
              </div>
            </div>

            <div className="rounded-2xl border border-linha bg-white p-5">
              <div className="flex items-start justify-between">
                <p className="titulo-pequeno">Vence no próximo mês</p>
                <span className="grid size-9 place-items-center rounded-full bg-azul/10 text-azul">
                  <Icone d={caminhos.calendario} className="size-5" />
                </span>
              </div>
              <p className="mt-6 text-3xl font-extrabold">{formatarMT(resumo.proximoMes)}</p>
              <p className="descricao mt-2 font-bold text-azul">Mais 8,2% do mês passado</p>
              <div className="mt-4">
                <Barras valores={barrasProximoMes} />
              </div>
            </div>

            <div className="rounded-2xl border border-linha bg-white p-5">
              <div className="flex items-start justify-between">
                <p className="titulo-pequeno">Tempo médio para receber</p>
                <span className="grid size-9 place-items-center rounded-full bg-agua/10 text-agua">
                  <Icone d={caminhos.relogio} className="size-5" />
                </span>
              </div>
              <p className="mt-6 text-3xl font-extrabold">{resumo.diasMedios} dias</p>
              <p className="descricao mt-2 font-bold text-agua">Menos 2 dias do mês passado</p>
              <div className="mt-4">
                <Linha valores={linhaDias} />
              </div>
            </div>

            <div className="rounded-2xl border border-linha bg-white p-5">
              <div className="flex items-start justify-between">
                <p className="titulo-pequeno">Disponível para pagamento</p>
                <span className="grid size-9 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                  <Icone d={caminhos.caixa} className="size-5" />
                </span>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <p className="text-3xl font-extrabold">{formatarMT(resumo.recebidoMes)}</p>
                <span className="rounded-full border border-linha px-3 py-1 text-xs font-bold text-marinho/70">Previsto</span>
              </div>
              <div className="mt-5">
                <MetodosPagamento metodos={pagamentos} />
              </div>
              <button type="button" className="botao mt-4 w-full bg-marinho hover:bg-azul">Pagar agora</button>
            </div>
          </div>

          {/* Linha de filtros (campos com a mesma altura) */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-bold">Filtros activos</span>
            <span className="grid size-6 place-items-center rounded-full bg-marinho text-xs font-bold text-white">2</span>
            <select className="campo mt-0 w-auto min-w-44 flex-1" aria-label="Cliente" defaultValue="todos">
              <option value="todos">Todos os clientes</option>
            </select>
            <select className="campo mt-0 w-auto min-w-44 flex-1" aria-label="Estado" defaultValue="todos">
              <option value="todos">Todos os estados</option>
            </select>
            <div className="relative min-w-40 flex-1">
              <input type="month" className="campo mt-0 w-full" aria-label="Mês inicial" defaultValue="2026-11" />
            </div>
            <div className="relative min-w-40 flex-1">
              <input type="month" className="campo mt-0 w-full" aria-label="Mês final" defaultValue="2026-12" />
            </div>
            <label className="relative w-full sm:min-w-72 sm:flex-[2]">
              <span className="sr-only">Pesquisar nº da fatura</span>
              <input type="search" className="campo mt-0 w-full pr-10" placeholder="Pesquisar nº da fatura" />
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-marinho/50">
                <Icone d={caminhos.pesquisa} className="size-5" />
              </span>
            </label>
          </div>

          {/* Painel escuro: lista e detalhe */}
          <div className="relative mt-12 rounded-[28px] bg-marinho p-4 text-white md:p-6">
              <nav className="absolute top-0 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-b-[28px] bg-[#f4f5fb] px-4 pt-2 pb-4 before:absolute before:-left-6 before:top-0 before:size-6 before:content-[''] before:bg-[radial-gradient(circle_at_0_100%,#0b2f6b_24px,#f4f5fb_24px)] after:absolute after:-right-6 after:top-0 after:size-6 after:content-[''] after:bg-[radial-gradient(circle_at_100%_100%,#0b2f6b_24px,#f4f5fb_24px)]" aria-label="Separadores">
                {separadores.map((s) => {
                  const ativo = s.chave === separador;
                  return (
                    <Link
                      key={s.chave}
                      href={s.chave === "todas" ? "/painel" : `/painel?separador=${s.chave}`}
                      className={`flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold ${ativo ? "bg-azul text-white" : "bg-white text-marinho/70 hover:text-marinho"}`}
                    >
                      {s.nome}
                      <span className={`rounded-full px-2 text-xs ${ativo ? "bg-white text-azul" : "bg-marinho/10"}`}>{s.n}</span>
                    </Link>
                  );
                })}
              </nav>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="titulo-pequeno">Faturas por pagar</h2>
              <div className="flex gap-2">
                <span className="grid size-9 place-items-center rounded-full bg-white/10 text-white/80">
                  <Icone d={caminhos.ligacao} className="size-4" />
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,360px)_1fr]">
              {/* Lista */}
              <ul className="min-w-0 space-y-2">
                {lista.map((f, i) => {
                  const ativa = f.numero === selecionada.numero;
                  return (
                    <li key={f.numero}>
                      <Link
                        href={`/painel?${separador === "todas" ? "" : `separador=${separador}&`}fatura=${f.numero}`}
                        className={`flex flex-wrap items-center gap-3 rounded-2xl px-4 py-3 ${ativa ? "bg-azul" : i % 2 === 0 ? "bg-white/5 hover:bg-white/10" : "bg-white/[0.02] hover:bg-white/10"}`}
                      >
                        <Iniciais nome={f.cliente} className="size-10" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold">#{f.numero}</p>
                          <p className="text-xs text-white/60">{f.vence}</p>
                        </div>
                        <span className="hidden sm:inline-flex"><Estado estado={f.estado} escuro={!ativa} /></span>
                        <span className="shrink-0 text-right text-sm font-bold">{formatarMT(f.valor)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Detalhe */}
              <article className="rounded-3xl bg-gradient-to-br from-azul to-[#4b8fe0] p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div>
                    <p className="text-sm text-white/70">Detalhe da fatura</p>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-extrabold">#{selecionada.numero}</h3>
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">{selecionada.estado}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Empresa</p>
                    <p className="mt-1 text-xl font-extrabold">Água Murizane</p>
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Cliente</p>
                    <div className="mt-1 flex items-center gap-3">
                      <Iniciais nome={selecionada.cliente} className="size-10 bg-white/25" />
                      <div>
                        <p className="font-bold">{selecionada.cliente}</p>
                        <p className="text-sm text-white/70">{selecionada.contacto}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {selecionada.itens.map((item) => (
                    <div key={item.nome} className="rounded-2xl bg-white/15 p-4">
                      <div className="flex items-start justify-between">
                        <p className="text-xl font-extrabold">{formatarMT(item.valor)}</p>
                        <Icone d={caminhos.seta} className="size-4" />
                      </div>
                      <p className="mt-6 text-sm text-white/80">{item.nome}</p>
                    </div>
                  ))}
                  <div className="grid place-items-center rounded-2xl border border-dashed border-white/40 p-4 text-sm text-white/80">
                    <span className="flex items-center gap-2"><Icone d={caminhos.mais_pequeno} className="size-4" />Adicionar artigo</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-white/20 pt-5">
                  <div className="flex flex-wrap gap-8">
                    <div>
                      <p className="text-xs text-white/70">Subtotal</p>
                      <p className="mt-1 font-bold">{formatarMT(total)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/70">Total</p>
                      <p className="mt-1 font-bold">{formatarMT(total)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/70">Saldo em aberto</p>
                      <p className="mt-1 font-bold">{formatarMT(selecionada.estado === "Paga" ? 0 : total)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="grid size-11 place-items-center rounded-full bg-white/15">
                      <Icone d={caminhos.ligacao} className="size-5" />
                    </span>
                    <span className="grid size-11 place-items-center rounded-full bg-white/15">
                      <Icone d={caminhos.calendario} className="size-5" />
                    </span>
                    <button type="button" className="botao bg-white text-marinho hover:bg-gelo">Pagar agora</button>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <p className="descricao text-marinho/50">Dados de exemplo para desenhar o painel</p>
        </div>
    </div>
  );
}
