'use client';

import React, { useState } from 'react';

const WHATSAPP_PHONE = '50379106927';

interface SpaceOption {
  id: string;
  label: string;
  icon: string;
}

const SPACE_OPTIONS: SpaceOption[] = [
  { id: 'Habitación', label: 'Habitación', icon: '🛏️' },
  { id: 'Sala / Comedor', label: 'Sala / Comedor', icon: '🛋️' },
  { id: 'Oficina', label: 'Oficina', icon: '🏢' },
  { id: 'Local Comercial', label: 'Local Comercial', icon: '🏪' },
];

export default function BtuCalculator() {
  const [step, setStep] = useState<number>(1);
  const [spaceType, setSpaceType] = useState<string>('Habitación');
  const [area, setArea] = useState<number>(18);
  const [sunExposure, setSunExposure] = useState<boolean>(false);
  const [people, setPeople] = useState<number>(2);
  const [customerName, setCustomerName] = useState<string>('');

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

  const handleWhatsAppQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedName = customerName.trim() || 'Cliente';
    const text = `¡Hola Cool & Comfort! Mi nombre es *${formattedName}* y utilicé el cotizador interactivo en la web:\n\n` +
      `📍 *Espacio:* ${spaceType}\n` +
      `📐 *Área:* ${area} m²\n` +
      `☀️ *Exposición solar:* ${sunExposure ? 'Sí (Mayor carga térmica)' : 'Normal / Sombra'}\n` +
      `👥 *Ocupantes:* ${people} persona(s)\n` +
      `⚡ *Capacidad sugerida:* ${btuResult.toLocaleString()} BTU\n\n` +
      `Me gustaría recibir asesoría y cotización con servicio de instalación.`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="calculadora" className="py-12 bg-slate-900/90 text-white rounded-3xl p-6 md:p-10 shadow-2xl border border-slate-800 backdrop-blur-xl relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

      <div className="max-w-3xl mx-auto space-y-8 relative z-10">
        {/* Encabezado Principal */}
        <div className="text-center space-y-2">

          <h2 className="text-3xl font-black md:text-4xl text-white tracking-tight pt-2">
            Calculadora de BTU
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
            Descubre la capacidad recomendada para tu espacio.
          </p>
        </div>

        {/* Barra de Progreso Interactiva */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-slate-300">
            <span className="text-sky-400">Paso {step} de 3</span>
            <span>
              {step === 1}
              {step === 2}
              {step === 3}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-500 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* PASO 1: Selección de Espacio y Parámetros */}
        {step === 1 && (
          <div className="space-y-6 bg-slate-950/70 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-inner transition-all duration-300">
            {/* Selección de Tipo de Espacio */}
            <div>
              <label className="font-semibold text-sm text-slate-200 block mb-3">
                1. ¿Qué espacio deseas climatizar?
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {SPACE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSpaceType(opt.id)}
                    className={`p-3.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center gap-2 ${spaceType === opt.id
                        ? 'bg-sky-600 text-white border-sky-400 shadow-lg shadow-sky-600/30 scale-[1.02]'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
                      }`}
                  >
                    <span className="text-2xl">{opt.icon}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slider de Área */}
            <div className="pt-4 border-t border-slate-800/80">
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="area-range" className="font-semibold text-sm text-slate-200">
                  2. Área estimada del espacio:
                </label>
                <span className="text-sky-400 font-extrabold text-lg bg-sky-500/10 px-3 py-1 rounded-lg border border-sky-500/20">
                  {area} m²
                </span>
              </div>
              <input
                id="area-range"
                type="range"
                min="6"
                max="60"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>6 m² (Pequeño)</span>
                <span>30 m² (Mediano)</span>
                <span>60 m² (Grande)</span>
              </div>
            </div>

            {/* Sol Directo */}
            <div className="flex items-center justify-between py-3 border-t border-slate-800/80">
              <div>
                <span className="font-semibold text-sm text-slate-200 block">3. ¿Entra sol directo?</span>
              </div>
              <div className="flex gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setSunExposure(true)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    sunExposure
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sí
                </button>
                <button
                  type="button"
                  onClick={() => setSunExposure(false)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    !sunExposure
                      ? 'bg-sky-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            {/* Personas Frecuentes */}
            <div className="flex items-center justify-between py-3 border-t border-slate-800/80">
              <div>
                <span className="font-semibold text-sm text-slate-200 block">4. Personas habituales:</span>
                <span className="text-xs text-slate-400">Carga térmica por ocupantes</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-900 rounded-xl p-1.5 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setPeople(Math.max(1, people - 1))}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold text-base flex items-center justify-center text-white transition-colors"
                >
                  -
                </button>
                <span className="font-bold text-slate-100 min-w-[24px] text-center text-sm">{people}</span>
                <button
                  type="button"
                  onClick={() => setPeople(people + 1)}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold text-base flex items-center justify-center text-white transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Botón Siguiente */}
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-3.5 bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-sm rounded-xl transition-all shadow-lg shadow-sky-600/20 flex items-center justify-center gap-2 mt-4"
            >
              Calcular Capacidad Recomendada →
            </button>
          </div>
        )}

        {/* PASO 2: Resultado de Cálculo */}
        {step === 2 && (
          <div className="space-y-6 bg-slate-950/70 p-6 md:p-8 rounded-2xl border border-slate-800 text-center transition-all duration-300">
            <div className="inline-block p-4 rounded-full bg-sky-500/10 border border-sky-500/20 mb-2">
              <span className="text-4xl">❄️</span>
            </div>

            <div className="space-y-1">
              <p className="text-sky-400 text-xs font-bold uppercase tracking-wider">Capacidad Ideal Calculada</p>
              <div className="text-4xl md:text-5xl font-black text-white tracking-tight">
                {btuResult.toLocaleString()} <span className="text-2xl font-semibold text-sky-300">BTU</span>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2 text-left max-w-md mx-auto">
              <div className="flex justify-between border-b border-slate-800 pb-1.5">
                <span className="text-slate-400">Espacio:</span>
                <span className="font-semibold text-white">{spaceType} ({area} m²)</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1.5">
                <span className="text-slate-400">Condición solar:</span>
                <span className="font-semibold text-white">{sunExposure ? 'Sol Directo' : 'Normal/Sombra'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Capacidad sugerida:</span>
                <span className="font-bold text-sky-400">{btuResult.toLocaleString()} BTU Inverter</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Esta capacidad garantiza un enfriamiento rápido, funcionamiento silencioso y ahorro energético óptimo.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-colors"
              >
                ← Ajustar
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-2/3 py-3 bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-sky-600/20"
              >
                Continuar a Cotización →
              </button>
            </div>
          </div>
        )}

        {/* PASO 3: Formulario de Contacto y Envío a WhatsApp */}
        {step === 3 && (
          <form onSubmit={handleWhatsAppQuote} className="space-y-6 bg-slate-950/70 p-6 md:p-8 rounded-2xl border border-slate-800 transition-all duration-300">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-extrabold text-white">¿A qué nombre enviamos la propuesta?</h3>
              <p className="text-xs text-slate-400">
                Recibirás la cotización del equipo de {btuResult.toLocaleString()} BTU e instalación directamente en tu WhatsApp.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="customer-name" className="text-xs font-semibold text-slate-300 block">
                Tu Nombre o Nombre de Empresa:
              </label>
              <input
                id="customer-name"
                type="text"
                required
                placeholder="Ej. Carlos Mendoza"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full p-3.5 bg-slate-900 border border-slate-800 text-white text-sm rounded-xl focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none transition-all"
              />
            </div>

            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-1">
              <div className="font-semibold text-sky-400 mb-1">Resumen de tu Solicitud:</div>
              <div>• {spaceType} de {area} m² ({people} personas)</div>
              <div>• Capacidad recomendada: <strong className="text-white">{btuResult.toLocaleString()} BTU</strong></div>
              <div>• Incluye: Asesoría técnica + Equipo e Instalación</div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-colors"
              >
                ← Volver
              </button>
              <button
                type="submit"
                className="w-2/3 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2"
              >
                💬 Solicitar Cotización por WhatsApp
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}