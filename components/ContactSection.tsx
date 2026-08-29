'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '50379106927'; // Sustituye con tu número real de WhatsApp

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+503 7000-0000'); // Pon tu número formateado aquí
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contacto" className="max-w-6xl mx-auto px-4 py-16 border-t border-slate-800/80">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl font-extrabold text-white">Atención y Cobertura</h2>
        <p className="text-slate-400">Estamos listos para atender tus proyectos de climatización.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Tarjeta 1: Cobertura geográfica */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-xl font-bold">
            📍
          </div>
          <h3 className="text-xl font-bold text-white">Zona de Cobertura</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Prestamos servicio de venta, instalación y mantenimiento técnico garantizado en todo El Salvador.
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            <span className="text-xs bg-[#0B1120] text-slate-300 px-3 py-1 rounded-full border border-slate-800">
              Zona Occidental
            </span>
            <span className="text-xs bg-[#0B1120] text-slate-300 px-3 py-1 rounded-full border border-slate-800">
              San Salvador
            </span>
            <span className="text-xs bg-[#0B1120] text-slate-300 px-3 py-1 rounded-full border border-slate-800">
              Ahuachapán
            </span>
          </div>
        </div>

        {/* Tarjeta 2: Horarios de atención */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-xl font-bold">
            ⏰
          </div>
          <h3 className="text-xl font-bold text-white">Horario de Atención</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li className="flex justify-between border-b border-slate-800/60 pb-1.5">
              <span>Lunes a Viernes:</span>
              <span className="font-semibold text-white">7:30 AM - 5:30 PM</span>
            </li>
            <li className="flex justify-between border-b border-slate-800/60 pb-1.5">
              <span>Sábados:</span>
              <span className="font-semibold text-white">8:00 AM - 4:00 PM</span>
            </li>
            <li className="flex justify-between text-slate-500">
              <span>Domingos:</span>
              <span>Cerrado (Solo emergencias)</span>
            </li>
          </ul>
        </div>

        {/* Tarjeta 3: Contacto Directo */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xl font-bold">
              💬
            </div>
            <h3 className="text-xl font-bold text-white mt-4">Cotización Inmediata</h3>
            <p className="text-slate-400 text-sm mt-1">
              Escríbenos por WhatsApp para asesoría técnica en tiempo real.
            </p>
          </div>

          <div className="space-y-2 pt-4">
            <a
              href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
                'Hola Cool and Comfort, necesito información sobre venta e instalación de aires acondicionados.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full block text-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl transition-all text-sm shadow-md shadow-emerald-600/20"
            >
              Iniciar Chat de WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="w-full text-center bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 rounded-xl transition-all border border-slate-700"
            >
              {copied ? '✓ ¡Número copiado!' : 'Copiar número de teléfono'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}