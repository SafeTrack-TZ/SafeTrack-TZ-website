import { MapPin, BarChart3, Route, Bell, Smartphone, Fuel } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";

const Features = () => {
  const { t } = useLanguage();

  const features = [
    { icon: MapPin, title: t("features.tracking.title"), description: t("features.tracking.desc") },
    { icon: Route, title: t("features.route.title"), description: t("features.route.desc") },
    { icon: BarChart3, title: t("features.driver.title"), description: t("features.driver.desc") },
    { icon: Fuel, title: t("features.fuel.title"), description: t("features.fuel.desc") },
    { icon: Smartphone, title: t("features.mobile.title"), description: t("features.mobile.desc") },
    { icon: Bell, title: t("features.alerts.title"), description: t("features.alerts.desc") },
  ];

  return (
    <section id="features" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("features.tag")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("features.title")}</h2>
          </div>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <Card className="border-none shadow-md hover:shadow-xl transition-shadow bg-card group h-full">
                <CardContent className="pt-8 pb-6 px-6">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 group-hover:bg-secondary/20 transition-colors">
                    <f.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
