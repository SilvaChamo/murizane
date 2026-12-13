"use client";

import { Icone } from "@/components/home-4/icone";
import { empresa } from "@/lib/dados";

// coluna: na barra lateral, um campo por linha e botões a toda a largura, como no carrinho.
export function FormularioContacto({ assunto = "", dica = "Escreva aqui a sua mensagem", coluna = false }: { assunto?: string; dica?: string; coluna?: boolean }) {
  function enviar(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const titulo = String(d.get("assunto"));
    const corpo = `${d.get("mensagem")}\n\n${d.get("nome")}\n${d.get("telefone")}`;
    if ((e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") location.href = `mailto:${empresa.email}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(corpo)}`;
    else open(`https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(`${titulo}\n\n${corpo}`)}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={enviar} className={`grid gap-4 text-sm font-bold sm:grid-cols-2 lg:text-base ${coluna ? "sm:*:col-span-2" : "mt-4"}`}>
      <label>
        Nome
        <input className="campo" name="nome" required autoComplete="name" placeholder="O seu nome" />
      </label>
      <label>
        Telefone
        <input className="campo" name="telefone" type="tel" required autoComplete="tel" pattern="[0-9+ ]{9,17}" title="Escreva um número com pelo menos 9 algarismos" placeholder="Ex.: 84 000 0000" />
      </label>
      <label className="sm:col-span-2">
        Assunto
        <input className="campo" name="assunto" required defaultValue={assunto} placeholder="Assunto da mensagem" />
      </label>
      <label className="sm:col-span-2">
        Mensagem
        <textarea className="campo h-32 py-2" name="mensagem" required placeholder={dica} />
      </label>
      <div className={`flex flex-wrap gap-3 sm:col-span-2 ${coluna ? "*:w-full" : ""}`}>
        <button className="botao gap-2" value="whatsapp">
          <Icone nome="whatsapp" className="size-4" /> Enviar por WhatsApp
        </button>
        <button className="botao botao-claro gap-2" value="email">
          <Icone nome="carta" className="size-4" /> Enviar por e-mail
        </button>
      </div>
    </form>
  );
}
