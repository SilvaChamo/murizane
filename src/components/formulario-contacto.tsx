"use client";

import { useEffect, useState, useTransition } from "react";
import { envioDirecto, enviarMensagem, type Mensagem } from "@/app/contactos/enviar";
import { Icone } from "@/components/home-4/icone";
import { empresa } from "@/lib/dados";

export function FormularioContacto({ assunto = "", dica = "Escreva aqui a sua mensagem" }: { assunto?: string; dica?: string }) {
  const [directo, setDirecto] = useState(false);
  const [aEnviar, iniciar] = useTransition();
  const [feito, setFeito] = useState<{ email: boolean; whatsapp: boolean; correio: string; conversa: string } | null>(null);
  useEffect(() => {
    envioDirecto().then(setDirecto).catch(() => {});
  }, []);

  function enviar(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const campo = (nome: keyof Mensagem) => String(d.get(nome));
    const titulo = campo("assunto");
    const corpo = `${campo("mensagem")}\n\n${campo("nome")}\n${campo("telefone")}`;
    const correio = `mailto:${empresa.email}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(corpo)}`;
    const conversa = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(`${titulo}\n\n${corpo}`)}`;

    // Com as chaves no servidor, a mesma mensagem segue para o e-mail e para o WhatsApp sem abrir nada.
    if (directo) {
      setFeito(null);
      return iniciar(async () => {
        const mensagem = { nome: campo("nome"), telefone: campo("telefone"), assunto: titulo, mensagem: campo("mensagem") };
        const r = await enviarMensagem(mensagem, String(d.get("site"))).catch(() => ({ email: false, whatsapp: false }));
        setFeito({ ...r, correio, conversa });
        if (r.email && r.whatsapp) form.reset();
      });
    }

    if ((e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") location.href = correio;
    else {
      // Há navegadores que bloqueiam a janela nova: nesse caso o WhatsApp abre na própria página.
      const aba = open(conversa, "_blank");
      if (aba) aba.opener = null;
      else location.href = conversa;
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
        <textarea className="campo h-32 py-2" name="mensagem" required maxLength={700} placeholder={dica} />
      </label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button className="botao gap-2" value="whatsapp" disabled={aEnviar}>
          <Icone nome="whatsapp" className="size-4" /> Enviar por WhatsApp
        </button>
        <button className="botao botao-claro gap-2" value="email" disabled={aEnviar}>
          <Icone nome="carta" className="size-4" /> Enviar por e-mail
        </button>
      </div>
      {/* Campo escondido: só os programas de spam o preenchem. */}
      <input className="hidden" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {feito && (
        <p role="status" className="descricao flex flex-wrap gap-x-3 sm:col-span-2">
          {feito.email && feito.whatsapp ? "Mensagem enviada para o e-mail e para o WhatsApp" : feito.email ? "Mensagem enviada por e-mail" : feito.whatsapp ? "Mensagem enviada por WhatsApp" : "Não foi possível enviar daqui"}
          {!feito.whatsapp && <a className="text-azul underline" href={feito.conversa} target="_blank" rel="noreferrer">Enviar também pelo WhatsApp</a>}
          {!feito.email && <a className="text-azul underline" href={feito.correio}>Enviar também pelo e-mail</a>}
        </p>
      )}
    </form>
  );
}
