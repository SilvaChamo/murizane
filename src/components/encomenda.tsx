"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { confirmarCartao, demonstracao, pagar } from "@/app/carrinho/pagar";
import { Cotacao } from "@/components/cotacao";
import { Icone } from "@/components/home-4/icone";
import { avisoDemo, Pagamento } from "@/components/pagamento";
import { definirQuantidade, esvaziar, useCarrinho, type Carrinho } from "@/lib/carrinho";
import { campos, contas, mt, type Dados } from "@/lib/encomenda";

const passo = "botao botao-claro h-8 w-8 px-0 text-sm";

export function Encomenda() {
  const carrinho = useCarrinho();
  const [aPagar, setAPagar] = useState<Dados | null>(null);
  const [pago, setPago] = useState<{ carrinho: Carrinho; dados: Dados; quando: Date; referencia: string; demo: boolean } | null>(null);
  const [cotacao, setCotacao] = useState<{ dados: Dados; quando: Date } | null>(null);
  const [metodo, setMetodo] = useState("Cartão");
  const [erro, setErro] = useState("");
  const [modo, setModo] = useState({ movel: false, cartaoTeste: false });
  const [aPagarCartao, iniciar] = useTransition();
  const { linhas, totalTexto } = contas(carrinho);

  useEffect(() => {
    demonstracao().then(setModo);
    // O Stripe devolve o cliente a /carrinho?cartao=<sessão>: só com a sessão paga aparece a factura.
    const sessao = new URLSearchParams(location.search).get("cartao");
    if (!sessao) return;
    confirmarCartao(sessao).then((r) => {
      history.replaceState(null, "", "/carrinho");
      if ("erro" in r) return setErro(r.erro);
      setPago({ ...r, quando: new Date() });
      esvaziar();
    });
  }, []);

  if (pago)
    return (
      <>
        <div role="status" className="mx-auto mb-6 max-w-2xl rounded-2xl bg-gelo p-6 text-center print:hidden">
          <h2 className="titulo-pequeno">Pagamento confirmado</h2>
          <p className="descricao mt-1">
            {pago.demo
              ? `A factura foi enviada por WhatsApp para +258 ${pago.dados.telefone.replace(/^\+?258\s*/, "")}.`
              : "Descarregue a factura abaixo. Entramos em contacto pelo telefone que indicou."}
          </p>
          {pago.demo && <p className="descricao mt-3 font-bold text-amber-900">{avisoDemo}</p>}
        </div>
        <Cotacao {...pago} factura={pago} voltar={() => setPago(null)} />
      </>
    );

  if (!linhas.length)
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-gelo p-10 text-center">
        <Icone nome="carrinho" className="mx-auto size-12 text-azul" />
        <p className="descricao mt-3 mb-5">O carrinho está vazio</p>
        <Link href="/produtos" className="botao">Ver produtos</Link>
      </div>
    );

  function concluir(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const d = Object.fromEntries(campos.map((c) => [c, String(f.get(c))])) as Dados;
    if ((e.nativeEvent.submitter as HTMLButtonElement | null)?.value === "cotacao") {
      setCotacao({ dados: d, quando: new Date() });
      return scrollTo(0, 0);
    }
    setErro("");
    // Como na VisualDesign, o cartão segue do botão «Pagar» para a página segura do Stripe.
    if (d.pagamento !== "Cartão") {
      setAPagar(d);
      return scrollTo(0, 0);
    }
    iniciar(async () => {
      const r = await pagar(carrinho, d, "").catch(() => ({ erro: "Não foi possível concluir o pagamento." }));
      if ("erro" in r) return setErro(r.erro);
      if ("pagina" in r) return location.assign(r.pagina);
      setPago({ carrinho, dados: d, quando: new Date(), ...r });
      esvaziar();
      scrollTo(0, 0);
    });
  }

  return (
    <>
    {cotacao && <Cotacao carrinho={carrinho} {...cotacao} voltar={() => setCotacao(null)} />}
    {aPagar && <Pagamento carrinho={carrinho} dados={aPagar} demo={modo.movel} voltar={() => setAPagar(null)} pago={(r) => { setPago({ carrinho, dados: aPagar, quando: new Date(), ...r }); setAPagar(null); esvaziar(); scrollTo(0, 0); }} />}
    {/* Fica escondido, e não desmontado, para os dados escritos não se perderem ao voltar. */}
    <div hidden={!!cotacao || !!aPagar} className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
      {/* As duas colunas fixam: a mais curta fica parada enquanto a outra sobe. */}
      <div className="min-w-0 lg:sticky lg:top-24">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-left">
          <thead>
            <tr className="border-b border-linha text-base lg:text-lg">
              <th className="p-3 lg:h-[5.25rem]">Produto</th>
              <th className="p-3 text-center">Quantidade</th>
              <th className="p-3 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="descricao">
            {linhas.map((p) => (
              <tr key={p.id} className="even:bg-gelo">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Image src={p.imagem} alt="" sizes="80px" className={`size-20 rounded-xl ${p.retrato ? "object-contain" : "object-cover"}`} />
                    <div className="text-[13px]">
                      <span className="block text-[15px] font-bold lg:text-base">{p.nome}</span>
                      <span className="block">{p.venda === "garrafa" ? "À garrafa" : p.embalagem}</span>
                      <span className="block">{p.preco ? `${mt(p.unitario)} por ${p.venda}` : "Preço sob consulta"}</span>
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
                <td className="p-3 text-right font-bold whitespace-nowrap">{p.preco ? mt(p.subtotal) : "Sob consulta"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <Link href="/produtos" className="botao mt-5">Continuar a comprar</Link>
      </div>

      <form onSubmit={concluir} className="overflow-hidden rounded-2xl bg-[#e0effb] text-sm font-bold lg:sticky lg:top-24 lg:text-base">
        {/* Altura do cabeçalho da tabela, para as duas linhas ficarem alinhadas. */}
        <div className="flex min-h-[5.25rem] flex-col justify-center bg-marinho px-6 py-4 text-white">
          <h2 className="titulo-pequeno">Dados de entrega</h2>
          <p className="descricao font-normal text-white/80">Onde e a quem entregamos os produtos</p>
        </div>
        <div className="grid gap-3 p-6">
          <label>
            Nome
            <input className="campo" name="nome" required autoComplete="name" placeholder="O seu nome" />
          </label>
          <label>
            NUIT <span className="font-normal">(opcional)</span>
            <input className="campo" name="nuit" inputMode="numeric" pattern="[0-9]{9}" maxLength={9} title="O NUIT tem 9 algarismos" placeholder="9 algarismos" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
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
          </div>
          <label>
            Endereço de entrega
            <input className="campo" name="endereco" required autoComplete="street-address" placeholder="Bairro, rua e número" />
          </label>
          <p className="titulo-pequeno flex items-baseline justify-between border-t border-linha pt-4">
            Total <span className="text-right">{totalTexto}</span>
          </p>
          <label>
            Modalidade de pagamento
            <select className="campo" name="pagamento" value={metodo} onChange={(e) => setMetodo(e.target.value)}>
              <option>Cartão</option>
              <option>M-Pesa</option>
              <option>E-Mola</option>
            </select>
          </label>
          {erro && <p role="alert" className="descricao font-bold text-red-700">{erro}</p>}
          <button className="botao w-full" value="pagar" disabled={aPagarCartao}>{aPagarCartao ? "A abrir o pagamento…" : "Pagar"}</button>
          <button className="cursor-pointer justify-self-center text-azul underline hover:text-marinho" value="cotacao">Gerar cotação</button>
          <p className="descricao flex gap-2 font-normal"><Icone nome="camiao" className="mt-0.5 size-5 text-azul" />Transporte grátis para Maputo e Matola</p>
        </div>
      </form>
    </div>
    </>
  );
}
