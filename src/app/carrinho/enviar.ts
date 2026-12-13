"use server";

import { readFileSync } from "node:fs";
import { headers } from "next/headers";
import { createTransport } from "nodemailer";
import type { Carrinho } from "@/lib/carrinho";
import { empresa } from "@/lib/dados";
import { campos, contas, textoEncomenda, type Dados } from "@/lib/encomenda";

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

export async function enviarPorEmail(carrinho: Carrinho, dados: Dados): Promise<{ erro?: string }> {
  const d = Object.fromEntries(campos.map((c) => [c, String(dados?.[c] ?? "").replace(/\s+/g, " ").trim().slice(0, 200)])) as Dados;
  const itens = Object.fromEntries(Object.entries(carrinho ?? {}).filter(([, q]) => Number.isInteger(q) && q > 0 && q <= 999));
  const { linhas, totalTexto } = contas(itens);
  if (!linhas.length || campos.some((c) => !d[c]) || !/^[0-9+ ]{9,17}$/.test(d.telefone)) return { erro: "Confirme os produtos e os dados de entrega." };
  if (demais((await headers()).get("x-real-ip"))) return { erro: "Muitas encomendas seguidas. Tente daqui a uma hora." };

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, PEDIDOS_DE } = process.env;
  const porta = Number(SMTP_PORT) || 587;
  if (!SMTP_HOST) {
    console.error("Encomenda por e-mail: falta SMTP_HOST.");
    return { erro: "O envio por e-mail ainda não está disponível." };
  }
  try {
    const correio = createTransport({ host: SMTP_HOST, port: porta, secure: porta === 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined, connectionTimeout: 10_000, socketTimeout: 15_000 });
    await correio.sendMail({
      from: { name: "Site Água Murizane", address: PEDIDOS_DE || SMTP_USER || empresa.emailVendas },
      to: empresa.emailVendas,
      subject: `Nova encomenda: ${d.nome} (${totalTexto})`,
      text: textoEncomenda(itens, d),
    });
    return {};
  } catch (e) {
    console.error("Encomenda por e-mail falhou:", e instanceof Error ? e.message : e);
    return { erro: "Não foi possível enviar o e-mail." };
  }
}
