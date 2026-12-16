/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ShieldCheck, 
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  BookOpen,
  Sparkles,
  Download,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const CHECKOUT_URL = "https://pay.hotmart.com/R107942085R?checkoutMode=10";

  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });
  useEffect(() => {
    const targetTime = new Date().getTime() + 14 * 3600 * 1000 + 32 * 60 * 1000 + 45 * 1000;
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetTime - now;
      if (difference > 0) {
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => prev === index ? null : index);
  };

  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const allImages = [
    "https://i.ibb.co/2YhV3620/162.jpg",
    "https://i.ibb.co/XZFGL3j3/172.jpg",
    "https://i.ibb.co/qFVfhTyd/182.jpg",
    "https://i.ibb.co/3378pKW/184.jpg",
    "https://i.ibb.co/YTBB2fWw/189.jpg",
    "https://i.ibb.co/5WQ8fVHB/122.jpg",
    "https://i.ibb.co/3yYpB3xN/93.jpg",
    "https://i.ibb.co/Z1kCp8Vm/30.jpg",
    "https://i.ibb.co/WWmYxqCt/Conversa-o-no-Whats-App-sobre-livro-a95f870f.jpg",
    "https://i.ibb.co/FqYGXmPg/Whats-App-chat-about-collection-53d7235e.jpg",
    "https://i.ibb.co/rGvf7NNf/Whats-App-chat-reviewing-collecti-5171e3c6.jpg"
  ];
  const [currentLightboxIndex, setCurrentLightboxIndex] = useState<number>(0);

  const openLightbox = (url: string) => {
    const idx = allImages.indexOf(url);
    if (idx !== -1) setCurrentLightboxIndex(idx);
    setLightboxImage(url);
  };

  const nextLightbox = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const nextIdx = (currentLightboxIndex + 1) % allImages.length;
    setCurrentLightboxIndex(nextIdx);
    setLightboxImage(allImages[nextIdx]);
  };

  const prevLightbox = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const prevIdx = (currentLightboxIndex - 1 + allImages.length) % allImages.length;
    setCurrentLightboxIndex(prevIdx);
    setLightboxImage(allImages[prevIdx]);
  };

  const faqs = [
    {
      question: "¿Cómo recibo el manual?",
      answer: "Inmediatamente después de confirmar tu pago, recibirás un correo electrónico con tus datos de acceso a la plataforma y enlaces de descarga directa en formato PDF de alta calidad."
    },
    {
      question: "¿Es un libro físico o digital?",
      answer: "Es un producto 100% digital en formato PDF. Podrás leerlo cómodamente en tu teléfono móvil, tablet o computadora sin esperas ni costos de envío postal."
    },
    {
      question: "¿Puedo imprimirlo?",
      answer: "Sí. La impresión es totalmente opcional. Puedes imprimir el manual completo o solamente las páginas, fichas y habilidades que más te interesen."
    },
    {
      question: "¿Necesito tener un terreno o jardín?",
      answer: "No. El manual incluye técnicas y proyectos diseñados tanto para hogares urbanos y espacios pequeños como para terrenos amplios o vida rural."
    },
    {
      question: "¿Puedo consultar el material desde mi celular?",
      answer: "Sí, el manual está optimizado para visualizarse perfectamente en cualquier smartphone, tablet, laptop o computadora de escritorio."
    },
    {
      question: "¿El pago es único?",
      answer: "Sí, es un pago único de US$ 14,90. No existen suscripciones mensuales, cargos ocultos ni cobros recurrentes de ningún tipo."
    },
    {
      question: "¿Cómo funciona la garantía?",
      answer: "Cuentas con 7 días de garantía incondicional respaldada por Hotmart. Si el material no cumple con tus expectativas, puedes solicitar el reembolso del 100% de tu dinero de forma rápida y sencilla."
    }
  ];

  const getCheckoutUrl = () => {
    if (typeof window === 'undefined') return CHECKOUT_URL;
    try {
      const search = window.location.search;
      if (!search) return CHECKOUT_URL;
      const currentParams = new URLSearchParams(search);
      const targetUrl = new URL(CHECKOUT_URL);
      currentParams.forEach((value, key) => {
        targetUrl.searchParams.set(key, value);
      });
      return targetUrl.toString();
    } catch {
      return CHECKOUT_URL;
    }
  };

  const handleCtaClick = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }
    window.location.href = getCheckoutUrl();
  };

  return (
    <div className="min-h-screen bg-[#F4ECD5] text-[#2B2B2B] font-serif antialiased selection:bg-[#A42D17] selection:text-white">
      
      {/* BARRA PROMOCIONAL COM CRONÔMETRO */}
      <div className="bg-[#2E3D30] text-white py-3 px-4 shadow-lg border-b border-[#D4AF37]/40">
        <div className="max-w-[1100px] mx-auto flex flex-col items-center justify-center gap-1.5 text-center">
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full border border-[#D4AF37]/50 text-xs font-display font-bold tracking-widest text-[#D4AF37] shadow-inner">
            <span>⏳ TERMINA EN:</span>
            <span className="text-white">{String(timeLeft.hours).padStart(2, '0')}h</span>
            <span>:</span>
            <span className="text-white">{String(timeLeft.minutes).padStart(2, '0')}m</span>
            <span>:</span>
            <span className="text-white">{String(timeLeft.seconds).padStart(2, '0')}s</span>
          </div>
          <span className="font-display font-semibold text-xs sm:text-sm tracking-wide text-[#F4ECD5]">
            Conocimientos que merecen ser preservados. <span className="text-[#D4AF37] font-bold">¡Aprovecha esta oportunidad!</span>
          </span>
        </div>
      </div>



      <main className="max-w-[1000px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16 sm:space-y-24">
        
        {/* HERO CONTENT */}
        <section className="text-center space-y-8">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold uppercase tracking-tight text-slate-900 leading-tight">
              <span className="text-[#A42D17] underline decoration-[#A42D17] decoration-2 sm:decoration-4 underline-offset-4">+200 HABILIDADES PRÁCTICAS</span> PARA VIVIR CON <span className="text-[#A42D17]">MÁS AUTONOMÍA</span>
            </h1>
            <div className="space-y-4 text-base sm:text-lg text-[#2B2B2B] leading-relaxed max-w-2xl mx-auto font-serif">
              <p>
                Hay conocimientos que pueden marcar la diferencia en la vida cotidiana: saber cultivar tus propios alimentos, conservarlos por más tiempo, aprovechar mejor los recursos, realizar reparaciones y resolver pequeños problemas por tu cuenta.
              </p>
              <p className="font-bold italic text-[#A42D17]">
                Porque nunca está de más saber hacer algo por ti mismo.
              </p>
            </div>
          </div>

          <div className="max-w-2xl sm:max-w-3xl mx-auto px-2">
            <a href="https://ibb.co/3mWxDzFV" target="_blank" rel="noopener noreferrer" className="block w-full">
              <img 
                src="https://i.ibb.co/v4mN7Ydf/Criar-composi-o-publicit-ria-di-ae5de860.png" 
                alt="Las Habilidades Perdidas de la Independencia" 
                width={800}
                height={550}
                className="w-full h-auto object-contain mx-auto drop-shadow-2xl rounded-2xl transition hover:opacity-95"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </a>
          </div>

          <p className="text-sm sm:text-base text-slate-700 italic max-w-2xl mx-auto">
            Muchos de estos conocimientos, transmitidos de generación en generación, están quedando en el olvido. Esta colección reúne más de 200 habilidades prácticas e ilustradas para que puedas descubrirlas, aprenderlas y aplicarlas en tu día a día.
          </p>

          <div className="space-y-3 max-w-xl mx-auto">
            <a 
              href="#oferta-principal"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('oferta-principal');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center justify-center gap-3 w-full min-h-[56px] bg-[#A42D17] hover:bg-[#8A2412] text-white font-display uppercase tracking-wider py-4 px-8 rounded-xl font-bold text-lg sm:text-xl shadow-xl transition-all transform active:scale-98 hover:scale-[1.01] cursor-pointer"
            >
              <span>QUIERO EL CONOCIMIENTO</span>
              <ArrowRight className="w-6 h-6" />
            </a>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              PDF digital · Acceso inmediato · Consulta en tus dispositivos <span className="block text-[11px] text-slate-500 mt-0.5">(La impresión y encuadernación son opcionales)</span>
            </p>
          </div>
        </section>

        {/* SEÇÃO 2 — O QUE O COMPRADOR VAI DESCOBRIR */}
        <section className="space-y-10 bg-[#EBE0C2] p-6 sm:p-10 rounded-3xl shadow-sm border border-[#3C2415]/10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tight text-slate-900">
              Un mundo de conocimientos prácticos en <span className="text-[#A42D17]">un solo manual</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              Una cuidada selección organizada en grandes áreas temáticas para tu autosuficiencia diaria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Agua y recursos",
                desc: "Captación, almacenamiento y aprovechamiento inteligente de agua en cualquier entorno.",
                skills: ["Cómo sacar agua del aire", "Purificación tradicional", "Almacenamiento seguro"],
                img: "https://i.ibb.co/pj82HJ69/Guia-Ilustrado-de-Capta-o-de-gua.png",
                imgLink: "https://ibb.co/v4G1NZCK"
              },
              {
                title: "Conservación de alimentos",
                desc: "Técnicas seculares de secado, fermentación y despensa de larga duración sin depender de energía.",
                skills: ["Cómo hacer pemmican", "Conservación de tocino", "Fermentación casera"],
                img: "https://i.ibb.co/5XctqKS4/seedream-5-0-pro-a-Vamos-desenvolver-o.jpg",
                imgLink: "https://ibb.co/Fk7NGHy3"
              },
              {
                title: "Cultivo y naturaleza",
                desc: "Huertos, gestión de semillas, árboles frutales en espacios compactos y producción propia.",
                skills: ["Árboles frutales enanos", "Cultivo en terrenos pequeños", "Alimentos silvestres"],
                img: "https://i.ibb.co/BVbtHsZj/Infogr-fico-de-cultivo-e-natureza.png",
                imgLink: "https://ibb.co/5Wm6Xc8v"
              },
              {
                title: "Construcción y hogar",
                desc: "Soluciones y mantenimiento con técnicas tradicionales y duraderas para tu propiedad.",
                skills: ["Estufa de guardabosques", "Aislamiento y climatización", "Reparaciones clave"],
                img: "https://i.ibb.co/Z1YpJbgD/Constru-o-e-Manuten-o-Tradicional-de-Casas.png",
                imgLink: "https://ibb.co/qFW3n2gQ"
              },
              {
                title: "Herramientas y reparaciones",
                desc: "Carpintería práctica, costura de emergencia y manejo de herramientas de la vieja escuela.",
                skills: ["Nudos esenciales", "Uso de herramientas manuales", "Mantenimiento y afilado"],
                img: "https://i.ibb.co/Q3WWGQ6r/calm-panda-b-Create-a-premium-hi.webp",
                imgLink: "https://ibb.co/ZpQQCXhW"
              },
              {
                title: "Energía y preparación",
                desc: "Sistemas de iluminación alternativa, aprovechamiento del calor y preparación ante imprevistos.",
                skills: ["Refrigerador sin electricidad", "Fuego fantasma", "Jaula de Faraday casera"],
                img: "https://i.ibb.co/SLMVgQd/seedream-5-0-pro-a-CHAPTER-06-ENERG-A.jpg",
                imgLink: "https://ibb.co/rWz5hbc"
              }
            ].map((block: any, idx) => (
              <div key={idx} className="bg-[#F4ECD5] p-6 rounded-2xl shadow-sm border border-[#3C2415]/10 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 bg-[#A42D17] text-white rounded-xl flex items-center justify-center font-display font-bold text-lg">
                    0{idx + 1}
                  </div>
                  {block.img && (
                    <a href={block.imgLink} target="_blank" rel="noopener noreferrer" className="block my-2 overflow-hidden rounded-xl border border-black/10 bg-[#E0D7BA]/50 p-2 transition hover:opacity-95">
                      <img 
                        src={block.img} 
                        alt="Guia Ilustrado de Captação de Água" 
                        width={400} 
                        height={300} 
                        className="w-full h-auto object-contain mx-auto rounded-lg"
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                  )}
                  <h3 className="text-xl font-display font-bold text-slate-900">{block.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{block.desc}</p>
                </div>
                <ul className="pt-4 border-t border-black/10 space-y-1.5 text-xs font-semibold text-[#A42D17]">
                  {block.skills.map((s: string, i: number) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SEÇÃO 3 — DEMONSTRAÇÃO REAL DO MANUAL */}
        <section className="bg-[#E0D7BA] p-6 sm:p-10 rounded-3xl shadow-sm border border-[#3C2415]/10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <span className="inline-block bg-[#A42D17] text-white px-3 py-1 rounded text-xs font-display font-bold uppercase tracking-wider">
              ESTRUCTURA VISUAL
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold uppercase tracking-tight text-slate-900 leading-tight">
              Así es como aprenderás cada habilidad
            </h2>
            <p className="text-base text-slate-800 leading-relaxed">
              Cada ficha está organizada para ayudarte a comprender una habilidad paso a paso, con ilustraciones, explicaciones claras y recomendaciones de seguridad.
            </p>
            <ul className="space-y-3 text-sm font-semibold text-slate-800">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#A42D17]" />
                <span>Origen, contexto y utilidad práctica</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#A42D17]" />
                <span>Materiales y herramientas necesarias</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#A42D17]" />
                <span>Ilustraciones explicativas paso a paso</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-[#3C2415]/20 bg-[#F4ECD5] p-3">
            <a href="https://ibb.co/TqRz07Nw" target="_blank" rel="noopener noreferrer" className="block w-full">
              <img 
                src="https://i.ibb.co/k60YDwPG/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-P.jpg" 
                alt="Demostración de contenido del manual" 
                width={600}
                height={450}
                className="w-full h-auto object-contain mx-auto rounded-lg transition hover:opacity-95"
              />
            </a>
          </div>
        </section>

        {/* SEÇÃO — ESTO ES LO QUE RECIBIRÁS (MARQUEE INFINITO AUTOMÁTICO) */}
        <section className="bg-[#EBE0C2] py-12 px-4 sm:px-8 rounded-3xl shadow-sm border border-[#3C2415]/10 space-y-10 overflow-hidden">
          <div className="text-center space-y-4 max-w-3xl mx-auto px-2">
            <span className="inline-block bg-[#A42D17] text-white px-4 py-1 rounded-full text-xs font-display font-bold uppercase tracking-widest shadow-sm">
              MUESTRA DIGITAL
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tight text-slate-900 leading-tight">
              ESTO ES LO QUE RECIBIRÁS
            </h2>
            <p className="text-base sm:text-lg text-slate-800 font-serif italic max-w-2xl mx-auto">
              “Explora algunas de las páginas ilustradas de tu colección y descubre todo lo que podrás aprender.”
            </p>
            <p className="text-sm text-slate-700 max-w-xl mx-auto">
              200 habilidades prácticas, explicadas visualmente para que puedas aprender, consultar y aplicar nuevos conocimientos en tu vida cotidiana.
            </p>
          </div>

          <div className="space-y-6">
            {/* Primeira Linha (Move para a esquerda) */}
            <div className="marquee-container relative w-full overflow-hidden py-2">
              <div className="animate-marquee-left flex gap-6 items-center">
                {[
                  "https://i.ibb.co/2YhV3620/162.jpg",
                  "https://i.ibb.co/XZFGL3j3/172.jpg",
                  "https://i.ibb.co/qFVfhTyd/182.jpg",
                  "https://i.ibb.co/3378pKW/184.jpg",
                  "https://i.ibb.co/2YhV3620/162.jpg",
                  "https://i.ibb.co/XZFGL3j3/172.jpg",
                  "https://i.ibb.co/qFVfhTyd/182.jpg",
                  "https://i.ibb.co/3378pKW/184.jpg"
                ].map((imgUrl, i) => (
                  <div 
                    key={i}
                    onClick={() => openLightbox(imgUrl)}
                    className="flex-shrink-0 cursor-pointer group"
                  >
                    <img 
                      src={imgUrl} 
                      alt={`Página ilustrada ${i + 1}`} 
                      className="h-60 sm:h-72 md:h-80 w-auto object-cover rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Segunda Linha (Move para a direita) */}
            <div className="marquee-container relative w-full overflow-hidden py-2">
              <div className="animate-marquee-right flex gap-6 items-center">
                {[
                  "https://i.ibb.co/YTBB2fWw/189.jpg",
                  "https://i.ibb.co/5WQ8fVHB/122.jpg",
                  "https://i.ibb.co/3yYpB3xN/93.jpg",
                  "https://i.ibb.co/Z1kCp8Vm/30.jpg",
                  "https://i.ibb.co/YTBB2fWw/189.jpg",
                  "https://i.ibb.co/5WQ8fVHB/122.jpg",
                  "https://i.ibb.co/3yYpB3xN/93.jpg",
                  "https://i.ibb.co/Z1kCp8Vm/30.jpg"
                ].map((imgUrl, i) => (
                  <div 
                    key={i}
                    onClick={() => openLightbox(imgUrl)}
                    className="flex-shrink-0 cursor-pointer group"
                  >
                    <img 
                      src={imgUrl} 
                      alt={`Página ilustrada ${i + 5}`} 
                      className="h-60 sm:h-72 md:h-80 w-auto object-cover rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 4 — CONEXÃO EMOCIONAL */}
        <section className="bg-[#EBE0C2] p-8 sm:p-12 rounded-3xl shadow-sm border border-[#3C2415]/10 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tight text-slate-900">
            Conocimientos que pasaron de <span className="text-[#A42D17]">generación en generación</span>
          </h2>
          <div className="max-w-2xl mx-auto space-y-4 text-base sm:text-lg text-slate-800 leading-relaxed font-serif">
            <p>
              Nuestros abuelos y bisabuelos aprendían a cultivar, conservar alimentos, reparar objetos y aprovechar lo que tenían a su alrededor. Eran conocimientos que se compartían en familia y formaban parte de la vida cotidiana.
            </p>
            <p className="font-semibold text-slate-900">
              Esta colección reúne habilidades tradicionales y prácticas para que puedas descubrirlas, estudiarlas y transmitirlas a las próximas generaciones.
            </p>
          </div>
        </section>

        {/* SEÇÃO 5 — OS TRÊS PRESENTES (REDESIGN PREMIUM) */}
        <section className="space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-tight text-slate-900">
              Y ADEMÁS, HOY RECIBES <span className="text-[#A42D17]">3 GUÍAS ESPECIALES DE REGALO</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 italic">
              Tres colecciones adicionales para ampliar tus conocimientos sobre naturaleza, autosuficiencia y preparación del hogar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "PLANTAS SILVESTRES Y RECURSOS ÚTILES DE TU ENTORNO",
                desc: "Descubre plantas, recursos naturales, identificación responsable y conocimientos tradicionales.",
                img: "https://i.ibb.co/TBwXV4DH/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-P-1.jpg",
                imgLink: "https://ibb.co/Z6fsnBRh",
                tag: "🎁 BONO ESPECIAL #1 — REGALO GRATIS",
                value: "US$ 29.00"
              },
              {
                title: "CÓMO SER AUTOSUFICIENTE EN UN TERRENO PEQUEÑO",
                desc: "Aprende a planificar el cultivo, el agua, la energía y el aprovechamiento de espacios reducidos.",
                img: "https://i.ibb.co/PZG24cqz/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-P-2.jpg",
                imgLink: "https://ibb.co/GvQZkWz3",
                tag: "🎁 BONO ESPECIAL #2 — REGALO GRATIS",
                value: "US$ 29.00"
              },
              {
                title: "LA GUÍA COMPLETA DE BUG-IN — PREPARACIÓN DEL HOGAR",
                desc: "Organiza recursos, agua, alimentos, comunicación y energía con anticipación.",
                img: "https://i.ibb.co/4wTp1sn0/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-P-3.jpg",
                imgLink: "https://ibb.co/DPCQrGHj",
                tag: "🎁 BONO ESPECIAL #3 — REGALO GRATIS",
                value: "US$ 29.00"
              }
            ].map((bono: any, idx) => (
              <div key={idx} className="bg-[#F4ECD5] p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl shadow-[#3C2415]/10 border-2 sm:border-[3px] border-[#A42D17] space-y-6 flex flex-col justify-between relative overflow-hidden">
                {/* Faixa superior vermelha */}
                <div className="bg-[#A42D17] text-white py-2.5 px-4 text-center font-display font-bold text-xs sm:text-sm uppercase tracking-wider rounded-t-xl sm:rounded-t-2xl -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-4 shadow">
                  {bono.tag}
                </div>

                <div className="space-y-4">
                  <div className="bg-[#E0D7BA] p-3 rounded-2xl border border-black/10 flex justify-center items-center shadow-inner">
                    {bono.imgLink ? (
                      <a href={bono.imgLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center">
                        <img 
                          src={bono.img} 
                          alt={bono.title} 
                          width={300} 
                          height={300} 
                          className="w-full max-w-[240px] h-auto object-contain drop-shadow-md mx-auto transition hover:opacity-95 rounded-lg"
                        />
                      </a>
                    ) : (
                      <img 
                        src={bono.img} 
                        alt={bono.title} 
                        width={300} 
                        height={300} 
                        className="w-full max-w-[240px] h-auto object-contain drop-shadow-md mx-auto rounded-lg"
                      />
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#A42D17] uppercase tracking-tight leading-snug">
                    {bono.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-serif">
                    {bono.desc}
                  </p>
                </div>

                {/* Bloco de ancoragem de preço */}
                <div className="pt-4 border-t border-black/10 space-y-2 text-center bg-[#E0D7BA]/50 p-4 rounded-xl border border-[#3C2415]/10">
                  <div className="text-xs uppercase font-display tracking-wider text-slate-600">
                    VALOR INDIVIDUAL: <span className="line-through text-slate-500 font-bold">{bono.value}</span>
                  </div>
                  <div className="text-xs font-display tracking-widest uppercase font-bold text-slate-800">
                    HOY
                  </div>
                  <div className="text-3xl sm:text-4xl font-display font-bold text-[#A42D17] uppercase tracking-tight">
                    GRATIS
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-600 font-semibold pt-1 leading-snug">
                    INCLUIDO SIN COSTO ADICIONAL AL ADQUIRIR EL MANUAL PRINCIPAL.
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center bg-[#E0D7BA] p-4 sm:p-5 rounded-2xl border border-[#3C2415]/15 shadow-sm max-w-2xl mx-auto">
            <p className="font-display font-bold text-sm sm:text-base text-slate-900 uppercase tracking-wide">
              LOS 3 BONOS ESTÁN INCLUIDOS EN TU COMPRA DEL MANUAL PRINCIPAL.
            </p>
          </div>
        </section>

        {/* SEÇÃO — OPINIONES SOBRE LA COLECCIÓN */}
        <section className="bg-[#EBE0C2] py-12 px-4 sm:px-8 rounded-3xl shadow-sm border border-[#3C2415]/10 space-y-10 overflow-hidden">
          <div className="text-center space-y-4 max-w-3xl mx-auto px-2">
            <h2 className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tight text-slate-900 leading-tight">
              LO QUE SE COMENTA SOBRE NUESTRA COLECCIÓN
            </h2>
            <p className="text-base sm:text-lg text-slate-800 font-serif italic max-w-2xl mx-auto">
              “Descubre cómo se presentan las experiencias y opiniones sobre el contenido de Las Habilidades Perdidas de la Independencia.”
            </p>
          </div>

          <div className="marquee-container relative w-full overflow-hidden py-3">
            <div className="animate-marquee-right flex gap-6 items-center">
              {[
                "https://i.ibb.co/WWmYxqCt/Conversa-o-no-Whats-App-sobre-livro-a95f870f.jpg",
                "https://i.ibb.co/FqYGXmPg/Whats-App-chat-about-collection-53d7235e.jpg",
                "https://i.ibb.co/rGvf7NNf/Whats-App-chat-reviewing-collecti-5171e3c6.jpg",
                "https://i.ibb.co/WWmYxqCt/Conversa-o-no-Whats-App-sobre-livro-a95f870f.jpg",
                "https://i.ibb.co/FqYGXmPg/Whats-App-chat-about-collection-53d7235e.jpg",
                "https://i.ibb.co/rGvf7NNf/Whats-App-chat-reviewing-collecti-5171e3c6.jpg",
                "https://i.ibb.co/WWmYxqCt/Conversa-o-no-Whats-App-sobre-livro-a95f870f.jpg",
                "https://i.ibb.co/FqYGXmPg/Whats-App-chat-about-collection-53d7235e.jpg",
                "https://i.ibb.co/rGvf7NNf/Whats-App-chat-reviewing-collecti-5171e3c6.jpg"
              ].map((imgUrl, i) => (
                <div 
                  key={i}
                  onClick={() => openLightbox(imgUrl)}
                  className="flex-shrink-0 cursor-pointer group"
                >
                  <img 
                    src={imgUrl} 
                    alt={`Opinión ${i + 1}`} 
                    className="h-[380px] sm:h-[440px] md:h-[480px] w-auto object-contain rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 6 — COMO VOCÊ RECEBE */}
        <section className="bg-[#EBE0C2] p-8 sm:p-10 rounded-3xl shadow-sm border border-[#3C2415]/10 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-display font-bold uppercase text-slate-900">
              Tu colección, lista para consultar
            </h2>
            <p className="text-sm text-slate-700">Acceso rápido y sencillo en 3 simples pasos</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Completa tu compra", desc: "Realiza tu pago 100% seguro a través de nuestra plataforma oficial." },
              { step: "02", title: "Recibe tu acceso digital", desc: "Obtén tus credenciales y enlaces directos en tu correo electrónico al instante." },
              { step: "03", title: "Consulta o imprime", desc: "Lee desde tu celular, tablet o computadora, o imprime las páginas que prefieras." }
            ].map((s, idx) => (
              <div key={idx} className="bg-[#F4ECD5] p-6 rounded-2xl border border-[#3C2415]/10 space-y-3">
                <div className="w-10 h-10 bg-[#A42D17] text-white rounded-xl flex items-center justify-center font-display font-bold text-lg shadow">
                  {s.step}
                </div>
                <h3 className="text-lg font-display font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SEÇÃO 7 — OFERTA PRINCIPAL (REDESIGN PREMIUM) */}
        <section id="oferta-principal" className="bg-[#F4ECD5] text-[#2B2B2B] p-6 sm:p-12 rounded-3xl shadow-2xl space-y-8 border-2 border-[#2E3D30] max-w-4xl mx-auto relative">
          
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <div className="inline-block bg-[#2E3D30] text-[#F4ECD5] px-4 py-1 rounded-full text-xs font-display font-bold uppercase tracking-[0.2em] shadow-sm border border-[#D4AF37]/40">
              LA COLECCIÓN COMPLETA
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold uppercase tracking-tight leading-none bg-gradient-to-r from-[#7D1E0E] via-[#C9331B] to-[#7D1E0E] bg-clip-text text-transparent drop-shadow-[0_2px_6px_rgba(164,45,23,0.22)]">
              LAS HABILIDADES PERDIDAS DE LA INDEPENDENCIA
            </h2>
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-[2px] w-12 bg-gradient-to-r from-transparent to-[#A42D17]"></span>
              <span className="w-2 h-2 rotate-45 bg-[#D4AF37] border border-[#A42D17]"></span>
              <span className="h-[2px] w-12 bg-gradient-to-l from-transparent to-[#A42D17]"></span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 italic max-w-xl mx-auto font-serif">
              “200 conocimientos prácticos ilustrados para recuperar, aprender y transmitir habilidades que merecen seguir vivas.”
            </p>
          </div>

          {/* Mockup principal */}
          <div className="max-w-xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-[#3C2415]/20 bg-[#E0D7BA] p-4 sm:p-6">
            <a href="https://ibb.co/kgDV6m0x" target="_blank" rel="noopener noreferrer" className="block w-full">
              <img 
                src="https://i.ibb.co/FbYkqHJK/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-M.jpg" 
                alt="Colección Las Habilidades Perdidas de la Independencia" 
                width={650}
                height={450}
                className="w-full h-auto object-contain mx-auto drop-shadow-md rounded-lg transition hover:opacity-95"
              />
            </a>
          </div>

          {/* Perceived value statement */}
          <div className="bg-[#EBE0C2] py-3 px-6 rounded-2xl text-center border border-[#3C2415]/10 max-w-lg mx-auto">
            <span className="font-display font-bold text-xs sm:text-sm uppercase tracking-wider text-[#A42D17]">
              ✨ CUATRO GUÍAS EN UNA SOLA COLECCIÓN DIGITAL
            </span>
          </div>

          {/* TU COLECCIÓN INCLUYE */}
          <div className="space-y-6 bg-[#E0D7BA]/60 p-6 sm:p-8 rounded-2xl border border-[#3C2415]/15">
            <h3 className="text-xl font-display font-bold uppercase text-slate-900 tracking-wide text-center">
              TU COLECCIÓN INCLUYE
            </h3>

            {/* Producto Principal */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-display font-bold uppercase tracking-wider text-[#A42D17]">
                <BookOpen className="w-4 h-4" />
                <span>PRODUCTO PRINCIPAL</span>
              </div>
              <p className="text-sm sm:text-base text-slate-900 font-semibold">
                Manual digital con 200 habilidades prácticas ilustradas en formato PDF de alta calidad.
              </p>
              
              {/* Áreas de conocimiento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {[
                  "Agua y recursos",
                  "Cultivo y naturaleza",
                  "Conservación de alimentos",
                  "Cocina tradicional",
                  "Plantas silvestres y recursos naturales",
                  "Construcción y hogar",
                  "Herramientas y reparaciones",
                  "Fibras y oficios artesanales",
                  "Energía y preparación",
                  "Orientación y seguridad"
                ].map((area, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-800 bg-[#F4ECD5] p-2.5 rounded-xl border border-black/5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bonus Especiales Incluidos */}
            <div className="space-y-4 pt-4 border-t border-black/10">
              <div className="flex items-center gap-2 text-sm font-display font-bold uppercase tracking-wider text-[#A42D17]">
                <Sparkles className="w-4 h-4" />
                <span>BONUS ESPECIALES INCLUIDOS</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "PLANTAS SILVESTRES Y RECURSOS ÚTILES DE TU ENTORNO",
                    desc: "Identificación responsable de plantas, recursos naturales y conocimientos tradicionales.",
                    img: "https://i.ibb.co/TBwXV4DH/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-P-1.jpg"
                  },
                  {
                    title: "CÓMO SER AUTOSUFICIENTE EN UN TERRENO PEQUEÑO",
                    desc: "Planificación del cultivo, gestión del agua, energía y aprovechamiento de espacios reducidos.",
                    img: "https://i.ibb.co/PZG24cqz/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-P-2.jpg"
                  },
                  {
                    title: "LA GUÍA COMPLETA DE BUG-IN — PREPARACIÓN DEL HOGAR",
                    desc: "Organización de agua, alimentos, comunicación, energía y recursos domésticos.",
                    img: "https://i.ibb.co/4wTp1sn0/seedream-5-0-pro-a-SEEDREAM-5-0-PRO-P-3.jpg"
                  }
                ].map((bonus, idx) => (
                  <div key={idx} className="bg-[#F4ECD5] p-4 rounded-xl border border-black/10 flex flex-col justify-between space-y-3 relative">
                    <span className="absolute top-2 right-2 bg-[#A42D17] text-white text-[10px] font-display font-bold uppercase px-2 py-0.5 rounded shadow">
                      INCLUIDO GRATIS
                    </span>
                    <div className="w-full h-32 flex items-center justify-center bg-[#E0D7BA]/50 rounded-lg p-2 overflow-hidden mt-3">
                      <img src={bonus.img} alt={bonus.title} className="max-h-full max-w-full object-contain drop-shadow" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-xs uppercase text-[#A42D17] leading-snug">{bonus.title}</h4>
                      <p className="text-[11px] text-slate-700 leading-relaxed font-serif">{bonus.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Precio y Condición */}
          <div className="py-6 border-t border-b border-black/10 space-y-2 text-center bg-[#E0D7BA] rounded-2xl p-6 shadow-inner">
            <div className="text-xs uppercase tracking-widest font-display text-[#A42D17] font-bold">PRECIO ESPECIAL</div>
            <div className="text-4xl sm:text-6xl font-display font-bold text-slate-900 tracking-tight">US$ 14,90</div>
            <div className="text-xs text-slate-700 font-semibold">Pago único · Acceso digital a la colección completa</div>
          </div>

          {/* Botón de compra */}
          <div className="space-y-4 max-w-xl mx-auto">
            <a 
              href={CHECKOUT_URL}
              onClick={handleCtaClick}
              className="inline-flex items-center justify-center gap-3 w-full min-h-[58px] bg-[#2E3D30] hover:bg-[#202B22] text-white font-display uppercase tracking-wider py-4 px-8 rounded-2xl font-bold text-lg sm:text-xl shadow-2xl transition-all transform active:scale-98 hover:scale-[1.01] cursor-pointer"
            >
              <span>QUIERO MI COLECCIÓN COMPLETA</span>
              <ArrowRight className="w-6 h-6" />
            </a>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-700" /> Pago seguro</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Download className="w-4 h-4 text-[#A42D17]" /> Acceso digital</span>
              <span>·</span>
              <span>Garantía según condiciones de compra</span>
            </div>
          </div>
        </section>

        {/* SEÇÃO 9 — GARANTÍA */}
        <section className="bg-[#EBE0C2] p-8 sm:p-10 rounded-3xl shadow-sm border border-[#3C2415]/10 max-w-3xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#A42D17] text-white rounded-2xl flex items-center justify-center shrink-0 shadow">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-wider text-[#A42D17]">GARANTÍA DE 7 DÍAS</span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">Compra con tranquilidad. Tienes 7 días de garantía para conocer tu colección y comprobar todo lo que incluye.</h2>
            </div>
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-serif">
            Cuentas con 7 días completos de garantía respaldada por Hotmart. Si durante este periodo consideras que el material no cumple con tus expectativas o no te aporta el valor esperado, puedes solicitar el reembolso del 100% de tu dinero de forma rápida y sencilla directamente en la plataforma. Sin preguntas ni complicaciones.
          </p>
        </section>

        {/* SEÇÃO 10 — PERGUNTAS FRECUENTES */}
        <section className="bg-[#EBE0C2] p-6 sm:p-10 rounded-3xl shadow-sm space-y-8 max-w-3xl mx-auto border border-[#3C2415]/10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-display font-bold uppercase text-slate-900 tracking-tight">
              PREGUNTAS FRECUENTES
            </h2>
            <p className="text-sm sm:text-base text-slate-700 italic">
              Todo lo que necesitas saber antes de comenzar.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div 
                  key={index} 
                  className="bg-[#F4ECD5] rounded-xl border border-[#3C2415]/15 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-display font-bold text-slate-900 text-base sm:text-lg hover:text-[#A42D17] transition-colors cursor-pointer select-none touch-manipulation"
                    aria-expanded={isOpen}
                  >
                    <span className="pr-2">{faq.question}</span>
                    <span className={`shrink-0 w-8 h-8 rounded-full bg-[#EBE0C2] border border-[#3C2415]/20 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#A42D17] text-white' : 'text-slate-800'}`}>
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </button>
                  
                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-sm sm:text-base leading-relaxed text-[#2B2B2B] border-t border-[#3C2415]/10 pt-4 break-words">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SEÇÃO 11 — CHAMADA FINAL */}
        <section className="bg-[#EBE0C2] p-8 sm:p-12 rounded-3xl shadow-sm text-center space-y-6 max-w-3xl mx-auto border border-[#3C2415]/10">
          <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase text-slate-900 leading-tight">
            El conocimiento se aprende, se practica y se transmite.
          </h2>
          <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto">
            Descubre 200 habilidades prácticas reunidas en una sola colección ilustrada y recupera conocimientos que merecen seguir vivos.
          </p>
          <div>
            <a 
              href={CHECKOUT_URL}
              onClick={handleCtaClick}
              className="inline-flex items-center justify-center gap-3 w-full max-w-xl min-h-[56px] bg-[#A42D17] hover:bg-[#8A2412] text-white font-display uppercase tracking-wider py-4 px-8 rounded-xl font-bold text-lg sm:text-xl shadow-2xl transition-all transform active:scale-98 hover:scale-[1.01] cursor-pointer"
            >
              <span>QUIERO ACCEDER AL MANUAL + 3 GUÍAS</span>
              <ArrowRight className="w-6 h-6" />
            </a>
          </div>
          <p className="text-xs text-slate-500">
            Acceso digital · Pago seguro · Garantía de 7 días
          </p>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-16 py-12 px-4 bg-[#2A2018] text-[#F4ECD5]/80 text-xs text-center space-y-4">
        <div className="max-w-[1100px] mx-auto space-y-3">
          <p className="font-display font-bold text-sm tracking-wider text-white">
            LAS HABILIDADES PERDIDAS DE LA INDEPENDENCIA
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-white/70">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Política de privacidad: Sus datos están protegidos."); }} className="hover:underline">Política de privacidad</a>
            <span>|</span>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Términos y condiciones: Entrega digital inmediata."); }} className="hover:underline">Términos y condiciones</a>
            <span>|</span>
            <a href="#refunds" onClick={(e) => { e.preventDefault(); alert("Envíos y devoluciones: 7 días de garantía."); }} className="hover:underline">Envíos y devoluciones</a>
            <span>|</span>
            <a href="#legal" onClick={(e) => { e.preventDefault(); alert("Avisos legales: Resultados sujetos a práctica individual."); }} className="hover:underline">Avisos legales</a>
          </div>
          <p className="text-white/60">
            Para soporte del producto, contacta al vendedor en: <strong className="text-white">Mapwiser@gmail.com</strong>
          </p>
          <p className="pt-4 border-t border-white/10 text-white/50">
            © Todos los derechos reservados · © 2026
          </p>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[90vh] bg-[#2A2018] rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/30 flex flex-col items-center"
          >
            <div className="w-full py-3 px-4 bg-[#1C160E] flex items-center justify-between text-[#F4ECD5]">
              <span className="font-display text-xs uppercase tracking-wider">
                Vista Previa ({currentLightboxIndex + 1} de {allImages.length})
              </span>
              <button 
                onClick={() => setLightboxImage(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative p-4 sm:p-6 flex items-center justify-center w-full overflow-hidden flex-grow">
              <button 
                onClick={prevLightbox}
                className="absolute left-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition shadow-lg cursor-pointer"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <img 
                src={lightboxImage} 
                alt="Vista ampliada" 
                className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl"
              />

              <button 
                onClick={nextLightbox}
                className="absolute right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-white/20 transition shadow-lg cursor-pointer"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
