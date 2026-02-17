import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona o pagamento na entrega?",
    answer: "É muito simples e seguro. Você faz o pedido aqui no site preenchendo seus dados. Nós enviamos o produto pelos Correios. Quando o carteiro chegar na sua casa, você realiza o pagamento diretamente para ele.",
  },
  {
    question: "Qual o prazo de entrega?",
    answer: "O prazo médio é de 5 a 12 dias úteis, dependendo da sua região. Logo após o envio, você receberá um código de rastreio para acompanhar seu pedido.",
  },
  {
    question: "Como devo usar o Tônico Havana PRO+?",
    answer: "Aplique diretamente no couro cabeludo limpo e seco (ou levemente úmido). Massageie suavemente com as pontas dos dedos por 2 a 3 minutos para ativar a circulação. Não enxágue. Recomenda-se o uso diário, preferencialmente à noite.",
  },
  {
    question: "Tem contraindicação?",
    answer: "O Havana PRO+ é formulado com ingredientes seguros. No entanto, gestantes, lactantes e pessoas com doenças graves no couro cabeludo devem consultar um médico antes do uso.",
  },
  {
    question: "Os resultados são garantidos?",
    answer: "Os resultados podem variar de pessoa para pessoa, pois cada organismo reage de uma forma. A constância no uso é fundamental para observar os benefícios de fortalecimento e aparência mais densa dos fios.",
  }
];

export function FAQ() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <Accordion type="single" collapsible className="w-full space-y-4">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border rounded-xl px-4 bg-white shadow-sm">
            <AccordionTrigger className="text-left font-semibold text-gray-800 hover:text-primary hover:no-underline py-4 text-lg">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 leading-relaxed pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
