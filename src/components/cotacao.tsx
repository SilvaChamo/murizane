"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Carrinho } from "@/lib/carrinho";
import { empresa } from "@/lib/dados";
import { contas, type Dados } from "@/lib/encomenda";

// A folha de cotação da VisualDesign (FolhaDocumento) com os dados e as cores da Murizane. Uma linha sem informação não se escreve.
const cor = "var(--color-azul)";
const cinza = "#f4f4f5";
const exacto = { WebkitPrintColorAdjust: "exact", printColorAdjust: "exact" } as const;
const numero = (n: number) => n.toLocaleString("pt-PT", { minimumFractionDigits: 2, useGrouping: true });
const dois = (n: number) => String(n).padStart(2, "0");

export function Cotacao({ carrinho, dados, quando, voltar, factura }: { carrinho: Carrinho; dados: Dados; quando: Date; voltar: () => void; factura?: { referencia: string; demo: boolean } }) {
  const titulo = factura ? "Factura" : "Cotação";
  const caixa = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const { linhas } = contas(carrinho);
  const total = linhas.reduce((soma, l) => soma + l.subtotal, 0);
  const porConsultar = linhas.some((l) => !l.preco);
  // Os preços do site já levam o IVA: separa-se sem mudar o total.
  const semIva = Math.round((total / 1.16) * 100) / 100;
  // shortcut: sem base de dados, o número é a data e a hora; passar a série própria quando houver onde a guardar.
  const referencia = [quando.getFullYear() % 100, quando.getMonth() + 1, quando.getDate(), quando.getHours(), quando.getMinutes()].map(dois).join("");
  const mes = quando.toLocaleDateString("pt-PT", { month: "long" });

  // A folha A4 (794 px) encolhe à largura disponível.
  useEffect(() => {
    const el = caixa.current!;
    const ro = new ResizeObserver(() => setZoom(Math.min(1, el.clientWidth / 794) || 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function descarregar() {
    const anterior = document.title;
    // O nome do PDF guardado é o título da página.
    document.title = `${titulo} ${referencia} - ${dados.nome}`;
    addEventListener("afterprint", () => { document.title = anterior; }, { once: true });
    print();
  }

  return (
    <div ref={caixa} className="w-full">
      <div className="mb-4 flex flex-wrap justify-center gap-3 print:hidden">
        <button type="button" className="botao" onClick={descarregar}>Descarregar PDF</button>
        <button type="button" className="botao botao-claro" onClick={voltar}>{factura ? "Concluir" : "Voltar ao carrinho"}</button>
      </div>

      <div id="cotacao" className="mx-auto flex min-h-[297mm] w-[210mm] flex-col border border-zinc-300 bg-white p-[12mm] text-left text-[13px] leading-snug text-zinc-800" style={{ zoom } as CSSProperties}>
        <div className="flex items-center justify-between gap-6 pb-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt={empresa.nome} className="h-14 w-auto object-contain object-left" />
          <div className="text-right text-[12px] text-zinc-600">
            <p>{empresa.morada}</p>
            <p>Telefone: {empresa.telefones.map((t) => `+258 ${t}`).join(" · ")}</p>
            <p>{empresa.email}</p>
          </div>
        </div>
        <div aria-hidden style={{ height: 1, backgroundColor: cor, ...exacto }} />

        <div className="mt-3.5 flex gap-2">
          <div className="min-w-0 flex-1 pr-3">
            <p className="text-zinc-600">Cliente</p>
            <p className="text-xl font-extrabold text-zinc-900">{dados.nome}</p>
            <div className="text-[12px] text-zinc-600">
              <p>{dados.endereco}, {dados.zona}</p>
              <p>Contacto: {dados.telefone}</p>
              {dados.nuit && <p>NUIT: {dados.nuit}</p>}
            </div>
          </div>
          <div className="relative shrink-0 self-center px-6 py-2 text-center">
            <span aria-hidden className="absolute top-0 bottom-0 left-px w-px bg-[#a1a1aa]" style={exacto} />
            <span aria-hidden className="absolute top-[9px] bottom-[9px] left-0 w-[3px] bg-[#a1a1aa]" style={exacto} />
            <p className="text-xl font-extrabold tracking-wide text-zinc-900">{titulo.toUpperCase()}</p>
            <p className="mt-1 text-[15px] text-zinc-600">Nº {referencia}</p>
          </div>
        </div>

        <table className="mt-4 w-full border-collapse text-left">
          <thead>
            <tr className="text-[15px] text-white" style={{ backgroundColor: cor, ...exacto }}>
              {["Produto", "Descrição", "Qtd.", "P.un.", "Total"].map((t, i) => (
                <th key={t} className={`px-2 py-2 font-bold ${i === 1 ? "" : "w-px whitespace-nowrap"} ${i > 1 ? "text-right" : ""}`}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((l, k) => (
              <tr key={l.id} className="border-b border-zinc-200" style={k % 2 ? { backgroundColor: cinza, ...exacto } : undefined}>
                <td className="px-2 py-2 font-bold whitespace-nowrap">{l.nome}</td>
                <td className="px-2 py-2">{l.venda === "garrafa" ? "À garrafa" : l.embalagem}</td>
                <td className="px-2 py-2 text-right tabular-nums">{l.q}</td>
                <td className="px-2 py-2 text-right whitespace-nowrap tabular-nums">{l.preco ? numero(l.unitario) : "Sob consulta"}</td>
                <td className="px-2 py-2 text-right font-bold whitespace-nowrap tabular-nums">{l.preco ? numero(l.subtotal) : "Sob consulta"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-auto pt-4">
          <table className="w-full border-collapse text-right">
            <tbody>
              {total > 0 && [["Subtotal (sem IVA)", semIva], ["IVA (16%)", total - semIva]].map(([rotulo, v]) => (
                <tr key={rotulo} className="border-b border-zinc-200 font-bold">
                  <td className="px-3 py-2">{rotulo}</td>
                  <td className="w-px px-2 py-2 whitespace-nowrap tabular-nums">{numero(v as number)}</td>
                </tr>
              ))}
              <tr className="text-[15px] font-extrabold text-zinc-900">
                <td className="px-3 py-3">TOTAL</td>
                <td className="w-px px-2 py-3 whitespace-nowrap tabular-nums" style={{ color: cor }}>{total ? `${numero(total)} MT${porConsultar ? " + sob consulta" : ""}` : "Sob consulta"}</td>
              </tr>
            </tbody>
          </table>
          <div className="mt-4 -mx-[12mm] border-b border-zinc-300 px-[12mm] py-3" style={{ backgroundColor: cinza, ...exacto }}>
            <p className="text-lg font-extrabold text-zinc-900">Nota de pagamento</p>
            <div className="mt-1 text-zinc-600">
              {total > 0 && <p>Preços com IVA de 16% incluído.</p>}
              <p>{factura ? `Pago por ${dados.pagamento}. Referência do pagamento: ${factura.referencia}.` : `Modalidade de pagamento: ${dados.pagamento}.`}</p>
              {dados.zona !== "Outra zona" && <p>Transporte grátis para Maputo e Matola.</p>}
              {factura?.demo && <p className="font-bold">Documento de demonstração, sem valor.</p>}
            </div>
          </div>
          <div className="mt-3 flex items-start justify-between gap-4 text-zinc-600">
            <span><span className="font-bold">Data:</span> {quando.getDate()} de {mes[0].toUpperCase() + mes.slice(1)} de {quando.getFullYear()}</span>
            {!factura && <span className="text-right">Cotação válida por 10 dias contados a partir da data da recepção.</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
