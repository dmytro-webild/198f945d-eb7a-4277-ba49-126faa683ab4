import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Disk Jardinagem | Soluções em Paisagismo e Gramados',
  description: 'Disk Jardinagem oferece instalação de gramados, preparo de solo e manutenção profissional para residências e condomínios com transparência e qualidade técnica.',
  openGraph: {
    "title": "Disk Jardinagem | Paisagismo Profissional",
    "description": "Instalação de gramados e manutenção com processos transparentes e foco em resultados saudáveis.",
    "type": "website",
    "siteName": "Disk Jardinagem"
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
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
