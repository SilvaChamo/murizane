"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Icone } from "@/components/home-4/icone";
import { definirQuantidade, esvaziar, useCarrinho } from "@/lib/carrinho";
import { enviarPorEmail } from "@/app/carrinho/enviar";
import { empresa } from "@/lib/dados";
import { campos, contas, mt, textoEncomenda, type Dados } from "@/lib/encomenda";

const passo = "botao botao-claro h-8 w-8 px-0 text-sm";

export function Encomenda() {
  const carrinho = useCarrinho();
  const [envio, setEnvio] = useState("");
  const [enviada, setEnviada] = useState(false);
  const [erro, setErro] = useState("");
  const [aEnviar, iniciar] = useTransition();
  const { linhas, totalTexto } = contas(carrinho);

  if (enviada)
    return (
      <div role="status" className="mx-auto max-w-2xl rounded-2xl bg-gelo p-6 text-center lg:p-10">
        <h2 className="titulo-pequeno">Encomenda enviada</h2>
        <p className="descricao mt-1">Recebemos a sua nova encomenda. Entramos em contacto pelo telefone que indicou</p>
        <Link href="/produtos" className="botao mt-5">Ver produtos</Link>
      </div>
    );

  if (envio)
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-gelo p-6 text-center lg:p-10">
        <h2 className="titulo-pequeno">Falta enviar a mensagem</h2>
        <p className="descricao mt-1">A encomenda só chega à empresa depois de carregar em «Enviar» no WhatsApp</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a className="botao" href={envio} target="_blank" rel="noreferrer">Abrir o WhatsApp</a>
          <button type="button" className="botao botao-claro" onClick={() => { esvaziar(); setEnvio(""); }}>Já enviei</button>
          <button type="button" className="botao botao-claro" onClick={() => setEnvio("")}>Alterar</button>
        </div>
        <p className="descricao mt-4">Sem WhatsApp? Ligue para +258 {empresa.telefones.join(" ou +258 ")}</p>
      </div>
    );

  if (!linhas.length)
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-gelo p-10 text-center">
        <Icone nome="carrinho" className="mx-auto size-12 text-azul" />
        <p className="descricao mt-3 mb-5">O carrinho está vazio</p>
        <Link href="/produtos" className="botao">Ver produtos</Link>
      </div>
    );

  function enviar(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const d = Object.fromEntries(campos.map((c) => [c, String(f.get(c))])) as Dados;
    setErro("");
    if ((e.nativeEvent.submitter as HTMLButtonElement | null)?.value === "whatsapp") {
      const ligacao = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(textoEncomenda(carrinho, d))}`;
      open(ligacao, "_blank", "noopener");
      return setEnvio(ligacao);
    }
    iniciar(async () => {
      const r = await enviarPorEmail(carrinho, d).catch(() => ({ erro: "Não foi possível enviar o e-mail." }));
      if (r.erro) return setErro(r.erro);
      esvaziar();
      setEnviada(true);
    });
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
      {/* As duas colunas fixam: a mais curta fica parada enquanto a outra sobe. */}
      <div className="lg:sticky lg:top-24">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-linha text-base lg:text-lg">
              <th className="p-3 lg:h-[5.25rem]">Produto</th>
              <th className="p-3 text-center">Quantidade</th>
              <th className="p-3 text-right max-sm:hidden">Subtotal</th>
            </tr>
          </thead>
          <tbody className="descricao">
            {linhas.map((p) => (
              <tr key={p.id} className="even:bg-gelo">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Image src={p.imagem} alt="" sizes="80px" className={`size-20 rounded-xl max-sm:hidden ${p.retrato ? "object-contain" : "object-cover"}`} />
                    <div className="text-[13px]">
                      <span className="block text-[15px] font-bold lg:text-base">{p.nome}</span>
                      <span className="block">{p.venda === "garrafa" ? "À garrafa" : p.embalagem}</span>
                      <span className="block">{p.preco ? `${mt(p.unitario)} por ${p.venda}` : "Preço sob consulta"}</span>
                      <span className="block font-bold text-azul sm:hidden">{p.preco ? mt(p.subtotal) : "Sob consulta"}</span>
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
                <td className="p-3 text-right font-bold whitespace-nowrap max-sm:hidden">{p.preco ? mt(p.subtotal) : "Sob consulta"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link href="/produtos" className="botao mt-5">Continuar a comprar</Link>
      </div>

      <form onSubmit={enviar} className="overflow-hidden rounded-2xl bg-gelo text-sm font-bold lg:sticky lg:top-24 lg:text-base">
        {/* Altura do cabeçalho da tabela, para as duas linhas ficarem alinhadas. */}
        <div className="flex min-h-[5.25rem] flex-col justify-center bg-marinho px-6 py-4 text-white">
          <h2 className="titulo-pequeno">Dados de entrega</h2>
          <p className="descricao font-normal text-white/80">Onde e a quem entregamos os produtos</p>
        </div>
        <div className="grid gap-4 p-6">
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
            Total <span className="text-right">{totalTexto}</span>
          </p>
          {erro && <p role="alert" className="descricao font-bold text-red-700">{erro} Pode enviar pelo WhatsApp.</p>}
          <button className="botao w-full gap-2" disabled={aEnviar}>
            <Icone nome="carta" className="size-4" /> {aEnviar ? "A enviar…" : "Enviar encomenda"}
          </button>
          <button className="botao botao-claro w-full gap-2" value="whatsapp" disabled={aEnviar}>
            <Icone nome="whatsapp" className="size-4" /> Enviar por WhatsApp
          </button>
          <p className="descricao flex gap-2 font-normal"><Icone nome="camiao" className="mt-0.5 size-5 text-azul" />Transporte grátis para Maputo e Matola</p>
        </div>
      </form>
    </div>
  );
}
