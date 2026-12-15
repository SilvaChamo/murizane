import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, watch, writeFileSync } from "node:fs";
import { createConnection } from "node:net";
import { homedir } from "node:os";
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

// Peso máximo das fotos do site: 100 KB, e 200 KB nas que vão a toda a largura (banners).
const banners = /^(hero-|fabrica|fundo-mar|escritorio|quem-somos)/;

async function reduzir(dados: Buffer, limite: number, nome: string) {
  const { default: sharp } = await import("sharp");
  const { width = 0 } = await sharp(dados).metadata();
  // Primeiro aperta a compressão; só se não chegar é que encolhe a imagem.
  for (const escala of [1, 0.9, 0.8, 0.7]) {
    for (const quality of [82, 76, 70]) {
      const imagem = sharp(dados).resize({ width: Math.round(width * escala) });
      const saida = await (nome.endsWith(".jpg") ? imagem.jpeg({ quality, mozjpeg: true }) : imagem.webp({ quality, effort: 6, smartSubsample: true })).toBuffer();
      if (saida.length <= limite) return saida;
    }
  }
  return dados;
}

async function copiar(de: string, para: string) {
  const nome = path.basename(para);
  const limite = (banners.test(nome) ? 200 : 100) * 1024;
  let dados = readFileSync(de);
  if (dados.length > limite) dados = Buffer.from(await reduzir(dados, limite, nome));
  if (!existsSync(para) || !dados.equals(readFileSync(para))) writeFileSync(para, dados);
}

function ultrapassada(foto: string) {
  const original = foto.replace(" juntas", "");
  return original !== foto && existsSync(original) && statSync(original).ctimeMs > statSync(foto).ctimeMs;
}

async function copiarFotos() {
  mkdirSync(destino, { recursive: true });
  for (const [origem, nome] of Object.entries(fotos)) {
    const de = path.join(empresa, origem);
    if (existsSync(de)) await copiar(de, path.join(destino, nome));
  }
  for (const [nome, origens] of Object.entries(slides)) {
    const de = origens.map((o) => path.join(empresa, o)).find((o) => existsSync(o) && !ultrapassada(o));
    if (de) await copiar(de, path.join(destino, nome));
  }
}

// Ao arrancar o projecto local, abre o túnel SSH para a base de dados da Murizane (a mesma do site online) se ainda não estiver aberto.
// shortcut: o IP do contentor (172.18.0.12) e o atalho «contabo» são os de hoje; se o Docker do servidor mudar o IP, actualizar aqui e em /etc/murinzane-site.env.
function abrirTunelBd() {
  const porta = process.env.MURIZANE_DB_PORT ?? "15432";
  if (!["127.0.0.1", "localhost"].includes(process.env.MURIZANE_DB_HOST ?? "")) return;
  const ligacao = createConnection({ host: "127.0.0.1", port: Number(porta) });
  ligacao.on("connect", () => ligacao.destroy());
  ligacao.on("error", () => {
    const chave = path.join(homedir(), ".ssh/claude_contabo");
    if (!existsSync(chave)) return;
    const args = ["-N", "-o", "BatchMode=yes", "-o", "IdentitiesOnly=yes", "-o", "ExitOnForwardFailure=yes", "-o", "ServerAliveInterval=30", "-i", chave, "-L", `127.0.0.1:${porta}:172.18.0.12:5432`, "contabo"];
    // Separado do servidor de desenvolvimento: fica aberto depois de ele parar, e o próximo arranque reaproveita-o.
    spawn("ssh", args, { detached: true, stdio: "ignore" }).on("error", () => {}).unref();
  });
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

export default async function config(fase: string) {
  await copiarFotos();
  if (fase === PHASE_DEVELOPMENT_SERVER) {
    abrirTunelBd();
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
