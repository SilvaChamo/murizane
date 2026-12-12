"use client";

import Link from "next/link";
import { Produtos } from "@/components/home-4/produtos";
import { useCarrinho } from "@/lib/carrinho";
import { useFavoritos } from "@/lib/favoritos";

export function Conta() {
  const favoritos = useFavoritos();
  const total = Object.values(useCarrinho()).reduce((a, b) => a + b, 0);
  return (
    <>
      <h2 className="titulo-pequeno">Os seus favoritos</h2>
      {favoritos.length ? <Produtos so={favoritos} /> : <p className="descricao mt-2">Ainda não marcou favoritos. Carregue no coração de um produto.</p>}
      <h2 className="titulo-pequeno mt-10">O seu carrinho</h2>
      <p className="descricao mt-2 mb-4">{total ? `Tem ${total} no carrinho.` : "O carrinho está vazio."}</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/carrinho" className="botao">Ver carrinho</Link>
        <Link href="/produtos" className="botao botao-claro">Ver produtos</Link>
      </div>
    </>
  );
}
