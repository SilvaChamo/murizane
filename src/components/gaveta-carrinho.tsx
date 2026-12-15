"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Icone } from "@/components/home-4/icone";
import { definirQuantidade, useCarrinho } from "@/lib/carrinho";
import { contas, mt } from "@/lib/encomenda";

export const ABRIR_GAVETA = "carrinho-abrir";

const passo = "botao botao-claro h-8 w-8 px-0 text-sm";

// Barra lateral direita: abre quando se junta um produto e leva ao pagamento (/carrinho). Não bloqueia a página; no computador a página encolhe para a barra não tapar os produtos.
export function GavetaCarrinho() {
  const caixa = useRef<HTMLDialogElement>(null);
  const { linhas, totalTexto } = contas(useCarrinho());
  const fechar = () => caixa.current?.close();

  useEffect(() => {
    // Sem fundo escurecido nem bloqueio: o cliente continua a escolher produtos com a barra aberta.
    const abrir = () => {
      if (!caixa.current || caixa.current.open) return;
      caixa.current.show();
      document.documentElement.classList.add("gaveta-aberta");
    };
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && caixa.current?.close();
    addEventListener(ABRIR_GAVETA, abrir);
    addEventListener("keydown", tecla);
    return () => {
      removeEventListener(ABRIR_GAVETA, abrir);
      removeEventListener("keydown", tecla);
    };
  }, []);

  return (
    <dialog
      ref={caixa}
      aria-label="O seu carrinho"
      onClose={() => document.documentElement.classList.remove("gaveta-aberta")}
      className="fixed z-50 inset-y-0 right-0 left-auto m-0 h-svh max-h-none w-[88vw] max-w-none sm:w-[24rem] lg:w-[26rem] bg-white p-0 text-marinho shadow-2xl open:flex open:flex-col"
    >
      <div className="flex items-center justify-between gap-3 bg-marinho px-5 py-4 text-white">
        <h2 className="titulo-pequeno">O seu carrinho</h2>
        <button type="button" aria-label="Fechar o carrinho" className="grid size-10 cursor-pointer place-items-center rounded-full text-2xl leading-none hover:bg-white/15" onClick={fechar}>×</button>
      </div>
      {linhas.length ? (
        <>
          <ul className="descricao flex-1 overflow-y-auto">
            {linhas.map((p) => (
              <li key={p.id} className="flex items-center gap-3 p-4 even:bg-gelo">
                <Image src={p.imagem} alt="" sizes="64px" className={`size-16 shrink-0 rounded-xl ${p.retrato ? "object-contain" : "object-cover"}`} />
                <div className="min-w-0 flex-1">
                  <span className="block text-[15px] leading-tight font-bold lg:text-base">{p.nome}</span>
                  <span className="block text-[13px]">{p.preco ? mt(p.subtotal) : "Sob consulta"}</span>
                  <div className="mt-1 flex items-center gap-2">
                    <button type="button" className={passo} aria-label={`Tirar um: ${p.nome}`} onClick={() => definirQuantidade(p.id, p.q - 1)}>−</button>
                    <span className="grid h-8 w-7 place-items-center font-bold">{p.q}</span>
                    <button type="button" className={passo} aria-label={`Juntar um: ${p.nome}`} onClick={() => definirQuantidade(p.id, p.q + 1)}>+</button>
                    <button type="button" className="ml-2 cursor-pointer text-[13px] underline hover:text-azul" aria-label={`Remover: ${p.nome}`} onClick={() => definirQuantidade(p.id, 0)}>Remover</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="grid gap-3 border-t border-linha p-5">
            <p className="titulo-pequeno flex items-baseline justify-between">Total <span className="text-right">{totalTexto}</span></p>
            <Link href="/carrinho" className="botao w-full" onClick={fechar}>Ir para o pagamento</Link>
            <button type="button" className="botao botao-claro w-full" onClick={fechar}>Continuar a comprar</button>
          </div>
        </>
      ) : (
        <div className="grid flex-1 content-center justify-items-center gap-3 p-8 text-center">
          <Icone nome="carrinho" className="size-12 text-azul" />
          <p className="descricao">O carrinho está vazio</p>
          <button type="button" className="botao" onClick={fechar}>Continuar a comprar</button>
        </div>
      )}
    </dialog>
  );
}
