'use client';

import React, { useState } from 'react';

// Cambia este número por tu número de WhatsApp
const WHATSAPP_PHONE = '79106927'; 

export default function BtuCalculator() {
  const [area, setArea] = useState<number>(15);
  const [sunExposure, setSunExposure] = useState<boolean>(false);
  const [people, setPeople] = useState<number>(2);

  const calculateBTU = (): number => {
    let base = area * 600;
    if (sunExposure) base *= 1.15;
    if (people > 2) base += (people - 2) * 500;

    if (base <= 9000) return 9000;
    if (base <= 12000) return 12000;
    if (base <= 18000) return 18000;
    if (base <= 24000) return 24000;
    return 36000;
  };

  const btuResult = calculateBTU();

  const handleWhatsAppQuote = () => {
    const text = `¡Hola! Usé la calculadora en la página web. Tengo una habitación de ${area}m² (${sunExposure ? 'le da el sol directo' : 'sombra/normal'}) y me recomendó un equipo de ${btuResult.toLocaleString()} BTU. Quisiera cotizar el equipo con servicio de instalación.`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="calculadora" className="py-12 bg-slate-900 text-white rounded-3xl p-6 md:p-10 shadow-2xl border border-slate-800">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Herramienta Interactiva</span>
          <h2 className="text-3xl font-extrabold md:text-4xl">¿De cuántos BTU necesitas tu Aire Acondicionado?</h2>
          <div className="text-slate-300 text-xl">Calcula la capacidad exacta recomendada para tu espacio e instalación.</div>
        </div>
        <div className="space-y-6 bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="font-medium text-slate-200">Área de la habitación:</label>
              <span className="text-blue-400 font-bold text-lg">{area} m²</span>
            </div>
            <input
              type="range"
              min="6"
              max="60"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-t border-slate-700/50">
            <div>
              <span className="font-medium text-slate-200 block">¿Recibe sol directo?</span>
              <span className="text-xs text-slate-400">Ventanas al poniente/oriente o techo de lámina</span>
            </div>
            <button
              type="button"
              onClick={() => setSunExposure(!sunExposure)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                sunExposure
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {sunExposure ? '☀️ Sí (Mayor Carga)' : '☁️ No / Normal'}
            </button>
          </div>

          <div className="flex items-center justify-between py-2 border-t border-slate-700/50">
            <div>
              <span className="font-medium text-slate-200 block">Personas frecuentes:</span>
              <span className="text-xs text-slate-400">Ocupantes habituales del cuarto</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-700/60 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setPeople(Math.max(1, people - 1))}
                className="w-8 h-8 rounded-lg bg-slate-600 hover:bg-slate-500 font-bold text-lg flex items-center justify-center"
              >
                -
              </button>
              <span className="font-bold text-slate-100 min-w-[20px] text-center">{people}</span>
              <button
                type="button"
                onClick={() => setPeople(people + 1)}
                className="w-8 h-8 rounded-lg bg-slate-600 hover:bg-slate-500 font-bold text-lg flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-center space-y-4 shadow-xl">
          <p className="text-blue-100 text-sm uppercase font-semibold">Capacidad Recomendada</p>
          <div className="text-4xl md:text-5xl font-black tracking-tight">
            {btuResult.toLocaleString()} <span className="text-xl font-normal">BTU</span>
          </div>
          <p className="text-xs text-blue-100/80">
            Ideal para garantizar un enfriamiento rápido y un consumo eléctrico óptimo.
          </p>

          <button
            onClick={handleWhatsAppQuote}
            className="w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            💬 Cotizar Equipo + Instalación por WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}