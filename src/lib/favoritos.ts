"use client";

import { useMemo, useSyncExternalStore } from "react";

const CHAVE = "murizane-favoritos";
const EVENTO = "favoritos";

function ler() {
  return localStorage.getItem(CHAVE) ?? "[]";
}

function subscrever(avisar: () => void) {
  addEventListener(EVENTO, avisar);
  addEventListener("storage", avisar);
  return () => {
    removeEventListener(EVENTO, avisar);
    removeEventListener("storage", avisar);
  };
}

function converter(texto: string): string[] {
  try {
    const dados: unknown = JSON.parse(texto);
    return Array.isArray(dados) ? dados.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function alternarFavorito(id: string) {
  const actuais = converter(ler());
  localStorage.setItem(CHAVE, JSON.stringify(actuais.includes(id) ? actuais.filter((x) => x !== id) : [...actuais, id]));
  dispatchEvent(new Event(EVENTO));
}

export function useFavoritos() {
  const texto = useSyncExternalStore(subscrever, ler, () => "[]");
  return useMemo(() => converter(texto), [texto]);
}
