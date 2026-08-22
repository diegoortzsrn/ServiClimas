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
  title: "ServiClima / EcoClima | Venta e Instalación de Aires Acondicionados en El Salvador",
  description: "Venta, mantenimiento e instalación profesional de aires acondicionados Inverter ComfortStar, Midea y ADINA en El Salvador. Cotiza tu equipo hoy.",
  keywords: ["Aires acondicionados El Salvador", "ServiClima", "EcoClima", "Instalación de aires", "ComfortStar", "Midea", "ADINA", "BTU calculator"],
  openGraph: {
    title: "ServiClima / EcoClima SV - Venta e Instalación de Aires Acondicionados",
    description: "Calcula los BTU que necesitas y cotiza tu instalación de aire acondicionado por WhatsApp en minutos.",
    url: "https://serviclimas.sv", // Cambia por tu dominio real cuando lo tengas
    siteName: "ServiClima SV",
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
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
