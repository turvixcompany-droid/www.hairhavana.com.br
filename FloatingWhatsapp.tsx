export function FloatingWhatsapp() {
  const whatsappNumber = "5514998274456";
  const message = "Olá quero saber mais sobre o Havana PRO+";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[9999] transition-transform duration-300 hover:scale-110"
      aria-label="Fale conosco no WhatsApp"
    >
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
        alt="WhatsApp"
        className="w-[60px] h-[60px] bg-[#25D366] rounded-full p-3 shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
      />
    </a>
  );
}
