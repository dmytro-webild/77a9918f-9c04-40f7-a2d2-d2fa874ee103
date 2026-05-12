import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'Hostal Del Sol Olot | Cocina Tradicional Catalana',
  description: 'Restaurante tradicional en Olot, Girona. Especialistas en pa amb tomàquet, fondues y embutidos locales. Más de 40 años de tradición.',
  openGraph: {
    "title": "Hostal Del Sol Olot | Cocina Tradicional Catalana",
    "description": "Descubre la experiencia culinaria auténtica en Hostal Del Sol.",
    "siteName": "Hostal Del Sol",
    "type": "website"
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
