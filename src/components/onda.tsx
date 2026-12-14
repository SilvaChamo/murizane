import { useId } from "react";

const opacas = ["rgba(11,47,107,0.7)", "rgba(41,168,224,0.5)", "rgba(21,101,200,0.3)"];
const transparentes = ["rgba(41,168,224,0.35)", "rgba(255,255,255,0.22)", "rgba(255,255,255,0.4)"];

export function Onda({ transparente = false }: { transparente?: boolean }) {
  const id = useId();
  const cores = transparente ? transparentes : opacas;
  return (
    <svg className="waves -mb-px block max-sm:h-[45px]!" preserveAspectRatio="none" shapeRendering="auto" viewBox="0 24 150 28" aria-hidden="true">
      <defs>
        <path id={id} d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
      </defs>
      <g className="parallax">
        <use href={`#${id}`} fill={cores[0]} x="48" y="0" />
        <use href={`#${id}`} fill={cores[1]} x="48" y="3" />
        <use href={`#${id}`} fill={cores[2]} x="48" y="5" />
        <use href={`#${id}`} fill="#fff" x="48" y="7" />
      </g>
    </svg>
  );
}
