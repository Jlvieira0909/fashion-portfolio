import type { Metadata, Viewport } from "next";
import { Courier_Prime, EB_Garamond, Pinyon_Script } from "next/font/google";
import "./globals.css";

const texto = EB_Garamond({ subsets: ["latin"], variable: "--texto" });
const cursiva = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--cursiva",
});
const maquina = Courier_Prime({
  subsets: ["latin"],
  weight: "400",
  variable: "--maquina",
});

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#191717",
};

export const metadata: Metadata = {
  title: "Isadora Meyer | Fashion Designer",
  description: "Portfólio de Isadora Meyer, designer de moda.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${texto.variable} ${cursiva.variable} ${maquina.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
