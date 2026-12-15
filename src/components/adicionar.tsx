"use client";

import { ABRIR_GAVETA } from "@/components/gaveta-carrinho";
import { definirQuantidade, useCarrinho } from "@/lib/carrinho";

export function Adicionar({ id, nome, preco, icone }: { id: string; nome: string; preco?: string; icone?: React.ReactNode }) {
  const quantidade = useCarrinho()[id] ?? 0;
  const juntar = () => {
    definirQuantidade(id, quantidade + 1);
    dispatchEvent(new Event(ABRIR_GAVETA));
  };
  // Com ícone (cartões da página principal): mostra o preço; ao apontar, o círculo do carrinho desliza para a direita,
  // limpa o preço e deixa «Adicionar». Sem rato (telemóvel) fica o preço, e tocar junta ao carrinho.
  if (icone) {
    const valor = preco || "Sob consulta";
    const camada = "absolute inset-0 grid place-items-center text-[length:min(21px,8cqw)] font-extrabold transition-[clip-path] duration-500 ease-in-out motion-reduce:transition-none";
    return (
      <button type="button" className="botao group relative mx-auto h-11 w-[86%] border-r-[8px] border-marinho bg-gradient-to-r from-marinho to-azul shadow-md md:w-full lg:w-[86%] shadow-azul/30 transition hover:shadow-lg active:scale-[0.98] motion-reduce:transform-none" aria-label={`Adicionar ${nome}, preço ${valor}${quantidade ? `, ${quantidade} no carrinho` : ""}`} onClick={juntar}>
        <span className={`${camada} pl-9 [clip-path:inset(0_0_0_0)] group-hover:[clip-path:inset(0_0_0_100%)] group-focus-visible:[clip-path:inset(0_0_0_100%)]`}>{valor}</span>
        <span aria-hidden="true" className={`${camada} pr-9 [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]`}><span className="flex items-center gap-2.5">Adicionar<span className="text-[1.2em] leading-none">+</span></span></span>
        <span className="absolute top-[3px] left-[3px] grid size-[38px] place-items-center rounded-full bg-white text-azul shadow transition-[left] duration-500 ease-in-out group-hover:left-[calc(100%-41px)] group-focus-visible:left-[calc(100%-41px)] motion-reduce:transition-none">
          {icone}
          {quantidade > 0 && <span className="absolute -top-2 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-marinho px-1 text-[11px] leading-none text-white ring-2 ring-white">{quantidade}</span>}
        </span>
      </button>
    );
  }
  return (
    <button type="button" className="botao w-full gap-2" aria-label={`Adicionar ${nome}`} onClick={juntar}>
      {quantidade ? `Adicionar (${quantidade})` : "Adicionar"}
    </button>
  );
}
