import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Info, Leaf, ShieldCheck, Zap } from "lucide-react";
import productBottle from "@assets/1_1770946932779.png";

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    name: string;
    description: string;
    quantity: number;
    price: number;
  } | null;
}

export function QuickViewModal({ isOpen, onClose, product }: QuickViewModalProps) {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-none rounded-2xl">
        <div className="grid md:grid-cols-2">
          <div className="bg-gray-50 p-8 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
             <div className="flex items-center justify-center relative z-10">
                {Array.from({ length: product.quantity }).map((_, i) => (
                  <img 
                    key={i}
                    src={productBottle} 
                    alt={`Frasco ${i + 1}`} 
                    className="h-40 md:h-48 w-auto object-contain" 
                    style={{ 
                      marginLeft: i === 0 ? 0 : '-40px',
                      zIndex: 10 - i,
                      filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))'
                    }}
                  />
                ))}
             </div>
          </div>
          
          <div className="p-6 flex flex-col h-full bg-white">
            <DialogHeader className="mb-4">
              <DialogTitle className="text-2xl font-bold text-gray-900">{product.name}</DialogTitle>
              <DialogDescription className="text-primary font-bold text-lg">
                R$ {product.price}
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="benefits" className="flex-1">
              <TabsList className="grid w-full grid-cols-2 mb-4 bg-gray-100/50">
                <TabsTrigger value="benefits" className="text-xs font-bold uppercase tracking-wider">Benefícios</TabsTrigger>
                <TabsTrigger value="details" className="text-xs font-bold uppercase tracking-wider">Detalhes</TabsTrigger>
              </TabsList>
              
              <TabsContent value="benefits" className="space-y-3 mt-0">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-sm text-gray-600">Fortalece os fios desde a raiz</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-sm text-gray-600">Estimula o crescimento natural</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-sm text-gray-600">Aumenta a densidade capilar</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-sm text-gray-600">Fórmula 100% natural e segura</p>
                </div>
              </TabsContent>
              
              <TabsContent value="details" className="space-y-4 mt-0">
                <div className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-primary" />
                  <span className="text-sm text-gray-600 font-medium italic">Ingredientes Premium</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-primary" />
                  <span className="text-sm text-gray-600 font-medium italic">Absorção Rápida</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <span className="text-sm text-gray-600 font-medium italic">Testado Dermatologicamente</span>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 pt-6 border-t border-gray-100">
               <div className="flex items-center gap-2 text-green-600 font-bold text-xs uppercase tracking-wider">
                  <Info className="w-4 h-4" />
                  Pague somente na entrega
               </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}