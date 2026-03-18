import { TrendingDown, Fuel, Eye } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";

const Benefits = () => {
  const { t } = useLanguage();

  const benefits = [
    { icon: Fuel, metric: t("benefits.fuel.metric"), label: t("benefits.fuel.label"), description: t("benefits.fuel.desc") },
    { icon: TrendingDown, metric: t("benefits.trips.metric"), label: t("benefits.trips.label"), description: t("benefits.trips.desc") },
    { icon: Eye, metric: t("benefits.visibility.metric"), label: t("benefits.visibility.label"), description: t("benefits.visibility.desc") },
  ];

  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("benefits.tag")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">{t("benefits.title")}</h2>
          </div>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-secondary/15 flex items-center justify-center mx-auto mb-5">
                  <b.icon className="w-8 h-8 text-secondary" />
                </div>
                <p className="text-3xl font-bold text-secondary mb-1">{b.metric}</p>
                <p className="text-lg font-semibold text-primary-foreground mb-2">{b.label}</p>
                <p className="text-sm text-primary-foreground/60">{b.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
