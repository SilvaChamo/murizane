"use client";

import { useState, useTransition } from "react";
import { pagar } from "@/app/carrinho/pagar";
import type { Carrinho } from "@/lib/carrinho";
import { contas, type Dados } from "@/lib/encomenda";

export const avisoDemo = "Demonstração: nenhum valor é cobrado e a encomenda não chega à empresa.";

// O passo M-Pesa da VisualDesign (e-Mola igual): pede o número e confirma-se no telemóvel.
export function Pagamento({ carrinho, dados, demo, pago, voltar }: { carrinho: Carrinho; dados: Dados; demo: boolean; pago: (r: { referencia: string; demo: boolean }) => void; voltar: () => void }) {
  const [numero, setNumero] = useState(dados.telefone);
  const [erro, setErro] = useState("");
  const [aPagar, iniciar] = useTransition();
  const nome = dados.pagamento;

  function concluir(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    iniciar(async () => {
      const r = await pagar(carrinho, dados, numero).catch(() => ({ erro: "Não foi possível concluir o pagamento." }));
      if ("erro" in r) return setErro(r.erro);
      if ("referencia" in r) pago(r);
    });
  }

  return (
    <form onSubmit={concluir} className="mx-auto grid max-w-lg gap-4 rounded-2xl border border-linha p-6 text-center lg:p-8">
      {demo && <p className="descricao rounded-lg bg-amber-100 p-3 font-bold text-amber-900">{avisoDemo}</p>}
      <h2 className="titulo-pequeno">Pagar com {nome}</h2>
      <p className="descricao">Valor a pagar: <strong>{contas(carrinho).totalTexto}</strong></p>

      {aPagar ? (
        <div role="status" className="grid justify-items-center gap-3 py-4">
          <span aria-hidden className="size-8 animate-spin rounded-full border-4 border-linha border-t-azul" />
          <p className="descricao">Enviámos o pedido de pagamento para o número indicado. Abra o pedido do {nome} no telemóvel e escreva lá o seu PIN (não é aqui no site). Pode demorar até 1 minuto.</p>
        </div>
      ) : (
        <>
          <label className="text-left font-bold">
            Número {nome}
            <input className="campo" type="tel" inputMode="numeric" required pattern="[0-9+ ]{9,17}" value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Ex.: 84 000 0000" />
          </label>
          {erro && <p role="alert" className="descricao font-bold text-red-700">{erro}</p>}
          <button className="botao w-full">Pagar com {nome}</button>
          <button type="button" className="botao botao-claro w-full" onClick={voltar}>Voltar ao carrinho</button>
        </>
      )}
    </form>
  );
}
