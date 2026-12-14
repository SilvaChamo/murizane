import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Recuperar a senha" };

export default function PaginaRecuperar() {
  return (
    <div className="grid min-h-screen place-items-center bg-[linear-gradient(135deg,#f7fbfe,#d3e4f3)] p-4">
      <div className="w-full max-w-md rounded-[28px] border border-white/70 bg-white/40 p-8 text-center shadow-[0_12px_40px_rgba(11,47,107,0.14)] backdrop-blur-xl">
        <Image src="/logo.png" alt="Água Murizane" width={112} height={66} className="mx-auto h-auto w-28" />
        <h1 className="titulo mt-1.5 font-extrabold">Recuperar a senha</h1>
        <p className="descricao mt-1.5 text-marinho/60">Página em construção</p>
        <Link href="/painel/entrar" className="botao mt-8 h-12 w-full">Voltar à entrada</Link>
      </div>
    </div>
  );
}
