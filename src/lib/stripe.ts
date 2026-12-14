import type { Carrinho } from "@/lib/carrinho";
import { campos, type Dados } from "@/lib/encomenda";

// O pagamento por cartão da VisualDesign: página segura do Stripe (Checkout) e valor em dólares à mesma taxa.
// Chama a API do Stripe directamente, sem biblioteca. Só no servidor.
const chave = () => process.env.STRIPE_SECRET_KEY ?? "";
const MT_POR_USD = 985 / 15.5;

export const stripeLigado = () => Boolean(chave());
export const stripeDeTeste = () => chave().startsWith("sk_test_");

async function chamar(caminho: string, corpo?: URLSearchParams) {
  const r = await fetch(`https://api.stripe.com/v1/${caminho}`, { method: corpo ? "POST" : "GET", headers: { Authorization: `Bearer ${chave()}` }, body: corpo, cache: "no-store", signal: AbortSignal.timeout(20_000) });
  const resposta = await r.json();
  if (!r.ok) throw new Error(resposta?.error?.message ?? `HTTP ${r.status}`);
  return resposta;
}

export async function criarSessao(origem: string, totalMt: number, itens: Carrinho, dados: Dados): Promise<string> {
  const corpo = new URLSearchParams({
    mode: "payment",
    success_url: `${origem}/carrinho?cartao={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origem}/carrinho`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    // O Stripe exige um mínimo de cerca de 0,50 USD.
    "line_items[0][price_data][unit_amount]": String(Math.max(50, Math.round((totalMt / MT_POR_USD) * 100))),
    "line_items[0][price_data][product_data][name]": `Encomenda Água Murizane (${totalMt} MT)`,
    // A conta Stripe pode servir outros sites: a marca diz que a sessão é deste.
    "metadata[origem]": "murizane",
    "metadata[itens]": JSON.stringify(itens),
  });
  for (const c of campos) corpo.set(`metadata[${c}]`, dados[c]);
  return (await chamar("checkout/sessions", corpo)).url;
}

// Só devolve a encomenda de uma sessão deste site que o Stripe diga que está paga.
export async function lerSessao(id: string): Promise<{ itens: Carrinho; dados: Dados } | null> {
  if (!stripeLigado() || !/^cs_[A-Za-z0-9_]+$/.test(id)) return null;
  const s = await chamar(`checkout/sessions/${id}`);
  if (s.payment_status !== "paid" || s.metadata?.origem !== "murizane") return null;
  return { itens: JSON.parse(s.metadata.itens), dados: Object.fromEntries(campos.map((c) => [c, s.metadata[c] ?? ""])) as Dados };
}
