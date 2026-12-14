"use client";

import { useState } from "react";

type Metodo = { nome: string; final: string; destaque: boolean };

// Escolher um método de pagamento: o escolhido fica em azul.
export function MetodosPagamento({ metodos }: { metodos: Metodo[] }) {
  const [escolhido, setEscolhido] = useState(metodos.find((m) => m.destaque)?.final ?? metodos[0]?.final);
  return (
    <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Método de pagamento">
      {metodos.map((m) => {
        const ativo = m.final === escolhido;
        return (
          <button
            key={m.final}
            type="button"
            role="radio"
            aria-checked={ativo}
            onClick={() => setEscolhido(m.final)}
            className={`cursor-pointer rounded-xl border p-3 text-left ${ativo ? "border-azul bg-azul text-white" : "border-linha bg-white text-marinho hover:border-azul"}`}
          >
            <span className={`block text-xs ${ativo ? "text-white/80" : "text-marinho/50"}`}>•••• {m.final}</span>
            <span className="mt-2 block text-sm font-bold">{m.nome}</span>
          </button>
        );
      })}
    </div>
  );
}
