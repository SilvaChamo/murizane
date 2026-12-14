import { NextResponse, type NextRequest } from "next/server";
import { lerSessao, NOME_COOKIE } from "@/lib/sessao";

// Todo o /painel exige sessão, excepto a entrada, o registo e a recuperação.
export function proxy(request: NextRequest) {
  if (["/painel/entrar", "/painel/registar", "/painel/recuperar"].includes(request.nextUrl.pathname)) return NextResponse.next();
  if (lerSessao(request.cookies.get(NOME_COOKIE)?.value)) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/painel/entrar";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/painel/:path*"],
};
