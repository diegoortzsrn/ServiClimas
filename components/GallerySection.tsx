export default function GallerySection() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl font-extrabold text-white">Instalaciones Realizadas</h2>
        <p className="text-slate-400">Trabajos limpios, estéticos y con acople profesional.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="aspect-square bg-slate-900/80 border border-slate-800 rounded-xl flex flex-col items-center justify-center text-center p-4 text-slate-500 text-xs"
          >
            <div className="text-2xl mb-2">❄️</div>
            <span>[Foto Instalación #{item}]</span>
            <span className="text-[10px] text-slate-600 mt-1">Sustituir por imagen real</span>
          </div>
        ))}
      </div>
    </section>
  );
}
