import type { ReactNode } from "react";
import { CascaPainel } from "./casca-painel";

export default function LayoutPainel({ children }: { children: ReactNode }) {
  return <CascaPainel>{children}</CascaPainel>;
}
