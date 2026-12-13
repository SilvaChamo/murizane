import { empresa } from "@/lib/dados";

export function BarraContactos() {
  return (
    <div className="bg-marinho text-white">
      <div className="pagina flex h-10 items-center justify-between gap-3 text-sm whitespace-nowrap">
        <div className="flex gap-4">
          <a href={`tel:+258${empresa.telefones[0].replaceAll(" ", "")}`}>+258 {empresa.telefones[0]}</a>
          <a className="hidden sm:inline" href={`mailto:${empresa.email}`}>{empresa.email}</a>
        </div>
        <div className="flex gap-4">
          <a href={empresa.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a href={empresa.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </div>
  );
}
