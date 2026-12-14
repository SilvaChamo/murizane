"use client";

import { Icone } from "@/components/home-4/icone";
import { empresa } from "@/lib/dados";

export function Newsletter() {
  function enviar(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    location.href = `mailto:${empresa.email}?subject=${encodeURIComponent("Quero receber as novidades")}&body=${encodeURIComponent(`Quero receber as novidades da Água Murizane no e-mail: ${email}`)}`;
  }

  return (
    <section className="pagina pb-10">
      <div className="flex flex-col gap-4 rounded-2xl bg-marinho p-5 text-white md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-azul"><Icone nome="carta" className="size-6" /></span>
          <div>
            <h2 className="titulo-pequeno font-extrabold">Receba as nossas novidades</h2>
            <p className="descricao">As novidades da Água Murizane no seu e-mail</p>
          </div>
        </div>
        <form onSubmit={enviar} className="w-full md:max-w-md">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input name="email" type="email" required autoComplete="email" aria-label="O seu e-mail" placeholder="O seu e-mail" className="h-11 w-full min-w-0 rounded-full sm:flex-1 bg-white px-4 text-sm text-marinho" />
            <button className="botao">Subscrever</button>
          </div>
        </form>
      </div>
    </section>
  );
}
