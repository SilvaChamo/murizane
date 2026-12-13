import Image from "next/image";
import fabrica from "@/fotos/fabrica.webp";

export function TopoPagina({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="relative mb-10 flex h-48 items-center overflow-hidden bg-marinho text-white">
      <Image src={fabrica} alt="" fill sizes="100vw" className="object-cover object-[center_60%]" loading="eager" />
      <div className="absolute inset-0 bg-[#071d45]/70" />
      <div className="pagina relative text-center">
        <h1 className="titulo text-[40px] sm:text-[52px] md:text-[64px]">{titulo}</h1>
        <p className="descricao mx-auto max-w-3xl whitespace-pre-line text-[15px] sm:text-base lg:text-lg">{texto}</p>
      </div>
    </div>
  );
}
