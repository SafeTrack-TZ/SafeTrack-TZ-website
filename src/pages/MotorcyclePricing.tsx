import { useEffect } from "react";
import { Check, ArrowLeft, Shield, MapPin, Bell, Fuel, Phone, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/landing/ScrollReveal";
import FAQ from "@/components/landing/FAQ";
import motorcycleImg from "@/assets/motorcycle.webp";
import tricycleImg from "@/assets/tricycle.webp";
import Footer from "@/components/landing/Footer";
import WhatsAppButton from "@/components/landing/WhatsAppButton";
import { useTheme } from "next-themes";
import { Sun, Moon, Globe } from "lucide-react";
import logo from "@/assets/logo2.png";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const MotorcyclePricing = () => {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const vehicles = [
    { name: t("moto.bodaboda"), image: motorcycleImg, alt: "Motorcycle with GPS tracking" },
    { name: t("moto.bajaji"), image: tricycleImg, alt: "Tricycle bajaji with GPS tracking" },
  ];

  const features = [
    { icon: MapPin, title: t("moto.feat1.title"), desc: t("moto.feat1.desc") },
    { icon: Bell, title: t("moto.feat2.title"), desc: t("moto.feat2.desc") },
    { icon: Shield, title: t("moto.feat3.title"), desc: t("moto.feat3.desc") },
    { icon: Fuel, title: t("moto.feat4.title"), desc: t("moto.feat4.desc") },
  ];

  const testimonials = [
    { name: t("moto.t1.name"), role: t("moto.t1.role"), quote: t("moto.t1.quote") },
    { name: t("moto.t2.name"), role: t("moto.t2.role"), quote: t("moto.t2.quote") },
    { name: t("moto.t3.name"), role: t("moto.t3.role"), quote: t("moto.t3.quote") },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Contact Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-[hsl(220,60%,14%)] text-[hsl(174,62%,70%)] text-xs py-1.5">
        <div className="container mx-auto px-4 flex items-center justify-center gap-6">
          <a href="tel:+255789467724" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
            <Phone className="w-3 h-3" />
            +255 789 467 724
          </a>
          <a href="mailto:safetracktz@gmail.com" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
            <Mail className="w-3 h-3" />
            safetracktz@gmail.com
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="fixed top-7 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-border/20">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <a href="/" className="flex items-center gap-2">
            <img src={logo} alt="SafeTrack TZ" className="h-20 w-auto" />
          </a>
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-secondary hover:bg-transparent">
              <a href="/">
                <ArrowLeft className="w-4 h-4 mr-1" />
                {t("moto.backHome")}
              </a>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-sm font-medium text-primary-foreground/80 hover:text-secondary transition-colors">
                  <Globe size={16} />
                  <span className="uppercase">{language}</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[140px]">
                <DropdownMenuItem onClick={() => setLanguage("en")} className="cursor-pointer">
                  🇬🇧 {t("lang.en")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("sw")} className="cursor-pointer">
                  🇹🇿 {t("lang.sw")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full text-primary-foreground/80 hover:text-secondary transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-36 pb-16 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("moto.specialOffer")}</p>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("moto.heroTitle")}</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{t("moto.heroDesc")}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Vehicle Showcase */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {vehicles.map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden text-center">
                  <div className="bg-muted/30 p-6 flex items-center justify-center h-64">
                    <img src={v.image} alt={v.alt} className="max-h-52 w-auto object-contain" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-card-foreground">{v.name}</h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("moto.pricingTag")}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("moto.pricingTitle")}</h2>
              <p className="text-muted-foreground mt-3 max-w-xl mx-auto">{t("moto.pricingDesc")}</p>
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
                    {[t("moto.install1"), t("moto.install2"), t("moto.install3"), t("moto.install4")].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    <a href="/#contact">{t("pricing.getStarted")}</a>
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
                    <span className="text-4xl font-bold text-foreground">TSH 15,000</span>
                    <span className="text-muted-foreground text-sm block mt-1">{t("pricing.perVehicleMonth")}</span>
                  </div>
                  <ul className="space-y-3 text-left mb-8">
                    {[t("moto.sub1"), t("moto.sub2"), t("moto.sub3"), t("moto.sub4")].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <a href="/#contact">{t("pricing.requestQuote")}</a>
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
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground">{t("moto.whyTrack")}</h2>
              <p className="text-muted-foreground mt-3 max-w-lg mx-auto">{t("moto.whyTrackDesc")}</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-card border border-border rounded-xl p-6 text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <f.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-2">{t("moto.testimonials")}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("moto.testimonialTitle")}</h2>
              <p className="text-muted-foreground mt-3 max-w-lg mx-auto">{t("moto.testimonialDesc")}</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((te, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <div className="bg-card border border-border rounded-xl p-6 h-full flex flex-col">
                  <div className="flex-1">
                    <svg className="w-8 h-8 text-secondary/40 mb-3" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{te.quote}</p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="font-semibold text-card-foreground text-sm">{te.name}</p>
                    <p className="text-xs text-muted-foreground">{te.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{t("moto.ctaTitle")}</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">{t("moto.ctaDesc")}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <a href="/#contact">{t("moto.ctaContact")}</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="/">{t("moto.ctaServices")}</a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default MotorcyclePricing;
