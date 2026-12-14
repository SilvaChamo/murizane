import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, watch } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// As fotos editam-se nas pastas da empresa, ao lado do projecto; o site usa a cópia em src/fotos.
const fotos = {
  "Produtos/Maquina.webp": "escritorio.webp",
  "Produtos/MaquinaII.webp": "dispensador.webp",
  "IMG/Em casa.jpg": "em-casa.jpg",
  "Slides/Banner.webp": "quem-somos.webp",
  "IMG/Filtragem.webp": "fabrica.webp",
  "BG/bg1.webp": "fundo-mar.webp",
  "Produtos/2/350mL.webp": "produto-350ml.webp",
  "Produtos/Caixas/350ml.webp": "caixa-350ml.webp",
  "Produtos/Caixas/0,5L.webp": "caixa-500ml.webp",
  "Produtos/Caixas/1,5L.webp": "caixa-1500ml.webp",
  "Produtos/2/0,5L.webp": "produto-500ml.webp",
  "Produtos/2/1,5L.webp": "produto-1500ml.webp",
  "Produtos/2/5,L.webp": "produto-5l.webp",
  "Produtos/2/12L.webp": "produto-12l.webp",
  "Produtos/2/18,9L.webp": "produto-20l.webp",
  "Slides/Na cozinha.webp": "cozinha.webp",
  "Transporte/Tr1.webp": "transporte-1.webp",
  "Transporte/Tr2.webp": "transporte-2.webp",
  "Transporte/Tr3.webp": "transporte-3.webp",
};
// Fotos do slide: a de Hero/Final manda; sem ela, fica a de Hero.
// «Hero1 juntas» é a Hero1 com as garrafas encostadas; deixa de contar quando a Hero1 for trocada.
const slides = {
  "hero-1.webp": ["Hero/Final/Hero1 juntas.webp", "Hero/Final/Hero1.webp", "Hero/1.webp"],
  "hero-2.webp": ["Hero/Final/Hero2.webp", "Hero/2.webp"],
  "hero-3.webp": ["Hero/Final/Hero3.webp", "Hero/3.webp"],
  "hero-praia.webp": ["Hero/Final/Hero4.webp", "Hero/praia.webp"],
};
const empresa = path.join(process.cwd(), "..");
const destino = path.join(process.cwd(), "src/fotos");

function copiar(de: string, para: string) {
  if (!existsSync(para) || !readFileSync(de).equals(readFileSync(para))) copyFileSync(de, para);
}

function ultrapassada(foto: string) {
  const original = foto.replace(" juntas", "");
  return original !== foto && existsSync(original) && statSync(original).ctimeMs > statSync(foto).ctimeMs;
}

function copiarFotos() {
  mkdirSync(destino, { recursive: true });
  for (const [origem, nome] of Object.entries(fotos)) {
    const de = path.join(empresa, origem);
    if (existsSync(de)) copiar(de, path.join(destino, nome));
  }
  for (const [nome, origens] of Object.entries(slides)) {
    const de = origens.map((o) => path.join(empresa, o)).find((o) => existsSync(o) && !ultrapassada(o));
    if (de) copiar(de, path.join(destino, nome));
  }
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(fase: string) {
  copiarFotos();
  if (fase === PHASE_DEVELOPMENT_SERVER) {
    let espera: NodeJS.Timeout;
    for (const pasta of ["Produtos", "Slides", "Hero", "Transporte", "IMG", "BG"].map((p) => path.join(empresa, p)).filter(existsSync)) {
      watch(pasta, { recursive: true }, () => {
        clearTimeout(espera);
        espera = setTimeout(copiarFotos, 500);
      });
    }
  }
  return nextConfig;
}
