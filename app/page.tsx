'use client';
import Image from 'next/image';
import WhatsAppButton from '@/components/WhatsAppButton';
import BrandCard from '@/components/BrandCard';
import { useState } from 'react';
import BtuCalculator from '@/components/BtuCalculator';
import InteractiveQuote from "@/components/InteractiveQuote";
import ContactSection from '@/components/ContactSection';
import PdfGenerator from "@/components/PdfGenerator";
import AboutUs from "@/components/AboutUs";
import Footer from '@/components/Footer';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Catálogo configurado con ComfortStar, ADINA y Midea
  const products = [
    {
      brand: 'ComfortStar',
      logo: '/comforStar.png',
      scale: 'scale-125',
      tagline: 'Rendimiento & Alta Eficiencia',
      specs: [
        'Tecnología Inverter de ahorro',
        'Compresor de alta durabilidad',
        'Operación ultra silenciosa',
        'Gas ecológico R410A / R32',
      ],
      popular: true,
      badge: 'Más Vendido',
    },
    {
      brand: 'Midea',
      logo: '/midea.png',
      scale: 'scale-100',
      tagline: 'Líder Mundial en Climatización',
      specs: [
        'Ahorro energético inteligente',
        'Filtro de alta densidad anti-polvo',
        'Enfriamiento rápido Turbo mode',
        'Excelente respaldo de repuestos',
      ],
      popular: false,
      badge: 'Calidad Premium',
    },
    {
      brand: 'ADINA',
      logo: '/adina.png',
      scale: 'scale-100',
      tagline: 'Excelente Relación Calidad-Precio',
      specs: [
        'Excelente rendimiento de enfriamiento',
        'Diseño moderno y compacto',
        'Control remoto inteligente',
        'Ideal para presupuestos optimizados',
      ],
      popular: false,
      badge: 'Económico',
    },
  ];

  const faqs = [
    {
      q: '¿Qué marca me recomiendan comprar?',
      a: 'Las tres marcas que manejamos son excelentes: Midea y ComfortStar destacan por su alta eficiencia energética e innovación tecnológica, mientras que ADINA ofrece un rendimiento potente a un precio muy accesible.',
    },
    {
      q: '¿Cuánto tiempo tarda una instalación estándar?',
      a: 'La instalación promedio toma entre 2 y 3 horas por equipo. Dejamos el espacio limpio y realizamos pruebas de vacío y presión antes de entregar.',
    },
    {
      q: '¿Qué incluye la instalación básica?',
      a: 'Incluye montaje de consola interna y condensadora externa, hasta 3 metros de kit de tubería de cobre estándar, perforación básica de pared e interconexión eléctrica.',
    },
    {
      q: '¿Ofrecen garantía en los equipos e instalación?',
      a: 'Sí, ofrecemos garantía directa por nuestra mano de obra de instalación y respaldamos la garantía oficial de fábrica de ComfortStar, ADINA y Midea.',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md fixed w-full top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl text-blue-400 tracking-wider">
            SERVICLIMA/ <span className="text-white">ECOCLIMA</span>
          </div>
              {/* Botón flotante/rápido de descarga de cotización PDF de ejemplo */}
      <div className="max-w-6xl mx-auto px-4 w-full flex justify-end my-4">
        <PdfGenerator />
      </div>
          <div className="flex items-center gap-4">
            <a
              href="#marcas"
              className="text-sm font-medium text-slate-300 hover:text-white hidden md:inline-block transition-colors"
            >
              Compañias Asociadas
            </a> 
            <a
              href="#calculadora"
              className="text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Cotización de BTU
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="pt-32 pb-12 px-4 max-w-6xl mx-auto text-center space-y-6">
        <span className="px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold uppercase tracking-wide">
          Distribución & Instalación Profesional Garantizada
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
          Venta e Instalación de <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            Aires Acondicionados
          </span>
          <section><AboutUs /></section>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
          Calcula la capacidad exacta que necesitas para tu espacio, elige entre nuestras marcas aliadas y cotiza tu instalación al instante.
        </p>
      </section>

        <div>
      <InteractiveQuote /></div>
  

      {/* Calculadora BTU */}
      <section id="calculadora" className="max-w-4xl mx-auto px-4 py-8">
        <BtuCalculator />
      </section>

      {/* 1. Catálogo por Marcas (AQUÍ ESTÁ EL CAMBIO CON BRANDCARD) */}
      <section id="marcas" className="max-w-6xl mx-auto px-4 py-16 border-t border-slate-800/80">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-extrabold text-white">Marcas que Manejamos</h2>
          <div className="text-slate-400">Equipos de alta durabilidad y rendimiento garantizado.</div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((item, idx) => (
            <BrandCard
              key={idx}
              brand={item.brand}
              logo={item.logo}
              tagline={item.tagline}
              specs={item.specs}
              popular={item.popular}
              badge={item.badge}
              phoneNumber="50300000000" // Cambia por tu número real
            />
          ))}
        </div>
        
      </section>

      {/* 2. ¿Qué incluye la instalación? */}
      <section className="bg-slate-900/40 border-y border-slate-800/80 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-2 mb-12">
            <h2 className="text-3xl font-extrabold text-white">¿Qué incluye la Instalación Básica?</h2>
            <p className="text-slate-400">Transparencia total en el proceso técnico de montaje.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>✓</span> Incluido en la visita técnica
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">•</span>
                  <span>Montaje de consola interna y condensadora externa.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">•</span>
                  <span>Hasta 3 metros de kit de tubería de cobre e interconexión.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">•</span>
                  <span>Perforación estándar de pared para salida de mangueras.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">•</span>
                  <span>Vacío del sistema de refrigerante para máxima durabilidad del equipo.</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>⚡</span> Consideraciones Adicionales
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  <span>Metros adicionales de tubería de cobre si la ubicación supera los 3 metros.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  <span>Instalación de pastilla / breaker térmico en la caja principal si se requiere.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  <span>Soportes de pared o techo especiales en caso de instalaciones en altura.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Galería de Trabajos Reales */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-extrabold text-white">Instalaciones Realizadas</h2>
          <p className="text-slate-400">Trabajos limpios, estéticos y con acople profesional.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="aspect-square bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center text-center p-4 text-slate-500 text-xs"
            >
              <div className="text-2xl mb-2">❄️</div>
              <span>[Foto Instalación #{item}]</span>
              <span className="text-[10px] text-slate-600 mt-1">Sustituir por imagen real</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Preguntas Frecuentes (FAQ) */}
      <section className="max-w-3xl mx-auto px-4 py-16 border-t border-slate-800/80">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-extrabold text-white">Preguntas Frecuentes</h2>
          <p className="text-slate-400">Resolvemos tus dudas antes de solicitar el servicio.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left p-5 text-white font-medium flex justify-between items-center hover:bg-slate-800/50 transition-colors"
              >
                <span>{faq.q}</span>
                <span className="text-blue-400 text-xl font-bold">{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-slate-400 text-sm border-t border-slate-800/40 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
            {/* 5. Sección de Contacto y Cobertura */}
<ContactSection />
      {/* Footer */}

      {/* 6. Footer Profesional */}
   <Footer />

   <WhatsAppButton />
 </main>
  );
}