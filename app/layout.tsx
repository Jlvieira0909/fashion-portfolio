import type { Metadata, Viewport } from "next";
import { Courier_Prime, EB_Garamond, Pinyon_Script } from "next/font/google";
import "./globals.css";

const bodyFont = EB_Garamond({ subsets: ["latin"], variable: "--font-body" });
const scriptFont = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});
const typewriterFont = Courier_Prime({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-typewriter",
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
      className={`${bodyFont.variable} ${scriptFont.variable} ${typewriterFont.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
