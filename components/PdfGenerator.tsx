'use client';

import { jsPDF } from 'jspdf';

export default function PdfGenerator() {
  const generatePDF = () => {
    const doc = new jsPDF();

    // Encabezado
    doc.setFontSize(18);
    doc.text('SERVICLIMAS / ECOCLIMA SV', 14, 20);
    doc.setFontSize(10);
    doc.text('Cotización de Equipo e Instalación Profesional', 14, 28);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 14, 34);

    // Tabla / Datos de cotización
    doc.setFontSize(12);
    doc.text('Descripción del Servicio:', 14, 48);
    doc.setFontSize(10);
    doc.text('- Aire Acondicionado Inverter 12,000 BTU (ComfortStar / Midea)', 14, 56);
    doc.text('- Incluye kit de tubería de cobre de 3 metros', 14, 62);
    doc.text('- Instalación básica, prueba de vacío y prueba de presión', 14, 68);
    doc.text('- Garantía por escrito en mano de obra', 14, 74);

    // Total
    doc.setFontSize(12);
    doc.text('Total Estimado: $450.00 USD', 14, 90);

    // Pie
    doc.setFontSize(9);
    doc.text('Validez de la oferta: 15 días. Contacto: +503 7000-0000', 14, 110);

    // Guardar
    doc.save('Cotizacion_ServiClimas.pdf');
  };

  return (
    <button
      onClick={generatePDF}
      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-2"
    >
      📄 Descargar Cotización en PDF
    </button>
  );
}