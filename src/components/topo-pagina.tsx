import Image from "next/image";
import fabrica from "@/fotos/fabrica.webp";

/** Os títulos levam as duas cores do site: a última palavra em azul claro. */
export function DuasCores({ texto, cor = "text-azul" }: { texto: string; cor?: string }) {
  const i = texto.lastIndexOf(" ");
  return i < 0 ? texto : <>{texto.slice(0, i + 1)}<span className={cor}>{texto.slice(i + 1)}</span></>;
}

/** O traço azul por cima dos títulos à esquerda que não têm antetítulo; os centrados não o levam. */
export function Traco() {
  return <span aria-hidden="true" className="mb-2 block h-1 w-8 rounded-full bg-azul" />;
}

export function TopoPagina({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="relative mb-10 flex h-48 items-center overflow-hidden bg-marinho text-white">
      <Image src={fabrica} alt="" fill sizes="100vw" className="object-cover object-[center_60%]" loading="eager" />
      <div className="absolute inset-0 bg-[#071d45]/70" />
      <div className="pagina relative text-center">
        <h1 className="titulo text-[40px] sm:text-[52px] md:text-[64px]"><DuasCores texto={titulo} cor="text-[#7fd4f5]" /></h1>
        <p className="descricao mx-auto max-w-3xl whitespace-pre-line text-[15px] sm:text-base lg:text-lg">{texto}</p>
      </div>
    </div>
  );
}
