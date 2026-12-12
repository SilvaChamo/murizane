import caixa1500ml from "@/fotos/caixa-1500ml.webp";
import caixa350ml from "@/fotos/caixa-350ml.webp";
import caixa500ml from "@/fotos/caixa-500ml.webp";
import produto12l from "@/fotos/produto-12l.webp";
import produto1500ml from "@/fotos/produto-1500ml.webp";
import produto20l from "@/fotos/produto-20l.webp";
import produto350ml from "@/fotos/produto-350ml.webp";
import produto500ml from "@/fotos/produto-500ml.webp";
import produto5l from "@/fotos/produto-5l.webp";

export const empresa = {
  nome: "Água Murizane",
  proprietaria: "Divina, Lda",
  lema: "A diferença está na qualidade. Beba água com qualidade, para o bem da sua saúde.",
  morada: "Fomento, Rua 142, Matola, Maputo — Moçambique",
  telefones: ["86 951 2689", "86 866 2740"],
  whatsapp: "258869512689",
  email: "geral@divinalda.co.mz",
  facebook: "https://www.facebook.com/Murizane/",
  instagram: "https://www.instagram.com/agua_murizane/",
};

export const paginas = [
  { href: "/", nome: "Início" },
  { href: "/sobre", nome: "Sobre nós" },
  { href: "/produtos", nome: "Produtos" },
  { href: "/perguntas", nome: "Perguntas" },
  { href: "/contactos", nome: "Contactos" },
];

// preco: como aparece no botão; vazio mostra «Sob consulta».
// venda: a unidade a que o preço se refere; o total do carrinho é quantidade × preço.
// caixa: foto da caixa, mostrada no cartão ao passar o rato.
export const produtos = [
  { id: "350ml", nome: "Água Murizane 350 ml", embalagem: "Caixa de 24 unidades", etiqueta: "Caixa de 24", categoria: "Garrafas de 350 ml", imagem: produto350ml, caixa: caixa350ml, preco: "Caixa 350 MT", venda: "caixa" },
  { id: "500ml", nome: "Água Murizane 0,5 L", embalagem: "Caixa de 24 unidades", etiqueta: "Caixa de 24", categoria: "Garrafas de 0,5 L", imagem: produto500ml, caixa: caixa500ml, preco: "Caixa 420 MT", venda: "caixa" },
  { id: "1500ml", nome: "Água Murizane 1,5 L", embalagem: "Caixa de 12 unidades", etiqueta: "Caixa de 12", categoria: "Garrafas de 1,5 L", imagem: produto1500ml, caixa: caixa1500ml, preco: "Caixa 420 MT", venda: "caixa" },
  { id: "5l", nome: "Água Murizane 5 L", embalagem: "Caixa de 4 unidades", etiqueta: "Caixa de 4", categoria: "Embalagens de 5 L", imagem: produto5l, preco: "60 MT", venda: "garrafa" },
  { id: "12l", nome: "Água Murizane 12 L", embalagem: "Garrafão de 12 litros", etiqueta: "Garrafão", categoria: "Garrafões de 12 L", imagem: produto12l, preco: "120 MT", venda: "garrafão" },
  { id: "18l", nome: "Água Murizane 18,9 L", embalagem: "Garrafão retornável", etiqueta: "Retornável", categoria: "Garrafões de 18,9 L", imagem: produto20l, preco: "200 MT", venda: "garrafão" },
];

export const passos = [
  ["Captação", "A água vem de um aquífero a 68 metros de profundidade, protegido de óleos e outras impurezas."],
  ["Armazenamento", "Fica em reservatórios com capacidade suficiente para a produção."],
  ["Filtração", "Retiramos as impurezas sem alterar as características químicas e físico-químicas da água."],
  ["Envasamento", "A sala de enchimento e a lavagem e desinfecção dos vasilhames mantêm-se em perfeita higiene."],
  ["Rotulagem", "A marca é colocada em todas as embalagens, fora da sala de envasamento."],
  ["Distribuição", "Levamos a água à cidade e província de Maputo e à cidade de Xai-Xai."],
];

export const perguntas = [
  {
    grupo: "Sobre a água Murizane",
    itens: [
      ["Onde fazem a captação da água?", "Num aquífero a 68 metros de profundidade."],
      ["Como garantem que é mineral?", "No processo de produção a água não perde nenhuma característica química nem físico-química."],
      ["Onde fazem o fornecimento?", "Na cidade e província de Maputo e na cidade de Xai-Xai."],
    ],
  },
  {
    grupo: "Qualidade da água",
    itens: [
      ["É mineral ou purificada?", "É mineral: não passa por nenhum processo de tratamento."],
      ["Tem gás?", "Não, a Água Murizane não tem gás."],
      ["Fazem ensaios de laboratório?", "Sim, para certificar a qualidade que chega ao cliente."],
    ],
  },
  {
    grupo: "Encomendas e entrega",
    itens: [
      ["Como faço uma encomenda?", "Junte os produtos ao carrinho, preencha os dados de entrega e envie a encomenda por WhatsApp."],
      ["O transporte é pago?", "O transporte é grátis para Maputo e Matola."],
      ["Que tamanhos há?", "350 ml, 0,5 L, 1,5 L, 5 L, 12 L e 18,9 L."],
      ["O garrafão de 18,9 L é retornável?", "Sim, é retornável."],
    ],
  },
];
