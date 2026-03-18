import { Wrench, MapPin, BarChart3 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";

const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    { icon: Wrench, step: "01", title: t("how.step1.title"), description: t("how.step1.desc") },
    { icon: MapPin, step: "02", title: t("how.step2.title"), description: t("how.step2.desc") },
    { icon: BarChart3, step: "03", title: t("how.step3.title"), description: t("how.step3.desc") },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("how.tag")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("how.title")}</h2>
          </div>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <ScrollReveal key={i} delay={i * 0.2}>
              <div className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-secondary/40 to-transparent" />
                )}
                <div className="w-20 h-20 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5 relative">
                  <s.icon className="w-9 h-9 text-secondary" />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
