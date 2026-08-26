'use client';

export default function WhatsAppButton() {
  // Reemplaza por tu número 
  const phoneNumber = '79106927'; 
  const message = encodeURIComponent('Hola Cool and Comfort, me gustaría solicitar información y cotización de un aire acondicionado.');

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group border border-emerald-400/40"
      aria-label="Contactar por WhatsApp"
    >
      {/* Etiqueta flotante al pasar el cursor */}
      <span className="absolute -top-10 right-0 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity border border-slate-700 whitespace-nowrap shadow-xl pointer-events-none">
        ¿Dudas? ¡Escríbenos ya! ❄️
      </span>

      {/* Icono de WhatsApp */}
      <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.205 1.624zm12.016-22.083c-5.592 0-10.142 4.55-10.145 10.142-.001 1.916.533 3.784 1.547 5.405l-.95 3.468 3.56-.931c1.56.885 3.332 1.353 5.132 1.354 5.592 0 10.143-4.55 10.146-10.143.001-2.707-1.05-5.251-2.966-7.168-1.916-2.967z"/>
      </svg>
    </a>
  );
}