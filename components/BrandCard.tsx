'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductProps {
  brand: string;
  logo: string;
  tagline: string;
  specs: string[];
  popular?: boolean;
  badge: string;
  phoneNumber: string;
}

export default function BrandCard({
  brand,
  logo,
  tagline,
  specs,
  popular,
  badge,
  phoneNumber,
}: ProductProps) {
  // Lista de capacidades con equivalencia en Toneladas
  const capacities = [
    { label: '12k', btu: '12,000 BTU', tons: '1.0 TR' },
    { label: '18k', btu: '18,000 BTU', tons: '1.5 TR' },
    { label: '24k', btu: '24,000 BTU', tons: '2.0 TR' },
    { label: '36k', btu: '36,000 BTU', tons: '3.0 TR' },
  ];

  const [selectedCap, setSelectedCap] = useState(capacities[0]);

  const waMessage = encodeURIComponent(
    `Hola Cool and Comfort, me interesa cotizar un aire acondicionado marca ${brand} de ${selectedCap.btu} (${selectedCap.tons}) con opción de instalación.`
  );

  return (
    <div
      className={`relative bg-slate-900/80 border rounded-2xl p-6 flex flex-col justify-between ${
        popular ? 'border-sky-500 shadow-lg shadow-sky-500/10' : 'border-slate-800'
      }`}
    >
      <span
        className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider z-10 ${
          popular ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'
        }`}
      >
        {badge}
      </span>

      <div className="space-y-4 mt-2">
        {/* Logo de Marca */}
        <div className="bg-white/95 rounded-xl p-3 h-24 flex items-center justify-center border border-slate-700">
          <Image
            src={logo}
            alt={`Logo ${brand}`}
            width={220}
            height={80}
            className="max-h-20 w-auto object-contain"
          />
        </div>

        <div>
          <h3 className="text-2xl font-black text-white">{brand}</h3>
          <p className="text-xs text-sky-400 font-medium">{tagline}</p>
        </div>

        {/* Selector Dinámico de Capacidad y Tonelaje */}
        <div className="bg-[#0B1120] p-3 rounded-xl border border-slate-800/80 space-y-2">
          <div className="flex justify-between items-center px-1">
            <span className="text-[11px] text-slate-400 font-medium">Capacidad:</span>
            <span className="text-xs font-bold text-sky-400">{selectedCap.tons}</span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {capacities.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setSelectedCap(item)}
                className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedCap.label === item.label
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Especificaciones */}
        <ul className="space-y-2 pt-2 text-sm text-slate-300">
          {specs.map((spec, sIdx) => (
            <li key={sIdx} className="flex items-center gap-2">
              <span className="text-sky-400">✓</span> {spec}
            </li>
          ))}
        </ul>
      </div>

      {/* Botón con Link Dinámico a WhatsApp */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${waMessage}`}
        target="_blank"
        rel="noreferrer"
        className="mt-8 w-full block text-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-emerald-600/20"
      >
        Cotizar {brand} ({selectedCap.label} / {selectedCap.tons})
      </a>
    </div>
  );
}