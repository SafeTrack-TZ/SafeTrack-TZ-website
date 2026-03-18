import { Check, Bike } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";

const Pricing = () => {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("pricing.tag")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("pricing.title")}</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">{t("pricing.subtitle")}</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <ScrollReveal delay={0.1}>
            <Card className="border-2 border-secondary/30 shadow-lg h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-secondary" />
              <CardHeader className="text-center pb-2">
                <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">{t("pricing.oneTime")}</p>
                <CardTitle className="text-xl text-card-foreground">{t("pricing.installation")}</CardTitle>
              </CardHeader>
              <CardContent className="text-center pt-4">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{t("pricing.installPrice")}</span>
                  <span className="text-muted-foreground text-sm block mt-1">{t("pricing.perVehicle")}</span>
                </div>
                <ul className="space-y-3 text-left mb-8">
                  {[t("pricing.install1"), t("pricing.install2"), t("pricing.install3"), t("pricing.install4")].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <a href="#contact">{t("pricing.getStarted")}</a>
                </Button>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Card className="border-2 border-primary/30 shadow-lg h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
              <CardHeader className="text-center pb-2">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{t("pricing.monthly")}</p>
                <CardTitle className="text-xl text-card-foreground">{t("pricing.subscription")}</CardTitle>
              </CardHeader>
              <CardContent className="text-center pt-4">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{t("pricing.subPrice")}</span>
                  <span className="text-muted-foreground text-sm block mt-1">{t("pricing.perVehicleMonth")}</span>
                </div>
                <ul className="space-y-3 text-left mb-8">
                  {[t("pricing.sub1"), t("pricing.sub2"), t("pricing.sub3"), t("pricing.sub4")].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <a href="#contact">{t("pricing.requestQuote")}</a>
                </Button>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.3}>
          <p className="text-center text-muted-foreground text-sm mt-8">
            {t("pricing.freeNote")} <span className="font-semibold text-secondary">{t("pricing.freeHighlight")}</span> {t("pricing.freeNote2")}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="mt-10 text-center bg-card border border-border rounded-xl p-6 max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Bike className="w-5 h-5 text-secondary" />
              <p className="font-semibold text-foreground">{t("pricing.motorcycleTitle")}</p>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {t("pricing.motorcycleDesc")} <span className="font-semibold text-secondary">{t("pricing.motorcyclePrice")}</span> {t("pricing.motorcycleDesc2")}
            </p>
            <Button asChild variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
              <Link to="/motorcycle-tracking">{t("pricing.motorcycleLink")}</Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Pricing;
