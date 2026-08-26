export default function InstallationInfo() {
  return (
    <section className="bg-slate-900/40 border-y border-slate-800/80 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-extrabold text-white">¿Qué incluye la Instalación Básica?</h2>
          <p className="text-slate-400">Transparencia total en el proceso técnico de montaje.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 space-y-4">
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

          <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 space-y-4">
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
  );
}
