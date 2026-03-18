import { CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import fleetMonitoring from "@/assets/fleet-monitoring.webp";

const SolutionOverview = () => {
  const { t } = useLanguage();

  const points = [
    t("solution.point1"),
    t("solution.point2"),
    t("solution.point3"),
    t("solution.point4"),
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <ScrollReveal>
            <div>
              <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("solution.tag")}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t("solution.title")}</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">{t("solution.desc")}</p>
              <ul className="space-y-4">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="rounded-2xl overflow-hidden shadow-2xl relative">
              <img src={fleetMonitoring} alt="Fleet monitoring dashboard showing real-time GPS vehicle tracking system" className="w-full h-full object-cover rounded-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent rounded-2xl" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default SolutionOverview;
