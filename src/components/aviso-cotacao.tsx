"use client";

import { useEffect, useRef } from "react";

const passos = [
  "Escolha os produtos e carregue em «Adicionar»",
  "Abra o carrinho e confirme as quantidades",
  "Preencha o nome, o telefone, a zona e o endereço de entrega",
  "Carregue em «Gerar cotação» e descarregue o PDF, válido por 10 dias",
];

// «Pedir cotação» do rodapé traz o cliente a /produtos?cotacao=1: aqui explica-se o caminho, que é automático.
export function AvisoCotacao() {
  const caixa = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (new URLSearchParams(location.search).get("cotacao") !== "1") return;
    caixa.current?.showModal();
    // Tira o parâmetro para a explicação não voltar a abrir ao recarregar a página.
    history.replaceState(null, "", location.pathname + location.hash);
  }, []);

  const fechar = () => caixa.current?.close();

  return (
    <dialog
      ref={caixa}
      aria-labelledby="titulo-cotacao"
      onClick={(e) => e.target === e.currentTarget && fechar()}
      className="fixed inset-0 m-auto h-fit max-h-[90svh] w-[min(34rem,calc(100vw-2rem))] max-w-none overflow-y-auto rounded-2xl bg-white p-0 text-marinho shadow-2xl backdrop:bg-marinho/50"
    >
      <div className="flex items-start justify-between gap-3 bg-marinho px-6 py-4 text-white">
        <div>
          <h2 id="titulo-cotacao" className="titulo-pequeno">Como pedir uma cotação</h2>
          <p className="descricao text-white/80">É automática: não precisa de esperar por resposta</p>
        </div>
        <button type="button" aria-label="Fechar" className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-2xl leading-none hover:bg-white/15" onClick={fechar}>×</button>
      </div>
      <ol className="descricao">
        {passos.map((p, i) => (
          <li key={p} className="flex items-center gap-4 px-6 py-3 even:bg-gelo">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-azul text-sm font-bold text-white">{i + 1}</span>
            {p}
          </li>
        ))}
      </ol>
      <div className="p-6">
        <button type="button" className="botao w-full" onClick={fechar}>Escolher produtos</button>
      </div>
    </dialog>
  );
}
