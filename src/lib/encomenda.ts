import { produtos } from "@/lib/dados";
import type { Carrinho } from "@/lib/carrinho";

// A mesma conta no carrinho, na mensagem do WhatsApp e no e-mail; o servidor refá-la a partir das quantidades.
const plural = { caixa: "caixas", garrafa: "garrafas", "garrafão": "garrafões", "máquina": "máquinas" } as const;
const valor = (preco: string) => Number(preco.replace(/\D/g, ""));
export const mt = (n: number) => `${n.toLocaleString("pt-PT")} MT`;
export const campos = ["nome", "nuit", "telefone", "zona", "endereco", "pagamento"] as const;
export type Dados = Record<(typeof campos)[number], string>;

export function contas(carrinho: Carrinho) {
  const linhas = produtos.filter((p) => carrinho[p.id]).map((p) => {
    const q = carrinho[p.id];
    const unidade = q === 1 ? p.venda : plural[p.venda as keyof typeof plural];
    return { ...p, q, unidade, unitario: valor(p.preco), subtotal: q * valor(p.preco) };
  });
  const total = linhas.reduce((soma, l) => soma + l.subtotal, 0);
  // Há artigos sem preço (ex.: dispensador): o total só soma os que o têm e diz que faltam os outros.
  const porConsultar = linhas.some((l) => !l.preco);
  const totalTexto = !porConsultar ? mt(total) : total ? `${mt(total)} + sob consulta` : "Sob consulta";
  return { linhas, totalTexto };
}

export function textoEncomenda(carrinho: Carrinho, d: Dados) {
  const { linhas, totalTexto } = contas(carrinho);
  return [
    "Olá, quero encomendar Água Murizane:",
    ...linhas.map((p) => `- ${p.nome}: ${p.q} ${p.unidade}${p.preco ? ` × ${mt(p.unitario)} = ${mt(p.subtotal)}` : " (preço sob consulta)"}`),
    `Total: ${totalTexto}`,
    "",
    `Nome: ${d.nome}`,
    ...(d.nuit ? [`NUIT: ${d.nuit}`] : []),
    `Telefone: ${d.telefone}`,
    `Zona: ${d.zona}`,
    `Endereço: ${d.endereco}`,
    `Modalidade de pagamento: ${d.pagamento}`,
  ].join("\n");
}
