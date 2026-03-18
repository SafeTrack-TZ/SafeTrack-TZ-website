import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const WHATSAPP_NUMBER = "255789467724";

const WhatsAppButton = () => {
  const { t } = useLanguage();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("whatsapp.message"))}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
    >
      <MessageCircle className="w-7 h-7 fill-white stroke-white" />
      <span className="absolute right-full mr-3 whitespace-nowrap bg-foreground text-background text-sm font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md">
        +255 789 467 724
      </span>
    </a>
  );
};

export default WhatsAppButton;
