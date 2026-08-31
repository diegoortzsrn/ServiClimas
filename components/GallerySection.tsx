export default function GallerySection() {
  const trabajos = [
    { tipo: 'video', ruta: '/instalacionmecanicaelectrica.mp4', titulo: 'Instalación Electromecánica' },
    { tipo: 'imagen', ruta: '/foto1.jpg', titulo: 'Mantenimiento Preventivo' },
    { tipo: 'imagen', ruta: '/foto2.jpg', titulo: 'Limpieza de Unidad Condensadora' },
    { tipo: 'imagen', ruta: '/foto3.jpg', titulo: 'Montaje de Equipo Inverter' },
  ];
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl font-extrabold text-white">Instalaciones Realizadas</h2>
        <p className="text-slate-400">Trabajos limpios, estéticos y con acople profesional.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {trabajos.map((trabajo, index) => (
          <div
            key={index}
            className="aspect-square bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden relative group"
          >
            {trabajo.tipo === 'video' ? (
        <video autoPlay   muted loop playsInline controls className="w-full h-full object-cover">
          <source src={trabajo.ruta} type="video/mp4" />
        </video>
      ) : (
        <img
          src={trabajo.ruta}
          alt={trabajo.titulo}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      )}

      <div className="absolute bottom-0 left-0 right-0 p-2 bg-slate-950/80 text-white text-[11px] font-semibold truncate text-center">
        {trabajo.titulo}
      </div>
    </div>
  ))}
</div>
    </section>
  );
}
