import { useMutation } from "@tanstack/react-query";
import { api, type InsertOrder } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateOrder() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertOrder) => {
      const res = await fetch(api.orders.create.path, {
        method: api.orders.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Erro ao criar pedido");
      }
      
      return api.orders.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Pedido Recebido! 🎉",
        description: "Entraremos em contato em breve para confirmar o envio.",
        variant: "default",
        className: "bg-green-600 text-white border-none"
      });
    },
    onError: (error) => {
      toast({
        title: "Erro no pedido",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
