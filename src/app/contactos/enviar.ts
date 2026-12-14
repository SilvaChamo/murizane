"use server";

import { readFileSync } from "node:fs";
import { headers } from "next/headers";
import { createTransport } from "nodemailer";
import { empresa } from "@/lib/dados";

export type Mensagem = { nome: string; telefone: string; assunto: string; mensagem: string };

const HORA = 60 * 60 * 1000;
const envios = new Map<string, number[]>();

// Cada canal só funciona com as chaves no ficheiro do servidor; sem elas o formulário abre o WhatsApp ou o e-mail, como antes.
const temEmail = () => !!process.env.SMTP_HOST;
const temWhatsApp = () => !!(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_NUMERO_ID);

export async function envioDirecto() {
  return temEmail() || temWhatsApp();
}

// Os IPs do ficheiro do servidor (um por linha) nunca são limitados.
function isento(ip: string) {
  try {
    return readFileSync("/etc/vd-banir.permitidos", "utf8").split("\n").some((l) => l.replace(/#.*/, "").trim() === ip);
  } catch {
    return false;
  }
}

// shortcut: contagem em memória, recomeça com o serviço; chega para um só processo.
// Cada mensagem de WhatsApp é paga, por isso há um limite por IP e um geral.
function demais(ip: string | null) {
  if (ip && isento(ip)) return false;
  const agora = Date.now();
  const recentes = (chave: string) => (envios.get(chave) ?? []).filter((t) => agora - t < HORA);
  const doIp = ip ? recentes(ip) : [], todos = recentes("*");
  if (doIp.length >= 5 || todos.length >= 30) return true;
  if (ip) envios.set(ip, [...doIp, agora]);
  envios.set("*", [...todos, agora]);
  return false;
}

async function porEmail(d: Mensagem) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, PEDIDOS_DE } = process.env;
  const porta = Number(SMTP_PORT) || 587;
  const correio = createTransport({ host: SMTP_HOST, port: porta, secure: porta === 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined, connectionTimeout: 10_000, socketTimeout: 15_000 });
  await correio.sendMail({ from: { name: "Site Água Murizane", address: PEDIDOS_DE || SMTP_USER || empresa.email }, to: empresa.email, subject: d.assunto, text: `${d.mensagem}\n\n${d.nome}\n${d.telefone}` });
}

async function porWhatsApp(d: Mensagem) {
  const { WHATSAPP_TOKEN, WHATSAPP_NUMERO_ID, WHATSAPP_MODELO = "contacto_site", WHATSAPP_LINGUA = "pt_PT" } = process.env;
  // A Meta não aceita quebras de linha dentro das variáveis do modelo.
  const parameters = [d.nome, d.telefone, d.assunto, d.mensagem].map((t) => ({ type: "text", text: t.replace(/\s+/g, " ") }));
  const r = await fetch(`https://graph.facebook.com/v23.0/${WHATSAPP_NUMERO_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: empresa.whatsapp, type: "template", template: { name: WHATSAPP_MODELO, language: { code: WHATSAPP_LINGUA }, components: [{ type: "body", parameters }] } }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
}

async function tentar(canal: string, ligado: boolean, envio: () => Promise<void>) {
  if (!ligado) return false;
  try {
    await envio();
    return true;
  } catch (e) {
    console.error(`Mensagem do formulário não enviada por ${canal}:`, e instanceof Error ? e.message : e);
    return false;
  }
}

/** A mesma mensagem segue para o e-mail e para o WhatsApp da empresa; responde o que chegou a sair. */
export async function enviarMensagem(dados: Mensagem, armadilha: string) {
  const limpo = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
  const d = { nome: limpo(dados?.nome, 80), telefone: limpo(dados?.telefone, 17), assunto: limpo(dados?.assunto, 120), mensagem: limpo(dados?.mensagem, 700) };
  const nada = { email: false, whatsapp: false };
  if (armadilha || !d.nome || !d.assunto || !d.mensagem || !/^[0-9+ ]{9,17}$/.test(d.telefone)) return nada;
  if (demais((await headers()).get("x-real-ip"))) return nada;
  const [email, whatsapp] = await Promise.all([
    tentar("e-mail", temEmail(), () => porEmail(d)),
    tentar("WhatsApp", temWhatsApp(), () => porWhatsApp(d)),
  ]);
  return { email, whatsapp };
}
