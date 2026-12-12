"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icone } from "@/components/home-4/icone";
import { definirQuantidade, esvaziar, useCarrinho } from "@/lib/carrinho";
import { empresa, produtos } from "@/lib/dados";

const passo = "botao botao-claro w-8 px-0";
const plural = { caixa: "caixas", garrafa: "garrafas", "garrafão": "garrafões" } as const;
const valor = (preco: string) => Number(preco.replace(/\D/g, ""));
const mt = (n: number) => `${n.toLocaleString("pt-PT")} MT`;

export function Encomenda() {
  const carrinho = useCarrinho();
  const [envio, setEnvio] = useState("");
  const linhas = produtos.filter((p) => carrinho[p.id]).map((p) => {
    const q = carrinho[p.id];
    const unidade = q === 1 ? p.venda : plural[p.venda as keyof typeof plural];
    return { ...p, q, unidade, unitario: valor(p.preco), subtotal: q * valor(p.preco) };
  });
  const total = linhas.reduce((soma, l) => soma + l.subtotal, 0);

  if (envio)
    return (
      <div className="mx-auto max-w-2xl rounded-3xl bg-gelo p-6 text-center lg:p-10">
        <h2 className="titulo-pequeno">Falta enviar a mensagem</h2>
        <p className="descricao mt-1">A encomenda só chega à empresa depois de carregar em «Enviar» no WhatsApp.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a className="botao" href={envio} target="_blank" rel="noreferrer">Abrir o WhatsApp</a>
          <button type="button" className="botao botao-claro" onClick={() => { esvaziar(); setEnvio(""); }}>Já enviei</button>
          <button type="button" className="botao botao-claro" onClick={() => setEnvio("")}>Alterar</button>
        </div>
        <p className="descricao mt-4">Sem WhatsApp? Ligue para +258 {empresa.telefones.join(" ou +258 ")}.</p>
      </div>
    );

  if (!linhas.length)
    return (
      <div className="mx-auto max-w-2xl rounded-3xl bg-gelo p-10 text-center">
        <Icone nome="carrinho" className="mx-auto size-12 text-azul" />
        <p className="descricao mt-3 mb-5">O carrinho está vazio.</p>
        <Link href="/produtos" className="botao">Ver produtos</Link>
      </div>
    );

  function enviar(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const texto = [
      "Olá, quero encomendar Água Murizane:",
      ...linhas.map((p) => `- ${p.nome}: ${p.q} ${p.unidade} × ${mt(p.unitario)} = ${mt(p.subtotal)}`),
      `Total: ${mt(total)}`,
      "",
      `Nome: ${d.get("nome")}`,
      `Telefone: ${d.get("telefone")}`,
      `Zona: ${d.get("zona")}`,
      `Endereço: ${d.get("endereco")}`,
    ].join("\n");
    const ligacao = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;
    open(ligacao, "_blank", "noopener");
    setEnvio(ligacao);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
      <div>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-linha text-base lg:text-lg">
              <th className="p-3">Produto</th>
              <th className="p-3 text-center">Quantidade</th>
              <th className="p-3 text-right max-sm:hidden">Subtotal</th>
            </tr>
          </thead>
          <tbody className="descricao">
            {linhas.map((p) => (
              <tr key={p.id} className="even:bg-gelo">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Image src={p.imagem} alt="" sizes="80px" className="size-20 rounded-xl object-cover max-sm:hidden" />
                    <div>
                      <span className="block text-[15px] font-bold lg:text-base">{p.nome}</span>
                      <span className="block">{p.venda === "garrafa" ? "À garrafa" : p.embalagem}</span>
                      <span className="block">{mt(p.unitario)} por {p.venda}</span>
                      <span className="block font-bold text-azul sm:hidden">{mt(p.subtotal)}</span>
                      <button type="button" className="cursor-pointer underline hover:text-azul" aria-label={`Remover: ${p.nome}`} onClick={() => definirQuantidade(p.id, 0)}>Remover</button>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                    <button type="button" className={passo} aria-label={`Tirar um: ${p.nome}`} onClick={() => definirQuantidade(p.id, p.q - 1)}>−</button>
                    <span className="grid h-8 w-7 place-items-center font-bold">{p.q}</span>
                    <button type="button" className={passo} aria-label={`Juntar um: ${p.nome}`} onClick={() => definirQuantidade(p.id, p.q + 1)}>+</button>
                  </div>
                  <span className="block text-center first-letter:uppercase">{p.unidade}</span>
                </td>
                <td className="p-3 text-right font-bold whitespace-nowrap max-sm:hidden">{mt(p.subtotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link href="/produtos" className="botao botao-claro mt-5">Continuar a comprar</Link>
      </div>

      <form onSubmit={enviar} className="grid gap-4 rounded-3xl bg-gelo p-6 text-sm font-bold lg:sticky lg:top-24 lg:text-base">
        <h2 className="titulo-pequeno">Dados de entrega</h2>
        <label>
          Nome
          <input className="campo" name="nome" required autoComplete="name" placeholder="O seu nome" />
        </label>
        <label>
          Telefone
          <input className="campo" name="telefone" type="tel" required autoComplete="tel" pattern="[0-9+ ]{9,17}" title="Escreva um número com pelo menos 9 algarismos" placeholder="Ex.: 84 000 0000" />
        </label>
        <label>
          Zona
          <select className="campo" name="zona">
            <option>Maputo</option>
            <option>Matola</option>
            <option>Outra zona</option>
          </select>
        </label>
        <label>
          Endereço de entrega
          <input className="campo" name="endereco" required autoComplete="street-address" placeholder="Bairro, rua e número" />
        </label>
        <p className="titulo-pequeno flex items-baseline justify-between border-t border-linha pt-4">
          Total <span>{mt(total)}</span>
        </p>
        <button className="botao w-full gap-2">
          <Icone nome="whatsapp" className="size-4" /> Enviar encomenda por WhatsApp
        </button>
        <p className="descricao flex gap-2 font-normal"><Icone nome="camiao" className="mt-0.5 size-5 text-azul" />Transporte grátis para Maputo e Matola.</p>
      </form>
    </div>
  );
}
