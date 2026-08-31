import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BtuCalculator from '@/components/BtuCalculator';
import BrandsCatalog from '@/components/BrandsCatalog';
import InstallationInfo from '@/components/InstallationInfo';
import GallerySection from '@/components/GallerySection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Services from "@/components/Services"; // ← Importas la nueva sección



export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1120] text-slate-100 font-sans">
      <Navbar />


      <Hero />

      
      <Services />
      <section id="calculadora" className="max-w-4xl mx-auto px-4 py-8">
        <BtuCalculator />
      </section>

      <BrandsCatalog />

      <InstallationInfo />

      <GallerySection />

      <FaqSection />

      <ContactSection />

      <Footer />

      <WhatsAppButton />
      
    </main>
  );
}