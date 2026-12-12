import Image from "next/image";
import fabrica from "@/fotos/fabrica.webp";

export function TopoPagina({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="relative mb-10 flex h-48 items-center overflow-hidden bg-marinho text-white">
      <Image src={fabrica} alt="" fill sizes="100vw" className="object-cover object-[center_60%]" loading="eager" />
      <div className="absolute inset-0 bg-[#071d45]/70 md:bg-transparent md:bg-gradient-to-r md:from-[#071d45] md:via-[#071d45]/70 md:to-transparent" />
      <div className="pagina relative">
        <h1 className="titulo">{titulo}</h1>
        <p className="descricao mt-1 max-w-xl">{texto}</p>
      </div>
    </div>
  );
}
