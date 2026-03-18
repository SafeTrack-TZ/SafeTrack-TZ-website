import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Send, Phone, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import emailjs from "@emailjs/browser";
import { useLanguage } from "@/i18n/LanguageContext";

const ContactForm = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      await emailjs.send(
        "service_dfvgjtw",
        "template_xbhta0t",
        {
          name: form.name,
          email: form.email,
          whatsapp: form.whatsapp,
          date: new Date().toLocaleString(),
        },
        "LikYiOb-vJP0odDbJ"
      );

      toast({
        title: t("contact.successTitle"),
        description: t("contact.successDesc"),
      });

      setForm({ name: "", email: "", whatsapp: "" });
    } catch (err) {
      toast({
        title: t("contact.errorTitle"),
        description: t("contact.errorDesc"),
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <ScrollReveal>
            <div>
              <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("contact.tag")}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t("contact.title")}</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">{t("contact.desc")}</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-foreground">
                  <Mail className="w-5 h-5 text-secondary" />
                  <span className="text-sm">{t("contact.email")}</span>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span className="text-sm">{t("contact.phone")}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl shadow-xl p-8 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">{t("contact.nameLabel")}</Label>
                <Input id="name" placeholder={t("contact.namePlaceholder")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t("contact.emailLabel")}</Label>
                <Input id="email" type="email" placeholder={t("contact.emailPlaceholder")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp">{t("contact.whatsappLabel")}</Label>
                <Input id="whatsapp" placeholder={t("contact.whatsappPlaceholder")} value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} required />
              </div>
              <Button type="submit" disabled={sending} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12">
                {sending ? t("contact.sending") : t("contact.submit")}
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
