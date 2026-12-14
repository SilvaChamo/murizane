import { randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
// Usado só no servidor (acções e proxy).
import { promisify } from "node:util";

const scrypt = promisify(scryptCb) as (senha: string, sal: Buffer, tamanho: number) => Promise<Buffer>;

export async function gerarHashSenha(senha: string) {
  const sal = randomBytes(16);
  const hash = await scrypt(senha, sal, 64);
  return `scrypt$${sal.toString("hex")}$${hash.toString("hex")}`;
}

export async function verificarSenha(senha: string, guardado: string) {
  const [tipo, salHex, hashHex] = guardado.split("$");
  if (tipo !== "scrypt" || !salHex || !hashHex) return false;
  const esperado = Buffer.from(hashHex, "hex");
  const obtido = await scrypt(senha, Buffer.from(salHex, "hex"), esperado.length);
  return obtido.length === esperado.length && timingSafeEqual(obtido, esperado);
}
