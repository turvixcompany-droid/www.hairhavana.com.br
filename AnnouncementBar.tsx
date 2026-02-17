import { Truck, ShieldCheck, Banknote } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-black text-white py-3 px-4 text-xs sm:text-sm font-medium sticky top-0 z-50 shadow-md">
      <div className="container-custom flex justify-center items-center gap-4 sm:gap-8 flex-wrap">
        <span className="flex items-center gap-1.5 text-yellow-400">
          <Banknote className="w-4 h-4" />
          PAGUE SÓ NA ENTREGA
        </span>
        <span className="hidden sm:flex items-center gap-1.5 text-gray-300">
          <Truck className="w-4 h-4" />
          Entrega Rápida
        </span>
        <span className="hidden sm:flex items-center gap-1.5 text-gray-300">
          <ShieldCheck className="w-4 h-4" />
          Compra 100% Segura
        </span>
      </div>
    </div>
  );
}
