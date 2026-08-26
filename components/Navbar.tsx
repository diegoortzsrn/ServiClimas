export default function Navbar() {
  return (
    <nav className="border-b border-slate-800/80 bg-[#0B1120]/80 backdrop-blur-md fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="font-bold text-xl text-sky-400 tracking-wider">
          Cool &amp; <span className="text-white">Comfort</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#marcas"
            className="text-sm font-medium text-slate-300 hover:text-white hidden md:inline-block transition-colors"
          >
            Compañías Asociadas
          </a>
          <a
            href="#calculadora"
            className="text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-xl transition-colors"
          >
            Calculadora de BTU
          </a>
        </div>
      </div>
    </nav>
  );
}
