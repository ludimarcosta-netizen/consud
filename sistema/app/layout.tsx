import type { Metadata } from "next";
import "./globals.css";
import "./civic.css";

export const metadata: Metadata = {
  title: {
    default: "CONSUD GOIÁS | Consórcio Intermunicipal de Saúde do Sudoeste de Goiás",
    template: "%s | CONSUD GOIÁS",
  },
  description:
    "Portal institucional e da transparência do Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS). Acesso à informação, licitações, contratos de rateio, e-SIC e Ouvidoria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
