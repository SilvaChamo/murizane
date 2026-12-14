"use server";

import { readFileSync } from "node:fs";
import { headers } from "next/headers";
import { createTransport } from "nodemailer";
import type { Carrinho } from "@/lib/carrinho";
import { empresa } from "@/lib/dados";
import { campos, contas, textoEncomenda, type Dados } from "@/lib/encomenda";
import { c2bSingleStagePay } from "@/lib/mpesa";
import { criarSessao, lerSessao, stripeDeTeste, stripeLigado } from "@/lib/stripe";

const HORA = 60 * 60 * 1000;
const envios = new Map<string, number[]>();

// Os IPs do ficheiro do servidor (um por linha) nunca são limitados; sem o ficheiro ninguém é isento.
function isento(ip: string) {
  try {
    return readFileSync("/etc/vd-banir.permitidos", "utf8").split("\n").some((l) => l.replace(/#.*/, "").trim() === ip);
  } catch {
    return false;
  }
}

// shortcut: contagem em memória, recomeça com o serviço; chega para um só processo.
// Sem o cabeçalho do servidor não há IP fiável: fica só o limite geral, para os clientes não partilharem um só.
function demais(ip: string | null) {
  if (ip && isento(ip)) return false;
  const agora = Date.now();
  const recentes = (chave: string) => (envios.get(chave) ?? []).filter((t) => agora - t < HORA);
  const doIp = ip ? recentes(ip) : [], todos = recentes("*");
  if (doIp.length >= 5 || todos.length >= 60) return true;
  if (ip) envios.set(ip, [...doIp, agora]);
  envios.set("*", [...todos, agora]);
  return false;
}

// M-Pesa e e-Mola são simulados enquanto não houver chave M-Pesa. Com o Stripe a cobrar a sério já não se simula nada.
const simulaMovel = () => !process.env.MPESA_API_KEY && !(stripeLigado() && !stripeDeTeste());

export async function demonstracao() {
  return { movel: simulaMovel(), cartaoTeste: stripeDeTeste() };
}

// Sem e-mail a empresa não saberia onde entregar.
async function avisarEmpresa(assunto: string, texto: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, PEDIDOS_DE } = process.env;
  const porta = Number(SMTP_PORT) || 587;
  try {
    const correio = createTransport({ host: SMTP_HOST, port: porta, secure: porta === 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined, connectionTimeout: 10_000, socketTimeout: 15_000 });
    await correio.sendMail({ from: { name: "Site Água Murizane", address: PEDIDOS_DE || SMTP_USER || empresa.emailVendas }, to: empresa.emailVendas, subject: assunto, text: texto });
  } catch (e) {
    // O pagamento já foi feito: fica a encomenda no registo para não se perder.
    console.error("Encomenda paga e não enviada por e-mail:", e instanceof Error ? e.message : e, texto);
  }
}

function limpar(carrinho: Carrinho, dados: Dados) {
  const d = Object.fromEntries(campos.map((c) => [c, String(dados?.[c] ?? "").replace(/\s+/g, " ").trim().slice(0, 200)])) as Dados;
  const itens = Object.fromEntries(Object.entries(carrinho ?? {}).filter(([, q]) => Number.isInteger(q) && q > 0 && q <= 999));
  return { d, itens };
}

type Resultado = { referencia: string; demo: boolean } | { erro: string } | { pagina: string };

export async function pagar(carrinho: Carrinho, dados: Dados, numero: string): Promise<Resultado> {
  const { d, itens } = limpar(carrinho, dados);
  const { linhas, totalTexto } = contas(itens);
  if (!linhas.length || campos.some((c) => c !== "nuit" && !d[c]) || !/^[0-9+ ]{9,17}$/.test(d.telefone)) return { erro: "Confirme os produtos e os dados de entrega." };
  if (linhas.some((l) => !l.preco)) return { erro: "Há artigos com preço sob consulta, que não se pagam aqui. Retire-os ou gere a cotação." };
  const total = linhas.reduce((soma, l) => soma + l.subtotal, 0);
  const cartao = d.pagamento === "Cartão";
  const referencia = `AM${Date.now().toString().slice(-10)}`;
  const pedidos = await headers();

  if (cartao && stripeLigado()) {
    if (!stripeDeTeste() && !process.env.SMTP_HOST) {
      console.error("Pagamento recusado: falta SMTP_HOST.");
      return { erro: "O pagamento ainda não está disponível." };
    }
    if (demais(pedidos.get("x-real-ip"))) return { erro: "Muitas tentativas seguidas. Tente daqui a uma hora." };
    try {
      return { pagina: await criarSessao(pedidos.get("origin") ?? "", total, itens, d) };
    } catch (e) {
      console.error("Stripe:", e instanceof Error ? e.message : e);
      return { erro: "Não foi possível abrir o pagamento por cartão. Tente outra vez." };
    }
  }

  const digitos = String(numero).replace(/\D/g, "");
  const msisdn = digitos.length === 9 ? `258${digitos}` : digitos;
  if (!cartao && !/^258\d{9}$/.test(msisdn)) return { erro: "Indique um número válido (ex.: 84 000 0000)." };

  if (simulaMovel()) {
    await new Promise((pronto) => setTimeout(pronto, 2500));
    return { referencia, demo: true };
  }
  if (d.pagamento !== "M-Pesa") return { erro: "Esta modalidade ainda não está disponível. Escolha outra." };
  if (!process.env.SMTP_HOST) {
    console.error("Pagamento recusado: falta SMTP_HOST.");
    return { erro: "O pagamento ainda não está disponível." };
  }
  if (demais(pedidos.get("x-real-ip"))) return { erro: "Muitas tentativas seguidas. Tente daqui a uma hora." };

  const r = await c2bSingleStagePay({ msisdn, amountMt: total, thirdPartyReference: referencia, transactionReference: referencia });
  if (!r.ok) {
    console.error("Pagamento M-Pesa falhou:", r.error);
    return { erro: "Não foi possível confirmar o pagamento no M-Pesa. O PIN escreve-se no telemóvel, não aqui: confirme o número e tente outra vez." };
  }
  const paga = r.transactionId || referencia;
  await avisarEmpresa(`Encomenda paga: ${d.nome} (${totalTexto})`, `${textoEncomenda(itens, d)}\nPago por M-Pesa. Referência: ${paga}`);
  return { referencia: paga, demo: false };
}

// shortcut: o aviso por e-mail sai quando o cliente volta da página do Stripe, uma vez por arranque do serviço; antes de cobrar a sério, passar para o aviso do Stripe (webhook), como na VisualDesign.
const avisadas = new Set<string>();

export async function confirmarCartao(id: string): Promise<{ carrinho: Carrinho; dados: Dados; referencia: string; demo: boolean } | { erro: string }> {
  const sessao = await lerSessao(id).catch(() => null);
  if (!sessao) return { erro: "Não foi possível confirmar o pagamento. Se o valor saiu do cartão, fale connosco." };
  const { d, itens } = limpar(sessao.itens, sessao.dados);
  const referencia = id.slice(-10).toUpperCase();
  const demo = stripeDeTeste();
  if (!demo && !avisadas.has(id)) {
    avisadas.add(id);
    await avisarEmpresa(`Encomenda paga: ${d.nome} (${contas(itens).totalTexto})`, `${textoEncomenda(itens, d)}\nPago por cartão. Referência: ${referencia}`);
  }
  return { carrinho: itens, dados: d, referencia, demo };
}
