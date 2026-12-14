import caixa1500ml from "@/fotos/caixa-1500ml.webp";
import caixa350ml from "@/fotos/caixa-350ml.webp";
import caixa500ml from "@/fotos/caixa-500ml.webp";
import dispensador from "@/fotos/dispensador.webp";
import produto12l from "@/fotos/produto-12l.webp";
import produto1500ml from "@/fotos/produto-1500ml.webp";
import produto20l from "@/fotos/produto-20l.webp";
import produto350ml from "@/fotos/produto-350ml.webp";
import produto500ml from "@/fotos/produto-500ml.webp";
import produto5l from "@/fotos/produto-5l.webp";

export const empresa = {
  nome: "Água Murizane",
  proprietaria: "Divina, Lda",
  lema: "A diferença está na qualidade. Beba água com qualidade, para o bem da sua saúde",
  morada: "Fomento, Rua 142, Matola, Maputo — Moçambique",
  telefones: ["86 951 2689", "86 866 2740"],
  whatsapp: "258869512689",
  email: "geral@divinalda.co.mz",
  emailVendas: "vendas@divinalda.co.mz",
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
// caixa: foto da caixa, mostrada no cartão ao passar o rato. retrato: foto ao alto, mostrada inteira.
export const produtos = [
  { id: "350ml", nome: "Água Murizane 350 ml", embalagem: "Caixa de 24 unidades", etiqueta: "Caixa de 24", categoria: "Garrafas de 350 ml", imagem: produto350ml, caixa: caixa350ml, preco: "Caixa 350 MT", venda: "caixa" },
  { id: "500ml", nome: "Água Murizane 0,5 L", embalagem: "Caixa de 24 unidades", etiqueta: "Caixa de 24", categoria: "Garrafas de 0,5 L", imagem: produto500ml, caixa: caixa500ml, preco: "Caixa 420 MT", venda: "caixa" },
  { id: "1500ml", nome: "Água Murizane 1,5 L", embalagem: "Caixa de 12 unidades", etiqueta: "Caixa de 12", categoria: "Garrafas de 1,5 L", imagem: produto1500ml, caixa: caixa1500ml, preco: "Caixa 420 MT", venda: "caixa" },
  { id: "5l", nome: "Água Murizane 5 L", embalagem: "Caixa de 4 unidades", etiqueta: "Caixa de 4", categoria: "Embalagens de 5 L", imagem: produto5l, preco: "60 MT", venda: "garrafa" },
  { id: "12l", nome: "Água Murizane 12 L", embalagem: "Garrafão de 12 litros", etiqueta: "Garrafão", categoria: "Garrafões de 12 L", imagem: produto12l, preco: "120 MT", venda: "garrafão" },
  { id: "18l", nome: "Água Murizane 18,9 L", embalagem: "Garrafão retornável", etiqueta: "Retornável", categoria: "Garrafões de 18,9 L", imagem: produto20l, preco: "200 MT", venda: "garrafão" },
  { id: "dispensador", nome: "Dispensador de água", embalagem: "Máquina para garrafão", etiqueta: "Dispensador", categoria: "Dispensadores", imagem: dispensador, retrato: true, preco: "", venda: "máquina" },
];

export const passos = [
  ["Captação", "A água vem de um aquífero a 68 metros de profundidade, protegido de óleos e outras impurezas"],
  ["Armazenamento", "Fica em reservatórios com capacidade suficiente para a produção"],
  ["Filtração", "Retiramos as impurezas sem alterar as características químicas e físico-químicas da água"],
  ["Envasamento", "A sala de enchimento e a lavagem e desinfecção dos vasilhames mantêm-se em perfeita higiene"],
  ["Rotulagem", "A marca é colocada em todas as embalagens, fora da sala de envasamento"],
  ["Distribuição", "Levamos a água à cidade e província de Maputo e à cidade de Xai-Xai"],
];

export const perguntas = [
  {
    grupo: "Sobre a água Murizane",
    itens: [
      ["Onde fazem a captação da água?", "Num aquífero a 68 metros de profundidade, protegido de óleos e outras impurezas. Depois de captada, a água fica em reservatórios com capacidade suficiente para a produção, é filtrada e é engarrafada numa sala mantida em perfeita higiene, antes de seguir para a rotulagem e a distribuição"],
      ["Como garantem que é mineral?", "No processo de produção a água não perde nenhuma característica química nem físico-química. A filtração serve apenas para retirar as impurezas, sem alterar a composição, e as análises de laboratório certificam a qualidade. A água é também protegida da luz e de substâncias nocivas"],
      ["Onde fazem o fornecimento?", "Na cidade e província de Maputo e na cidade de Xai-Xai. Para Maputo e Matola o transporte é grátis, em casa ou no escritório. Mercearias, supermercados, lojas e distribuidores também podem pedir abastecimento na página «Seja um revendedor», com a zona e as quantidades"],
    ],
  },
  {
    grupo: "Qualidade da água",
    itens: [
      ["É mineral ou purificada?", "É mineral: não passa por nenhum processo de tratamento. Vem de um aquífero a 68 metros de profundidade e é apenas filtrada para retirar impurezas, sem que as características químicas e físico-químicas se alterem. Por isso chega à sua mesa como água mineral pura, suave e agradável"],
      ["Tem gás?", "Não, a Água Murizane não tem gás. É uma água mineral suave e agradável, captada a 68 metros de profundidade, que mantém as características químicas e físico-químicas da origem até chegar à embalagem. Encontra-a em seis tamanhos, desde a garrafa de 350 ml ao garrafão de 18,9 L"],
      ["Fazem ensaios de laboratório?", "Sim. Fazemos análises de laboratório para certificar a qualidade que chega ao cliente. A isso juntam-se os cuidados de todos os dias: higiene nos locais de processamento, lavagem e desinfecção dos vasilhames e protecção da água contra a luz e as substâncias nocivas"],
    ],
  },
  {
    grupo: "Encomendas e entrega",
    itens: [
      ["Como faço uma encomenda?", "Escolha os produtos e junte-os ao carrinho, onde vê o subtotal de cada um e o total. Preencha o nome, o telefone, a zona e o endereço de entrega (o NUIT é opcional), escolha a modalidade de pagamento (Cartão, M-Pesa ou E-Mola) e carregue em «Pagar». Com cartão segue para uma página de pagamento segura; com M-Pesa ou E-Mola indica o número e confirma com o PIN no telemóvel. Depois do pagamento pode descarregar a factura. Se precisar primeiro de uma cotação, carregue em «Gerar cotação»; se preferir falar connosco, ligue para +258 86 951 2689 ou para +258 86 866 2740"],
      ["O transporte é pago?", "O transporte é grátis para Maputo e Matola, tanto para casa como para o escritório. Também fornecemos na província de Maputo e na cidade de Xai-Xai; para essas zonas, confirme connosco as condições de entrega, por telefone ou WhatsApp, antes de enviar a encomenda"],
      ["Que tamanhos há?", "Há seis tamanhos: garrafas de 350 ml e de 0,5 L, em caixas de 24 unidades; garrafas de 1,5 L, em caixas de 12; a embalagem de 5 L; e os garrafões de 12 L e de 18,9 L, este último retornável. O preço de cada um está na página «Produtos» e o total aparece no carrinho"],
      ["O garrafão de 18,9 L é retornável?", "Sim, o garrafão de 18,9 L é retornável e custa 200 MT. É o tamanho indicado para o dispensador, em casa ou no escritório. Para saber como devolver o garrafão vazio, fale connosco por WhatsApp ou ligue para +258 86 951 2689 quando fizer a encomenda"],
    ],
  },
];
