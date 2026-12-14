"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { bd } from "@/lib/murizane-db";
import { gerarHashSenha, verificarSenha } from "@/lib/senha";
import { criarSessao, NOME_COOKIE } from "@/lib/sessao";
import { exigirAdministrador } from "./permissao";

const PERFIS = ["Administrador", "Financeiro", "Vendas"];
const DOZE_HORAS = 12 * 60 * 60;

export async function entrar(formData: FormData) {
  const identificador = String(formData.get("identificador") ?? "").trim().toLowerCase();
  const senha = String(formData.get("senha") ?? "");
  const r = await bd.query("SELECT id, senha_hash, ativo FROM utilizadores WHERE email = $1 OR usuario = $1", [identificador]);
  const utilizador = r.rows[0];
  const valida = utilizador && utilizador.ativo && (await verificarSenha(senha, utilizador.senha_hash));
  if (!valida) redirect("/painel/entrar?erro=1");
  (await cookies()).set(NOME_COOKIE, criarSessao(utilizador.id), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DOZE_HORAS,
  });
  redirect("/painel");
}

export async function sair() {
  (await cookies()).delete(NOME_COOKIE);
  redirect("/painel/entrar");
}

function lerDados(formData: FormData) {
  const nome = String(formData.get("nome") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const perfil = String(formData.get("perfil") ?? "");
  const usuario = String(formData.get("usuario") ?? "").trim().toLowerCase();
  const senha = String(formData.get("senha") ?? "");
  if (!nome || !email.includes("@") || !PERFIS.includes(perfil)) return null;
  return { nome, email, perfil, usuario: usuario || null, senha };
}

export async function criarUtilizador(formData: FormData) {
  await exigirAdministrador();
  const dados = lerDados(formData);
  if (!dados) redirect("/painel/utilizadores?novo=1&erro=dados");
  if (dados.senha.length < 6) redirect("/painel/utilizadores?novo=1&erro=senha");
  const hash = await gerarHashSenha(dados.senha);
  let duplicado = false;
  try {
    await bd.query(
      "INSERT INTO utilizadores (nome, email, perfil, usuario, senha_hash) VALUES ($1, $2, $3, $4, $5)",
      [dados.nome, dados.email, dados.perfil, dados.usuario, hash],
    );
  } catch (erro) {
    if ((erro as { code?: string }).code !== "23505") throw erro;
    duplicado = true;
  }
  if (duplicado) redirect("/painel/utilizadores?novo=1&erro=email");
  revalidatePath("/painel/utilizadores");
  redirect("/painel/utilizadores");
}

export async function editarUtilizador(id: string, formData: FormData) {
  await exigirAdministrador();
  const dados = lerDados(formData);
  if (!dados) redirect(`/painel/utilizadores?editar=${id}&erro=dados`);
  if (dados.senha && dados.senha.length < 6) redirect(`/painel/utilizadores?editar=${id}&erro=senha`);
  let duplicado = false;
  try {
    if (dados.senha) {
      const hash = await gerarHashSenha(dados.senha);
      await bd.query(
        "UPDATE utilizadores SET nome = $2, email = $3, perfil = $4, usuario = $5, senha_hash = $6 WHERE id = $1",
        [id, dados.nome, dados.email, dados.perfil, dados.usuario, hash],
      );
    } else {
      await bd.query(
        "UPDATE utilizadores SET nome = $2, email = $3, perfil = $4, usuario = $5 WHERE id = $1",
        [id, dados.nome, dados.email, dados.perfil, dados.usuario],
      );
    }
  } catch (erro) {
    if ((erro as { code?: string }).code !== "23505") throw erro;
    duplicado = true;
  }
  if (duplicado) redirect(`/painel/utilizadores?editar=${id}&erro=email`);
  revalidatePath("/painel/utilizadores");
  redirect("/painel/utilizadores");
}

export async function eliminarUtilizador(id: string) {
  const atual = await exigirAdministrador();
  if (atual === id) redirect("/painel/utilizadores?erro=proprio");
  await bd.query("DELETE FROM utilizadores WHERE id = $1", [id]);
  revalidatePath("/painel/utilizadores");
  redirect("/painel/utilizadores");
}
