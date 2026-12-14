"use client";

import { Icone } from "@/components/home-4/icone";
import { empresa } from "@/lib/dados";

export function FormularioContacto({ assunto = "", dica = "Escreva aqui a sua mensagem" }: { assunto?: string; dica?: string }) {
  function enviar(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const titulo = String(d.get("assunto"));
    const corpo = `${d.get("mensagem")}\n\n${d.get("nome")}\n${d.get("telefone")}`;
    if ((e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") location.href = `mailto:${empresa.email}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(corpo)}`;
    else {
      const url = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(`${titulo}\n\n${corpo}`)}`;
      // Há navegadores que bloqueiam a janela nova: nesse caso o WhatsApp abre na própria página.
      const aba = open(url, "_blank");
      if (aba) aba.opener = null;
      else location.href = url;
    }
  }

  return (
    <form onSubmit={enviar} className="mt-4 grid gap-4 text-sm font-bold sm:grid-cols-2 lg:text-base">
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
      <div className="flex flex-wrap gap-3 sm:col-span-2">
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
