import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertOrderSchema, type InsertOrder } from "@shared/schema";
import { useCreateOrder } from "@/hooks/use-orders";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lock, Package, Truck, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QuickViewModal } from "./QuickViewModal";

import productBottle from "@assets/1_1770946932779.png";

export function OrderForm() {
  const { mutate, isPending, isSuccess } = useCreateOrder();
  const [selectedPack, setSelectedPack] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  
  const form = useForm<InsertOrder>({
    resolver: zodResolver(insertOrderSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      quantity: 1,
    },
  });

  const packs = [
    {
      quantity: 1,
      name: "Kit Experimentação",
      description: "1 unidade",
      price: 119,
      oldPrice: 147,
      savings: "Você economiza R$ 28",
      checkoutLink: "https://app.coinzz.com.br/checkout/1-unidade-bskab-0",
      badge: null,
      perUnit: null,
    },
    {
      quantity: 2,
      name: "Kit Tratamento",
      description: "2 unidades",
      price: 197,
      oldPrice: 238,
      savings: "Economize R$ 41",
      checkoutLink: "https://app.coinzz.com.br/checkout/2-unidades-ahsgf-0",
      badge: "MAIS ESCOLHIDO",
      perUnit: "R$ 99 por frasco",
    },
    {
      quantity: 3,
      name: "Kit Tratamento Completo",
      description: "3 unidades",
      price: 259,
      oldPrice: 357,
      savings: "Economize R$ 98",
      checkoutLink: "https://app.coinzz.com.br/checkout/3-unidades-jdp3t-0",
      badge: "MELHOR CUSTO-BENEFÍCIO",
      perUnit: "Apenas R$ 86 por frasco",
    },
  ];

  function onSubmit(data: InsertOrder) {
    const selected = packs.find(p => p.quantity === selectedPack);
    if (selected) {
      window.location.href = selected.checkoutLink;
    }
  }

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto"
      >
        <Card className="bg-green-50 border-green-200 shadow-xl overflow-hidden">
          <CardContent className="pt-10 pb-10 flex flex-col items-center text-center p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-green-800 mb-4">Pedido Confirmado!</h3>
            <p className="text-green-700 max-w-md mx-auto text-lg mb-6">
              Obrigado pela confiança. Nossa equipe entrará em contato pelo WhatsApp para confirmar o envio.
            </p>
            <div className="bg-white p-4 rounded-lg border border-green-100 w-full max-w-sm">
              <p className="font-semibold text-gray-700">O que acontece agora?</p>
              <ul className="text-left text-sm text-gray-600 mt-2 space-y-2">
                <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-green-500" /> Preparamos seu pacote</li>
                <li className="flex items-center gap-2"><Package className="w-4 h-4 text-green-500" /> Enviamos o código de rastreio</li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <rect width="20" height="12" x="2" y="6" rx="2" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M6 12h.01M18 12h.01" />
                  </svg>
                  Você paga somente na entrega
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-12">
      {/* Package Selection */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-center mb-10">Escolha o seu Kit</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packs.map((pack) => (
            <a 
              key={pack.quantity}
              href={pack.checkoutLink}
              onClick={() => {
                setSelectedPack(pack.quantity); 
                form.setValue("quantity", pack.quantity); 
              }}
              className={`group cursor-pointer transition-all duration-300 relative bg-white p-6 rounded-2xl border-2 flex flex-col items-center text-center gap-4 no-underline ${selectedPack === pack.quantity ? 'border-primary ring-2 ring-primary/20 bg-orange-50/30 shadow-lg' : 'border-gray-200 hover:border-primary/20 hover:shadow-md'}`}
            >
              {pack.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider z-20 shadow-md whitespace-nowrap">
                  {pack.badge}
                </div>
              )}
              
              <div className="h-32 flex items-center justify-center relative w-full mt-2 pointer-events-none">
                <div className="flex items-center justify-center relative h-full">
                  {Array.from({ length: pack.quantity }).map((_, i) => (
                    <img 
                      key={i}
                      src={productBottle} 
                      alt={`Frasco ${i + 1}`} 
                      className="h-24 md:h-28 w-auto object-contain transition-transform group-hover:scale-105" 
                      style={{ 
                        marginLeft: i === 0 ? 0 : '-35px',
                        zIndex: 10 - i,
                        filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-1 w-full pointer-events-none">
                <h4 className="font-bold text-lg text-gray-900 leading-tight">{pack.name}</h4>
                <p className="text-xs text-gray-500">{pack.description}</p>
              </div>

              <div className="space-y-1 w-full border-t border-gray-100 pt-4 pointer-events-none">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 line-through">R$ {pack.oldPrice}</span>
                  <span className="text-3xl font-extrabold text-primary">R$ {pack.price}</span>
                </div>
                {pack.perUnit && <p className="text-[10px] font-bold text-gray-700 bg-gray-100 py-1 rounded-md">{pack.perUnit}</p>}
                <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">{pack.savings}</p>
              </div>

              <div className="w-full space-y-2">
                <span 
                  className={`w-full flex items-center justify-center font-bold uppercase text-[10px] tracking-widest h-12 rounded-xl transition-all ${selectedPack === pack.quantity ? 'bg-primary text-white shadow-primary/30' : 'bg-gray-800 text-white hover:bg-gray-900'}`}
                >
                  RECEBER EM CASA E PAGAR NA ENTREGA
                </span>
                <p className="text-[9px] text-gray-400 italic">Você paga somente quando receber.</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <QuickViewModal 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
        product={quickViewProduct} 
      />
    </div>
  );
}

function BanknoteIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  );
}
