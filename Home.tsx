import { AnnouncementBar } from "@/components/AnnouncementBar";
import { OrderForm } from "@/components/OrderForm";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQ } from "@/components/FAQ";
import { FloatingWhatsapp } from "@/components/FloatingWhatsapp";
import { Link as ScrollLink } from "react-scroll";
import { Star, Leaf, Zap, Clock, Info, Check, Shield, Play, Truck } from "lucide-react";

// Assets
import heroImg from "@assets/crescimento_1770944297560.png";
import bottleImg from "@assets/1_1770946932779.png";
import anvisaImg from "@assets/1_1770946932779.png"; // Usando a mesma imagem como placeholder/ilustração conforme instrução
import applicationVideo from "@assets/Vídeo-como-aplicar_1770960716589.mp4";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden font-sans">
      <AnnouncementBar />
      <FloatingWhatsapp />

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-50"></div>
        
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 text-orange-800 font-semibold text-sm border border-orange-100">
                <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                Novidade no Brasil
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
                Recupere Sua <span className="text-gradient-gold">Confiança</span> ao Olhar no Espelho
              </h1>
              
              <div className="space-y-4">
                <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
                  Cuidar da sua rotina capilar é mais do que estética. É autoestima. É presença. É segurança.
                </p>
                <p className="text-lg text-primary font-bold">
                  Você recebe primeiro. Só paga depois.
                </p>
              </div>

              <div className="flex flex-col items-center lg:items-start gap-4">
                <ScrollLink to="order-section" smooth={true} duration={500}>
                  <button className="px-10 py-5 bg-primary text-white font-bold text-xl rounded-full shadow-lg hover:scale-105 transition-transform uppercase tracking-wider">
                    QUERO COMEÇAR MINHA NOVA ROTINA
                  </button>
                </ScrollLink>
                <p className="text-sm text-gray-500 font-medium italic">
                  Pagamento somente na entrega.
                </p>
              </div>
            </div>
            
            <div className="relative mx-auto lg:mr-0 max-w-md lg:max-w-full">
              <div className="relative z-10 transform transition-transform hover:scale-105 duration-700">
                <img 
                  src={heroImg} 
                  alt="Havana PRO+ Transformação" 
                  className="w-full h-auto drop-shadow-2xl rounded-[2rem]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-gold rounded-[2rem] opacity-10 blur-3xl -z-10 transform rotate-3 scale-110"></div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
              Por que tantas pessoas decidiram mudar sua rotina?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Pequenas decisões diárias criam grandes mudanças.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-primary mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Aparência de fios mais fortes</h3>
              <p className="text-gray-600 text-sm">Resgate a densidade e a força que seu cabelo merece.</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-primary mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Sensação de cuidado diário</h3>
              <p className="text-gray-600 text-sm">Um ritual simples que transforma como você se sente.</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-primary mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Mais segurança no dia a dia</h3>
              <p className="text-gray-600 text-sm">Olhe no espelho e sinta orgulho da sua imagem.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-primary mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Rotina simples e prática</h3>
              <p className="text-gray-600 text-sm">Resultados reais sem complicações no seu tempo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MODO DE USO SECTION */}
      <section className="py-24 bg-white border-t border-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Modo de Uso
            </h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Aplicação simples, prática e pensada para fazer parte da sua rotina.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-20">
            {[
              {
                step: "1",
                title: "Preparação",
                text: "Certifique-se de que o couro cabeludo esteja limpo e seco antes da aplicação."
              },
              {
                step: "2",
                title: "Aplicação direcionada",
                text: "Borrife o produto diretamente na raiz, focando nas áreas desejadas."
              },
              {
                step: "3",
                title: "Ativação",
                text: "Massageie suavemente com a ponta dos dedos por aproximadamente 2 a 3 minutos, estimulando a absorção completa."
              },
              {
                step: "4",
                title: "Não enxágue",
                text: "O produto deve permanecer no couro cabeludo para agir ao longo do dia."
              },
              {
                step: "5",
                title: "Uso contínuo",
                text: "Inclua na sua rotina diária para potencializar os benefícios e manter a constância."
              }
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="bg-white p-8 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-50 h-full flex flex-col items-center text-center transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gray-900 text-white rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-gray-200">
                    {item.step}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-3 text-lg leading-tight">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
                </div>
                {idx < 4 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-gray-100 -translate-y-1/2 z-0" />
                )}
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-orange-50/50 backdrop-blur-sm border border-orange-100 p-10 rounded-[2.5rem] shadow-sm text-center">
              <h5 className="text-orange-900 font-bold mb-3 flex items-center justify-center gap-2 text-lg">
                <Info className="w-6 h-6 text-orange-600" />
                Dica Importante
              </h5>
              <p className="text-orange-800 leading-relaxed font-medium">
                A constância é essencial. Incorporar o produto à sua rotina diária contribui para uma melhor experiência ao longo do tempo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 bg-[#0a0f1d] text-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800/20 to-transparent opacity-50 pointer-events-none"></div>
        <div className="container-custom relative z-10">
          <div className="text-center mb-20">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Histórias Reais de Quem Decidiu Cuidar de Si</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-6 mb-8">Transformações que inspiram</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-xl font-light">
              Constância transforma detalhes. Veja o impacto real do Havana PRO+ na vida de nossos clientes.
            </p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Decisão Segura, Sem Risco</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary border border-primary/10 shadow-sm">
                  <Check className="w-10 h-10" />
                </div>
                <p className="font-bold text-lg text-gray-800">Pagamento na entrega</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary border border-primary/10 shadow-sm">
                  <Truck className="w-10 h-10" />
                </div>
                <p className="font-bold text-lg text-gray-800">Envio com rastreio</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary border border-primary/10 shadow-sm">
                  <div className="text-primary"><Zap className="w-10 h-10" /></div>
                </div>
                <p className="font-bold text-lg text-gray-800">Atendimento humanizado</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary border border-primary/10 shadow-sm">
                  <Shield className="w-10 h-10" />
                </div>
                <p className="font-bold text-lg text-gray-800">Compra protegida</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFER SECTION */}
      <section id="order-section" className="py-24 bg-gradient-to-b from-[#0a0f1d] to-[#111827] text-white">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto mb-16 p-12 rounded-[2rem] bg-gray-900/40 border border-gray-800/50 backdrop-blur-xl shadow-2xl">
            <div className="inline-block bg-gradient-to-r from-[#b45309] to-[#f97316] text-white font-semibold px-8 py-3 rounded-full text-sm mb-8 shadow-xl">
              Últimas unidades com pagamento na entrega
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.1]">
              Você pode continuar adiando… <br/>
              <span className="text-primary text-gradient-gold">ou começar hoje.</span>
            </h2>
            <p className="text-2xl text-gray-300 mb-10 font-light">
              Se cuidar é uma escolha. E toda escolha começa com uma decisão.
            </p>
            
            <div className="mt-12 space-y-6">
              <ScrollLink to="order-form-container" smooth={true} duration={500}>
                <button className="w-full md:w-auto px-12 py-6 bg-primary text-white font-bold text-2xl rounded-full shadow-[0_0_40px_rgba(255,165,0,0.4)] hover:scale-105 transition-all uppercase tracking-widest border border-primary-foreground/20">
                  RECEBER EM CASA E PAGAR NA ENTREGA
                </button>
              </ScrollLink>
            </div>
          </div>
          
          <div id="order-form-container">
            <OrderForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Perguntas Frequentes</h2>
          <FAQ />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800 mb-16 md:mb-0">
        <div className="container-custom grid md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-bold text-xl mb-4">Havana PRO+</h3>
            <p className="mb-4 max-w-xs">
              Tecnologia avançada para o cuidado capilar masculino. Recuperando a autoestima, fio a fio.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><ScrollLink to="order-section" className="hover:text-primary cursor-pointer">Comprar Agora</ScrollLink></li>
              <li><a href="#" className="hover:text-primary">Rastrear Pedido</a></li>
              <li><a href="#" className="hover:text-primary text-xs">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-primary text-xs">Termos de Uso</a></li>
            </ul>
          </div>
          
          <div>
          </div>
        </div>
        <div className="container-custom mt-12 pt-8 border-t border-gray-800 text-center text-[10px] leading-relaxed">
          <p className="mb-2">Este produto é cosmético. Resultados variam. As informações não substituem orientação profissional.</p>
          <p>&copy; {new Date().getFullYear()} Havana Comercio Ltda. Todos os direitos reservados.</p>
          <p className="mt-2 text-gray-600">Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Depois que você sair do Facebook, a responsabilidade não é deles e sim do nosso site.</p>
        </div>
      </footer>
    </div>
  );
}
