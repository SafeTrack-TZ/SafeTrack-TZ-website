import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";

const faqKeys = [1, 2, 3, 4, 5, 6, 7];

const FAQ = () => {
  const { t } = useLanguage();

  return (
    <section id="faq" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("faq.tag")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("faq.title")}</h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">{t("faq.subtitle")}</p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqKeys.map((i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-xl px-5">
                  <AccordionTrigger className="text-sm font-medium text-card-foreground hover:text-secondary hover:no-underline text-left">
                    {t(`faq.q${i}`)}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {t(`faq.a${i}`)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FAQ;
