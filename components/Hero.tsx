'use client';

export default function Hero() {
  return (
    <section id="nosotros" className="max-w-6xl mx-auto px-4 pt-28 pb-12">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Columna Izquierda: Historia y Valores */}
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-3 py-1 rounded-md border border-sky-500/20">
            Cool and Comfort
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
            Especialistas en Climatización e Instalaciones de Alta Calidad
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            En Cool and Comfort SV, nos dedicamos a brindar soluciones integrales de aire acondicionado para hogares, comercios y oficinas en El Salvador. No solo vendemos equipos; garantizamos el máximo rendimiento y ahorro energético en cada proyecto.
          </p>
          <p className="text-slate-300 text-base leading-relaxed">
            Sabemos que cada espacio es único. Por eso, nuestro enfoque es ofrecerte una <strong className="text-white font-semibold">asesoría 100% personalizada</strong>, evaluando la dimensión de tu espacio, la carga térmica y tu presupuesto antes de recomendarte la mejor opción.
          </p>

          {/* Viñetas de Confianza */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-sky-400">✓</span> Técnicos Certificados
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-400">✓</span> Prueba de Vacío Garantizada
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-400">✓</span> Equipos Inverter de Alta Eficiencia
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-400">✓</span> Respaldos y Garantía por Escrito
            </div>
          </div>
        </div>

        {/* Columna Derecha: Tarjeta de Asesoría VIP */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          
          <h3 className="text-xl font-bold text-white">¿Necesitas ayuda para elegir tu equipo?</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Cada instalación requiere un análisis técnico. Contáctanos directamente por WhatsApp para recibir un diagnóstico rápido y un presupuesto a la medida de tus necesidades.
          </p>

          <a
            href="https://wa.me/50379106927?text=Hola%20Cool%20and%20Comfort,%20me%20gustar%C3%ADa%20recibir%20asesor%C3%ADa%20personalizada%20para%20un%20aire%20acondicionado."
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base rounded-xl shadow-lg shadow-emerald-600/20 transition-all"
          >
            💬 Solicitar Asesoría Directa por WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
