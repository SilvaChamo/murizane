import { bd } from "@/lib/murizane-db";
import type { Estado, Fatura } from "./dados";

type LinhaFatura = {
  numero: string;
  cliente: string;
  contacto: string | null;
  estado: Estado;
  vence_em: string | null;
  itens: { nome: string; valor: number }[];
};

function textoVencimento(vence: string | null) {
  if (!vence) return "Por emitir";
  const dias = Math.round((new Date(vence).getTime() - Date.now()) / 86_400_000);
  return dias < 0 ? `Há ${-dias} dias` : `Em ${dias} dias`;
}

// Faturas lidas da divisão murizane. Os rascunhos ficam à parte, como no separador «Rascunhos».
export async function carregarFaturas() {
  const r = await bd.query<LinhaFatura>(
    `SELECT f.numero, f.cliente, f.contacto, f.estado, to_char(f.vence_em, 'YYYY-MM-DD') AS vence_em,
            COALESCE(json_agg(json_build_object('nome', i.nome, 'valor', i.valor) ORDER BY i.nome)
                     FILTER (WHERE i.id IS NOT NULL), '[]') AS itens
       FROM faturas f LEFT JOIN itens_fatura i ON i.fatura_id = f.id
      GROUP BY f.id ORDER BY f.numero`,
  );
  const todas: Fatura[] = r.rows.map((f) => {
    const itens = f.itens.map((i) => ({ nome: i.nome, valor: Number(i.valor) }));
    return {
      numero: f.numero,
      cliente: f.cliente,
      contacto: f.contacto ?? "",
      estado: f.estado,
      vence: textoVencimento(f.vence_em),
      valor: itens.reduce((s, i) => s + i.valor, 0),
      itens,
    };
  });
  return {
    faturas: todas.filter((f) => f.estado !== "Rascunho"),
    rascunhos: todas.filter((f) => f.estado === "Rascunho"),
  };
}
