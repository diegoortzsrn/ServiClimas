import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cool and Comfort | Venta e Instalación de Aires Acondicionados en El Salvador",
  description: "Venta, mantenimiento e instalación profesional de aires acondicionados Inverter ComfortStar, Midea y ADINA en El Salvador con Cool and Comfort. Cotiza tu equipo hoy.",
  keywords: ["Aires acondicionados El Salvador", "Cool and Comfort", "Instalación de aires", "ComfortStar", "Midea", "ADINA", "BTU calculator"],
  openGraph: {
    title: "Cool and Comfort SV - Venta e Instalación de Aires Acondicionados",
    description: "Calcula los BTU que necesitas y cotiza tu instalación de aire acondicionado por WhatsApp en minutos.",
    url: "https://coolandcomfort.sv",
    siteName: "Cool and Comfort SV",
    locale: "es_SV",
    type: "website",
  }, 
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0B1120] text-slate-100">{children}</body>
    </html>
  );
}
