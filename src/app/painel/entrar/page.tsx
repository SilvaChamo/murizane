import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { entrar } from "../acoes";
import Link from "next/link";
import { CampoSenha } from "../campo-senha";

export const metadata: Metadata = { title: "Entrar no painel" };

const CAMPO_VIDRO = "campo mt-0 h-12 rounded-full border-2 border-white/90 bg-white/30 px-5 pl-12 shadow-[0_0_0_4px_rgba(255,255,255,0.4),inset_0_2px_4px_rgba(11,47,107,0.14),0_2px_6px_rgba(11,47,107,0.10)] backdrop-blur-sm focus:border-agua";

export default function PaginaEntrar(props: PageProps<"/painel/entrar">) {
  return (
    <Suspense fallback={null}>
      <ConteudoEntrar searchParams={props.searchParams} />
    </Suspense>
  );
}

async function ConteudoEntrar({ searchParams }: { searchParams: PageProps<"/painel/entrar">["searchParams"] }) {
  const { erro } = await searchParams;
  return (
    <div className="grid min-h-screen place-items-center bg-[linear-gradient(135deg,#f1f1f3,#dadfe6_50%,#bac5d4)] p-4">
      <div className="w-full max-w-md rounded-[28px] border-2 border-white/90 bg-white/40 p-8 shadow-[0_0_0_6px_rgba(255,255,255,0.3),0_18px_40px_rgba(11,47,107,0.16)] backdrop-blur-xl">
        <Link href="/" className="mx-auto block w-fit">
          <Image src="/logo.png" alt="Água Murizane" width={112} height={66} className="h-auto w-28" />
        </Link>
        <h1 className="sr-only">Fazer login</h1>
        <form action={entrar} className="mt-8 space-y-4">
          <div>
            <label htmlFor="identificador" className="mb-1.5 block pl-[15px] text-sm font-bold text-marinho">E-mail ou nome de utilizador</label>
            <div className="relative">
              <IconeUtilizador />
              <input id="identificador" name="identificador" required autoComplete="username" className={CAMPO_VIDRO} placeholder="Nome@exemplo.com" />
            </div>
          </div>
          <div>
            <label htmlFor="senha-entrar" className="mb-1.5 block pl-[15px] text-sm font-bold text-marinho">Senha</label>
            <div className="relative">
              <IconeChave />
              <CampoSenha nome="senha" id="senha-entrar" rotulo="Senha" placeholder="Escreva a senha" classeCampo={CAMPO_VIDRO} />
            </div>
          </div>
          <label className="flex items-center gap-2 pl-[15px] text-sm font-bold text-marinho/70">
            <input type="checkbox" name="lembrar" className="size-4 accent-azul" />
            Lembrar-me
          </label>
          <button type="submit" className="h-12 w-full rounded-full border-2 border-white/90 bg-white/40 text-[15px] font-bold text-marinho shadow-[0_0_0_4px_rgba(255,255,255,0.4),inset_0_1px_0_rgba(255,255,255,0.9),0_4px_10px_rgba(11,47,107,0.14)] transition hover:bg-white/70">Entrar</button>
        </form>
        <div className="mt-6 flex items-center justify-between text-sm font-bold text-marinho/70">
          <span>Não registado? <Link href="/painel/registar" className="text-azul">Criar conta</Link></span>
          <Link href="/painel/recuperar" className="text-azul">Esqueceu a senha?</Link>
        </div>
        {erro && <p role="alert" className="mt-4 text-center text-sm font-bold text-red-600">E-mail ou senha incorretos</p>}
      </div>
    </div>
  );
}

function IconeUtilizador() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-marinho/70">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  );
}

function IconeChave() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 z-10 size-5 -translate-y-1/2 text-marinho/70">
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M17 6l3 3M14 9l2 2" />
    </svg>
  );
}
