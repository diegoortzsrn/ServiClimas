'use client';

import { useState } from 'react';

export default function InteractiveQuote() {
  const [step, setStep] = useState(1);
  const [spaceType, setSpaceType] = useState('Habitación');
  const [areaSize, setAreaSize] = useState('12 - 18 m² (12,000 BTU)');
  const [name, setName] = useState('');

  const handleSendWhatsApp = () => {
    const text = `Hola ServiClimas, solicito cotización:\n- Espacio: ${spaceType}\n- Dimensión: ${areaSize}\n- Nombre: ${name}`;
    window.open(`https://wa.me/50300000000?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="max-w-xl mx-auto my-12 p-6 bg-slate-900 border border-slate-800 rounded-2xl">
      <div className="flex justify-between text-xs text-blue-400 font-bold mb-4">
        <span>Paso {step} de 3</span>
        <span>{step === 1 ? 'Espacio' : step === 2 ? 'Capacidad' : 'Contacto'}</span>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">¿Qué espacio deseas enfriar?</h3>
          <div className="grid grid-cols-2 gap-2">
            {['Habitación', 'Sala / Comedor', 'Oficina', 'Local Comercial'].map((type) => (
              <button
                key={type}
                onClick={() => setSpaceType(type)}
                className={`p-3 text-xs rounded-xl border ${
                  spaceType === type ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-950 text-slate-400 border-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <button onClick={() => setStep(2)} className="w-full py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl mt-2">
            Siguiente →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">¿Qué tamaño aproximado tiene?</h3>
          <select
            value={areaSize}
            onChange={(e) => setAreaSize(e.target.value)}
            className="w-full p-3 bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl"
          >
            <option>Hasta 12 m² (9,000 BTU)</option>
            <option>12 - 18 m² (12,000 BTU)</option>
            <option>18 - 30 m² (18,000 BTU)</option>
            <option>30 - 45 m² (24,000 BTU)</option>
          </select>
          <div className="flex gap-2">
            <button onClick={() => setStep(1)} className="w-1/2 py-2.5 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl">
              Atrás
            </button>
            <button onClick={() => setStep(3)} className="w-1/2 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl">
              Siguiente →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">¿A qué nombre enviamos la propuesta?</h3>
          <input
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl"
          />
          <div className="flex gap-2">
            <button onClick={() => setStep(2)} className="w-1/2 py-2.5 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl">
              Atrás
            </button>
            <button onClick={handleSendWhatsApp} className="w-1/2 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl">
              Cotizar por WhatsApp
            </button>
          </div>
        </div>
      )}
    </section>
  );
}