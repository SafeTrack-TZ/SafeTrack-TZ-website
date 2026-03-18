import { Fuel, Route, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";

const ProblemStatement = () => {
  const { t } = useLanguage();

  const problems = [
    { icon: Fuel, title: t("problem.fuel.title"), description: t("problem.fuel.desc") },
    { icon: Route, title: t("problem.route.title"), description: t("problem.route.desc") },
    { icon: EyeOff, title: t("problem.visibility.title"), description: t("problem.visibility.desc") },
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("problem.tag")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("problem.title")}</h2>
          </div>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {problems.map((p, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <Card className="border-none shadow-lg bg-card h-full">
                <CardContent className="pt-8 pb-6 px-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-5">
                    <p.icon className="w-7 h-7 text-destructive" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;
