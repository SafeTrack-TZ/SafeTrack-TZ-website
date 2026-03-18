import { Truck, Bus, Car, HardHat } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";

const Industries = () => {
  const { t } = useLanguage();

  const industries = [
    { icon: Truck, title: t("industries.logistics.title"), tagline: t("industries.logistics.desc") },
    { icon: Bus, title: t("industries.transport.title"), tagline: t("industries.transport.desc") },
    { icon: HardHat, title: t("industries.construction.title"), tagline: t("industries.construction.desc") },
    { icon: Car, title: t("industries.corporate.title"), tagline: t("industries.corporate.desc") },
  ];

  return (
    <section id="industries" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("industries.tag")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("industries.title")}</h2>
          </div>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {industries.map((ind, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <Card className="border-none shadow-md hover:shadow-xl transition-shadow bg-card text-center group h-full">
                <CardContent className="pt-8 pb-6 px-6">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-secondary/20 transition-colors">
                    <ind.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">{ind.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ind.tagline}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
