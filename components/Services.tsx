'use client';

export default function Services() {
  const services = [
    {
      title: "Mantenimiento Preventivo",
      icon: "🧹",
      description: "Limpieza profunda de serpentines, turbinas, filtros y bandeja de desagüe. Chequeo de presiones de gas refrigerante y consumo eléctrico.",
      features: ["Desinfección anti-bacterias", "Prueba de presión de gas", "Revisión de consumo (Amperaje)"]
    },
    {
      title: "Mantenimiento Correctivo / Reparaciones",
      icon: "🛠️",
      description: "Diagnóstico técnico especializado para equipos que no enfrían, gotean agua o presentan fallas eléctricas en la tarjeta/compresor.",
      features: ["Detección y corrección de fugas", "Recarga de gas refrigerante", "Cambio de capacitores y sensores"]
    },
    {
      title: "Instalación Profesional",
      icon: "❄️",
      description: "Montaje de unidades Inverter y convencionales cumpliendo altos estándares técnicos, incluyendo vacío del sistema con bomba.",
      features: ["Uso de bomba de vacío", "Soportes reforzados", "Garantía en mano de obra"]
    }
  ];

  return (
    <section id="servicios" className="max-w-6xl mx-auto px-4 py-16 border-t border-slate-800/80">
      <div className="text-center space-y-3 mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-md border border-blue-500/20">
          Nuestros Servicios
        </span>
        <h2 className="text-3xl font-extrabold text-white">
          Mantenimiento, Reparación e Instalación
        </h2>
        <p className="text-slate-400 text-xs max-w-xl mx-auto">
          Mantenemos tu equipo enfriando como el primer día y reduciendo el consumo de energía eléctrica.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((item, index) => (
          <div key={index} className="bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 transition-all rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="text-3xl">{item.icon}</div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
            </div>

            <ul className="space-y-2 pt-3 border-t border-slate-800/60 text-xs text-slate-300">
              {item.features.map((feat, fIdx) => (
                <li key={fIdx} className="flex items-center gap-2">
                  <span className="text-blue-400">✓</span> {feat}
                </li>
              ))}
            </ul>

            <a
              href={`https://wa.me/50379106927?text=Hola%20ServiClimas,%20necesito%20informaci%C3%B3n%20para%20un%20${encodeURIComponent(item.title)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center w-full py-2.5 bg-slate-800 hover:bg-blue-600 text-white font-semibold text-xs rounded-xl transition-all"
            >
              Agendar {item.title.split(' ')[0]}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}