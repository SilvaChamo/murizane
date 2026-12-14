"use client";

import { useState } from "react";

export function CampoSenha({ nome, id, placeholder = "Escreva a senha", classeCampo = "", rotulo = "Senha" }: { nome: string; id: string; placeholder?: string; classeCampo?: string; rotulo?: string }) {
  const [mostrar, setMostrar] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        name={nome}
        type={mostrar ? "text" : "password"}
        placeholder={placeholder}
        aria-label={rotulo}
        autoComplete="new-password"
        className={`campo mt-0 w-full pr-11 ${classeCampo}`}
      />
      <button
        type="button"
        onClick={() => setMostrar((v) => !v)}
        aria-label={mostrar ? "Esconder a senha" : "Mostrar a senha"}
        aria-pressed={mostrar}
        className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-marinho/60 hover:text-marinho"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
          {mostrar ? (
            <>
              <path d="M3 3l18 18" />
              <path d="M10.6 6.1A10 10 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-2.6 3.3M6.6 6.6A16 16 0 0 0 2.5 12s3.5 6 9.5 6a9.7 9.7 0 0 0 4.1-.9" />
              <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
            </>
          ) : (
            <>
              <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
              <circle cx="12" cy="12" r="3" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
