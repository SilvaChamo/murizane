import { redirect } from "next/navigation";

// A saída faz-se pelo botão da barra lateral (acção sair).
export default function PaginaSair() {
  redirect("/painel");
}
