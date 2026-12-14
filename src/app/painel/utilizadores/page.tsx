import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { criarUtilizador, editarUtilizador, eliminarUtilizador } from "../acoes";
import { exigirAdministrador } from "../permissao";
import { CampoSenha } from "../campo-senha";
import { bd } from "@/lib/murizane-db";

export const metadata: Metadata = { title: "Utilizadores" };

const mensagens: Record<string, string> = {
  dados: "Preencha o nome, o e-mail e escolha um perfil",
  senha: "A senha deve ter pelo menos 6 caracteres",
  email: "Já existe um utilizador com este e-mail ou nome de utilizador",
  proprio: "Não pode eliminar a sua própria conta",
};

type Linha = { id: string; nome: string; email: string; usuario: string | null; perfil: string; ativo: boolean };

export default function PaginaUtilizadores(props: PageProps<"/painel/utilizadores">) {
  return (
    <Suspense fallback={null}>
      <ConteudoUtilizadores searchParams={props.searchParams} />
    </Suspense>
  );
}

async function ConteudoUtilizadores({ searchParams }: { searchParams: PageProps<"/painel/utilizadores">["searchParams"] }) {
  await exigirAdministrador();
  const { editar, novo, erro } = await searchParams;
  const r = await bd.query<Linha>("SELECT id, nome, email, usuario, perfil, ativo FROM utilizadores ORDER BY criado_em, nome");
  const utilizadores = r.rows;
  const aEditar = editar ? utilizadores.find((u) => u.id === editar) : undefined;
  const aMostrarFormulario = Boolean(novo) || Boolean(aEditar);
  const mensagemErro = mensagens[typeof erro === "string" ? erro : ""];

  return (
    <div>
      <div className="mx-auto w-full max-w-[1280px] space-y-6 px-1 pb-10 md:px-3">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div>
            <h1 className="titulo font-extrabold">Utilizadores</h1>
            <p className="descricao mt-1 text-marinho/60">Quem pode entrar no painel da Água Murizane</p>
          </div>
          <Link href="/painel/utilizadores?novo=1" className="botao gap-2">Criar utilizador</Link>
        </div>

        {mensagemErro && !aMostrarFormulario && (
          <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-600">{mensagemErro}</p>
        )}

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="overflow-x-auto rounded-2xl border border-linha bg-white">
            <table className="w-full min-w-[480px] text-left">
              <thead className="bg-gelo">
                <tr>
                  <th className="px-4 py-3 text-[15px] font-extrabold">Nome</th>
                  <th className="hidden px-4 py-3 text-[15px] font-extrabold md:table-cell">Perfil</th>
                  <th className="px-4 py-3 text-[15px] font-extrabold">Estado</th>
                  <th className="px-4 py-3 text-right text-[15px] font-extrabold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {utilizadores.map((u, i) => (
                  <tr key={u.id} className={i % 2 === 0 ? "bg-white" : "bg-gelo/50"}>
                    <td className="px-4 py-3">
                      <p className="text-[13px] font-bold">{u.nome}</p>
                      <p className="text-[13px] text-marinho/60">{u.email}</p>
                    </td>
                    <td className="hidden px-4 py-3 text-[13px] md:table-cell">{u.perfil}</td>
                    <td className="px-4 py-3 text-[13px]">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${u.ativo ? "bg-emerald-50 text-emerald-700" : "bg-gelo text-marinho/60"}`}>
                        {u.ativo ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link href={`/painel/utilizadores?editar=${u.id}`} className="botao botao-claro h-9 px-4 text-[13px]">Editar</Link>
                        <form action={eliminarUtilizador.bind(null, u.id)}>
                          <button type="submit" className="botao h-9 cursor-pointer bg-red-600 px-4 text-[13px] hover:bg-red-700">Eliminar</button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-linha bg-white p-5">
            {aMostrarFormulario ? (
              <form key={aEditar?.id ?? "novo"} action={aEditar ? editarUtilizador.bind(null, aEditar.id) : criarUtilizador} className="space-y-4">
                <h2 className="titulo-pequeno">{aEditar ? "Editar utilizador" : "Criar utilizador"}</h2>
                {mensagemErro && <p className="text-sm font-bold text-red-600">{mensagemErro}</p>}
                <label className="block text-sm font-bold">
                  Nome
                  <input name="nome" required className="campo" defaultValue={aEditar?.nome ?? ""} placeholder="Escreva o nome" />
                </label>
                <label className="block text-sm font-bold">
                  E-mail
                  <input name="email" type="email" required className="campo" defaultValue={aEditar?.email ?? ""} placeholder="nome@exemplo.com" />
                </label>
                <label className="block text-sm font-bold">
                  Nome de utilizador
                  <input name="usuario" className="campo" defaultValue={aEditar?.usuario ?? ""} placeholder="Escreva o nome de utilizador" />
                </label>
                <label className="block text-sm font-bold">
                  Perfil
                  <select name="perfil" className="campo" defaultValue={aEditar?.perfil ?? "Vendas"}>
                    <option>Administrador</option>
                    <option>Financeiro</option>
                    <option>Vendas</option>
                  </select>
                </label>
                <div className="block text-sm font-bold">
                  Senha
                  <div className="mt-1">
                    <CampoSenha nome="senha" id="senha-utilizador" placeholder={aEditar ? "Deixe em branco para manter" : "Escreva a senha"} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="botao cursor-pointer">Guardar</button>
                  <Link href="/painel/utilizadores" className="botao botao-claro">Cancelar</Link>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                <h2 className="titulo-pequeno">Selecione um utilizador</h2>
                <p className="descricao text-marinho/70">Escolha Editar numa linha ou crie um utilizador novo</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
