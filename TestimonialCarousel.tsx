import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Import assets
import imgBeforeAfter1 from "@assets/Imagem-antes-e-depois-norinha_1770944343495.png";
import imgBeforeAfter2 from "@assets/Imagens-antes-e-depois_1770944343497.png";
import imgPrintWhats from "@assets/Imagem-Print-Whats_1770944343496.jpg";
import customerPhoto1 from "@assets/WhatsApp_Image_2024-12-10_at_09.45.35_1770944343498.jpeg";
import customerPhoto2 from "@assets/WhatsApp_Image_2024-12-10_at_09.45.36_1770944343499.jpeg";
import customerPhoto3 from "@assets/WhatsApp_Image_2025-01-11_at_19.01.30_(1)_1770944343499.jpeg";
import imgBeforeAfter3 from "@assets/hair-growth-pills_1770948526965.webp";
import imgBeforeAfter4 from "@assets/Homem-calvice-antes-e-depois_1770948526966.jpg";
import imgBeforeAfter5 from "@assets/finasteride-and-minoxidil-before-and-after-photos-2-yr-2-exam_1770949242839.avif";
import imgBeforeAfter6 from "@assets/e8d0c5b0732187c252e3bcbc8328c81c_1770949380346.jpg";
import videoTestimonial1 from "@assets/WhatsApp_Video_2024-12-10_at_10.06.24_1770961192280.mp4";
import videoTestimonial2 from "@assets/WhatsApp_Video_2025-01-11_at_19.37.31_1770961207802.mp4";
import videoTestimonial3 from "@assets/WhatsApp_Video_2025-01-11_at_19.37.31_(1)_1771018051195.mp4";
import videoPoster1 from "@assets/image_1770961785283.png";
import videoPoster2 from "@assets/image_1770961877846.png";
import videoPoster3 from "@assets/image_1771018494715.png";

const rawTestimonials = [
  {
    type: "video",
    src: videoTestimonial1,
    alt: "Depoimento em vídeo 1",
    label: "Resultado Impressionante",
    text: "Veja o depoimento real sobre a transformação capilar.",
    poster: videoPoster1
  },
  {
    type: "image",
    src: imgBeforeAfter3,
    alt: "Recuperação Capilar",
    label: "Relato Real",
    text: "Minha autoestima mudou completamente com o tratamento."
  },
  {
    type: "video",
    src: videoTestimonial3,
    alt: "Depoimento em vídeo 3",
    label: "Transformação Real",
    text: "Resultados consistentes que mudam a vida dos nossos clientes.",
    poster: videoPoster3
  },
  {
    type: "image",
    src: imgBeforeAfter4,
    alt: "Calvície Antes e Depois",
    label: "Fim da Calvície",
    text: "O preenchimento das áreas ralas foi impressionante."
  },
  {
    type: "image",
    src: imgBeforeAfter1,
    alt: "Antes e Depois - Norinha",
    label: "Norinha, 45 anos",
    text: "Não acreditava que veria tanta diferença em tão pouco tempo."
  },
  {
    type: "image",
    src: imgBeforeAfter2,
    alt: "Antes e Depois - Clientes Diversos",
    label: "Resultados reais",
    text: "A consistência é o segredo. Meus fios estão muito mais densos."
  },
  {
    type: "image",
    src: imgPrintWhats,
    alt: "Print WhatsApp",
    label: "Depoimento via WhatsApp",
    text: "Feedback espontâneo de quem usa e aprova."
  },
  {
    type: "photo",
    src: customerPhoto3,
    alt: "Resultado visível",
    label: "Juliana, 38 anos",
    text: "Meu brilho voltou! Meu cabelo está com um volume e saúde que eu não via há anos. Estou apaixonada!"
  },
  {
    type: "image",
    src: imgBeforeAfter5,
    alt: "Resultado de 2 anos",
    label: "Evolução Contínua",
    text: "O resultado após o tratamento prolongado é vida nova para meu cabelo."
  },
  {
    type: "image",
    src: imgBeforeAfter6,
    alt: "Crescimento Capilar",
    label: "Novos Fios",
    text: "Apareceram fios onde eu achei que não nasceria mais nada."
  }
];

// Deduplicate testimonials based on source
const testimonials = Array.from(new Set(rawTestimonials.map(t => t.src)))
  .map(src => rawTestimonials.find(t => t.src === src)!);

export function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start" });

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative max-w-6xl mx-auto px-4">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-4">
          {testimonials.map((item, index) => (
            <div className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_50%] pl-4 min-w-0" key={index}>
              <Card className="h-full border-none shadow-2xl bg-[#0f172a] rounded-[24px] overflow-hidden transition-all duration-700 hover:scale-[1.02] group">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="relative h-[300px] sm:h-[350px] md:h-[550px] bg-[#0a0f1d] overflow-hidden flex items-center justify-center">
                    {item.type === "video" ? (
                      <video 
                        src={item.src} 
                        controls 
                        className="w-full h-full object-cover bg-black"
                        poster={item.poster || imgPrintWhats} 
                      />
                    ) : (
                      <img 
                        src={item.src} 
                        alt={item.alt} 
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 pointer-events-none"></div>

                    {/* Before/After Labels for image types */}
                    {item.type === "image" && (
                      <div className="absolute inset-0 pointer-events-none flex justify-between px-6 pt-6">
                        <span className="bg-white/10 backdrop-blur-md border border-white/20 text-[12px] font-bold text-white px-4 py-1.5 rounded-full tracking-[0.2em] uppercase h-fit">Antes</span>
                        <span className="bg-white/10 backdrop-blur-md border border-white/20 text-[12px] font-bold text-white px-4 py-1.5 rounded-full tracking-[0.2em] uppercase h-fit">Depois</span>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 text-white pointer-events-none">
                      <p className="font-bold text-xl tracking-tight mb-1">{item.label}</p>
                    </div>
                  </div>
                  <div className="p-8 bg-gradient-to-br from-[#0f172a] to-[#0a0f1d] flex-1 border-t border-white/5">
                    <Quote className="w-10 h-10 text-primary/10 mb-4 fill-primary/5" />
                    <p className="text-gray-300 font-light italic text-xl leading-relaxed">"{item.text}"</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
      <p className="text-center text-sm text-gray-500 mt-12 mb-4 font-light italic">Resultados variam de pessoa para pessoa.</p>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors hidden md:flex h-16 w-16"
        onClick={scrollPrev}
      >
        <ArrowLeft className="h-10 w-10 font-thin" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-white/50 hover:text-white transition-colors hidden md:flex h-16 w-16"
        onClick={scrollNext}
      >
        <ArrowRight className="h-10 w-10 font-thin" />
      </Button>
    </div>
  );
}
