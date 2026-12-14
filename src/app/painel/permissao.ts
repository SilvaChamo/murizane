import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { bd } from "@/lib/murizane-db";
import { lerSessao, NOME_COOKIE } from "@/lib/sessao";

// Só um administrador activo pode gerir utilizadores. Confirma na base de dados, não só no cookie.
export async function exigirAdministrador() {
  const sessao = lerSessao((await cookies()).get(NOME_COOKIE)?.value);
  if (!sessao) redirect("/painel/entrar");
  const r = await bd.query("SELECT perfil, ativo FROM utilizadores WHERE id = $1", [sessao.utilizadorId]);
  const utilizador = r.rows[0];
  if (!utilizador || !utilizador.ativo) redirect("/painel/entrar");
  if (utilizador.perfil !== "Administrador") redirect("/painel");
  return sessao.utilizadorId;
}
