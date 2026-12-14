// Dados de exemplo (inventados) para desenhar o painel. Ainda não vêm da base de dados.

export type Estado = "Rascunho" | "Por pagar" | "Vista" | "Paga";

export type Fatura = {
  numero: string;
  cliente: string;
  contacto: string;
  estado: Estado;
  vence: string;
  valor: number;
  itens: { nome: string; valor: number }[];
};

export const faturas: Fatura[] = [
  {
    numero: "FAT-1001",
    cliente: "Hotel Brisa do Mar",
    contacto: "Gerente de compras",
    estado: "Por pagar",
    vence: "Em 2 dias",
    valor: 68750,
    itens: [
      { nome: "Água 1,5 L (caixa de 12)", valor: 42000 },
      { nome: "Água 0,5 L (caixa de 24)", valor: 18750 },
      { nome: "Entrega", valor: 8000 },
    ],
  },
  {
    numero: "FAT-1002",
    cliente: "Escola Primária Nova Esperança",
    contacto: "Direcção administrativa",
    estado: "Vista",
    vence: "Em 4 dias",
    valor: 21480,
    itens: [
      { nome: "Água 0,5 L (caixa de 24)", valor: 21480 },
    ],
  },
  {
    numero: "FAT-1003",
    cliente: "Restaurante Tamarindo",
    contacto: "Proprietária",
    estado: "Por pagar",
    vence: "Em 5 dias",
    valor: 47980,
    itens: [
      { nome: "Água 1,5 L (caixa de 12)", valor: 31990 },
      { nome: "Água 5 L (garrafão)", valor: 15990 },
    ],
  },
  {
    numero: "FAT-1004",
    cliente: "Clínica Saúde Viva",
    contacto: "Responsável financeiro",
    estado: "Vista",
    vence: "Em 16 dias",
    valor: 55230,
    itens: [
      { nome: "Água 5 L (garrafão)", valor: 55230 },
    ],
  },
  {
    numero: "FAT-1005",
    cliente: "Associação Comunitária Bairro Norte",
    contacto: "Coordenador",
    estado: "Por pagar",
    vence: "Em 19 dias",
    valor: 6880,
    itens: [
      { nome: "Água 0,5 L (caixa de 24)", valor: 6880 },
    ],
  },
];

export const rascunhos: Fatura[] = [
  {
    numero: "FAT-1006",
    cliente: "Loja Mar Azul",
    contacto: "Gestor",
    estado: "Rascunho",
    vence: "Por emitir",
    valor: 12400,
    itens: [{ nome: "Água 1,5 L (caixa de 12)", valor: 12400 }],
  },
];

export const resumo = {
  vencidas: 24850,
  proximoMes: 142560,
  diasMedios: 16,
  recebidoMes: 186540,
  meios: [
    { nome: "M-Pesa", valor: 98200, percentagem: 53 },
    { nome: "Transferência", valor: 61340, percentagem: 33 },
    { nome: "Dinheiro", valor: 27000, percentagem: 14 },
  ],
};

export type Perfil = "Administrador" | "Financeiro" | "Vendas";

export type Utilizador = {
  id: string;
  nome: string;
  email: string;
  perfil: Perfil;
  ativo: boolean;
  criado: string;
};

export const utilizadores: Utilizador[] = [
  { id: "u1", nome: "Silva Chamo", email: "silva.chamo@gmail.com", perfil: "Administrador", ativo: true, criado: "01/12/2026" },
  { id: "u2", nome: "Ana Macuácua", email: "ana@murizane.exemplo", perfil: "Financeiro", ativo: true, criado: "03/12/2026" },
  { id: "u3", nome: "Joaquim Nhantumbo", email: "joaquim@murizane.exemplo", perfil: "Vendas", ativo: false, criado: "07/12/2026" },
];

export const meses =["Jul", "Ago", "Set", "Out", "Nov", "Dez"];
export const barrasProximoMes = [32, 48, 70, 54, 80, 96];
export const linhaDias = [22, 19, 20, 18, 17, 16];

export function formatarMT(valor: number) {
  return `${valor.toLocaleString("pt-PT", { useGrouping: "always" })} MT`;
}
