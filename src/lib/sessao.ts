import { createHmac, timingSafeEqual } from "node:crypto";

// Cookie assinado: id.expira.assinatura, com validade de 12 horas.
export const NOME_COOKIE = "painel_sessao";
const DURACAO_MS = 12 * 60 * 60 * 1000;

function assinar(texto: string) {
  const segredo = process.env.PAINEL_SESSAO_SEGREDO;
  if (!segredo || segredo.length < 32) throw new Error("PAINEL_SESSAO_SEGREDO em falta");
  return createHmac("sha256", segredo).update(texto).digest("hex");
}

export function criarSessao(utilizadorId: string) {
  const base = `${utilizadorId}.${Date.now() + DURACAO_MS}`;
  return `${base}.${assinar(base)}`;
}

export function lerSessao(valor: string | undefined) {
  if (!valor) return null;
  const partes = valor.split(".");
  if (partes.length !== 3) return null;
  const [id, expira, assinatura] = partes;
  const base = `${id}.${expira}`;
  const esperada = Buffer.from(assinar(base));
  const recebida = Buffer.from(assinatura);
  if (esperada.length !== recebida.length || !timingSafeEqual(esperada, recebida)) return null;
  if (Number(expira) < Date.now()) return null;
  return { utilizadorId: id };
}
