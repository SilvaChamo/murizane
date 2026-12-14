import type { Metadata } from "next";
import { Baloo_2, Figtree } from "next/font/google";
import { BarraContactos } from "@/components/cabecalho";
import { MenuHome4 } from "@/components/home-4/menu";
import { RodapeHome4 } from "@/components/home-4/rodape";
import { empresa } from "@/lib/dados";
import "./globals.css";

const texto = Figtree({ variable: "--font-texto", subsets: ["latin"] });
const marca = Baloo_2({ variable: "--font-marca", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Água Murizane — Água mineral pura", template: "%s — Água Murizane" },
  description: empresa.lema,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt" className={`${texto.variable} ${marca.variable} h-full antialiased`}>
      <body className="flex min-h-full min-w-[320px] flex-col">
        <BarraContactos />
        <MenuHome4 />
        <main className="flex-1">{children}</main>
        <RodapeHome4 />
      </body>
    </html>
  );
}
