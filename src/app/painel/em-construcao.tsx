import Link from "next/link";

export function PaginaEmConstrucao({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="mx-auto w-full max-w-[1280px] space-y-6 px-1 pb-10 md:px-3">
      <div className="pt-2">
        <h1 className="titulo font-extrabold">{titulo}</h1>
        <p className="descricao mt-1 text-marinho/60">{texto}</p>
      </div>
      <div className="rounded-2xl border border-linha bg-white p-6">
        <p className="descricao text-marinho/70">Esta página ainda não tem conteúdo</p>
        <Link href="/painel" className="botao mt-4">Voltar às faturas</Link>
      </div>
    </div>
  );
}
