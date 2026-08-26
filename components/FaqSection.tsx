'use client';

import { useState } from 'react';
import { FAQS } from '@/data/siteData';

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="max-w-3xl mx-auto px-4 py-16 border-t border-slate-800/80">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl font-extrabold text-white">Preguntas Frecuentes</h2>
        <p className="text-slate-400">Resolvemos tus dudas antes de solicitar el servicio.</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              className="w-full text-left p-5 text-white font-medium flex justify-between items-center hover:bg-slate-800/50 transition-colors"
            >
              <span>{faq.q}</span>
              <span className="text-sky-400 text-xl font-bold">{openFaq === idx ? '−' : '+'}</span>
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
  );
}
