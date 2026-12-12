"use client";

import { useMemo, useSyncExternalStore } from "react";

export type Carrinho = Record<string, number>;

const CHAVE = "murizane-carrinho";
const EVENTO = "carrinho";

function ler() {
  return localStorage.getItem(CHAVE) ?? "{}";
}

function subscrever(avisar: () => void) {
  addEventListener(EVENTO, avisar);
  addEventListener("storage", avisar);
  return () => {
    removeEventListener(EVENTO, avisar);
    removeEventListener("storage", avisar);
  };
}

function converter(texto: string): Carrinho {
  try {
    const dados = JSON.parse(texto) as Carrinho;
    return Object.fromEntries(Object.entries(dados ?? {}).filter(([, q]) => Number.isInteger(q) && q > 0));
  } catch {
    return {};
  }
}

export function definirQuantidade(id: string, quantidade: number) {
  const carrinho = converter(ler());
  if (quantidade > 0) carrinho[id] = Math.min(quantidade, 999);
  else delete carrinho[id];
  localStorage.setItem(CHAVE, JSON.stringify(carrinho));
  dispatchEvent(new Event(EVENTO));
}

export function esvaziar() {
  localStorage.removeItem(CHAVE);
  dispatchEvent(new Event(EVENTO));
}

export function useCarrinho() {
  const texto = useSyncExternalStore(subscrever, ler, () => "{}");
  return useMemo(() => converter(texto), [texto]);
}
