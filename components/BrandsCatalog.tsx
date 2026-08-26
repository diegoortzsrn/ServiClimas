import BrandCard from '@/components/BrandCard';
import { PRODUCTS } from '@/data/siteData';

export default function BrandsCatalog() {
  return (
    <section id="marcas" className="max-w-6xl mx-auto px-4 py-16 border-t border-slate-800/80">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl font-extrabold text-white">Marcas que Manejamos</h2>
        <div className="text-slate-400">Equipos de alta durabilidad y rendimiento garantizado.</div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {PRODUCTS.map((item, idx) => (
          <BrandCard
            key={idx}
            brand={item.brand}
            logo={item.logo}
            tagline={item.tagline}
            specs={item.specs}
            popular={item.popular}
            badge={item.badge}
            phoneNumber="50300000000"
          />
        ))}
      </div>
    </section>
  );
}
