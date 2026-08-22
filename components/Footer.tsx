'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 pt-12 pb-8 text-slate-400 text-sm">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Columna 1: Marca y Propósito */}
        <div className="space-y-3 md:col-span-1">
          <div className="font-bold text-lg text-blue-400 tracking-wider">
            SERVICLIMA/ <span className="text-white">ECOCLIMA</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Venta, instalación y mantenimiento profesional de sistemas de climatización Inverter en El Salvador.
          </p>
        </div>

        {/* Columna 2: Enlaces Rápidos */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-sm">Navegación</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a href="#marcas" className="hover:text-blue-400 transition-colors">
                Marcas Aliadas
              </a>
            </li>
            <li>
              <a href="#calculadora" className="hover:text-blue-400 transition-colors">
                Calculadora de BTU
              </a>
            </li>
            <li>
              <a href="#contacto" className="hover:text-blue-400 transition-colors">
                Zona de Cobertura
              </a>
            </li>
          </ul>
        </div>

        {/* Columna 3: Marcas Autorizadas */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-sm">Marcas Distribuidas</h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2">
              <span className="text-blue-400">✓</span> ComfortStar
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-400">✓</span> Midea
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-400">✓</span> ADINA
            </li>
          </ul>
        </div>

        {/* Columna 4: Garantía y Respaldo */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-sm">Garantía del Servicio</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Instalaciones respaldadas por técnicos certificados con prueba de vacío y prueba de presión en cada montaje.
          </p>
        </div>

      </div>

      {/* Línea inferior de Copyright */}
      <div className="max-w-6xl mx-auto px-4 pt-6 border-t border-slate-800/60 text-center text-xs text-slate-500">
        <p>© {currentYear} ServiClima / EcoClima SV. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}