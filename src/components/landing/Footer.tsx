import { Linkedin, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo2.png";
import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t("nav.services"), href: "#features" },
    { label: t("nav.howItWorks"), href: "#how-it-works" },
    { label: t("nav.industries"), href: "#industries" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  const serviceLinks = [
    { label: t("nav.pricing"), href: "#pricing" },
    { label: "Motorcycle Tracking", href: "/motorcycle-tracking" },
  ];

  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-10">
          <div>
            <img src={logo} alt="SafeTrack TZ" className="h-20 w-auto mb-3" />
            <p className="text-sm text-primary-foreground/60 leading-relaxed">{t("footer.desc")}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary-foreground mb-3">{t("footer.quickLinks")}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-primary-foreground/60 hover:text-secondary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary-foreground mb-3">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") ? (
                    <Link to={link.href} className="text-sm text-primary-foreground/60 hover:text-secondary transition-colors">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="text-sm text-primary-foreground/60 hover:text-secondary transition-colors">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary-foreground mb-3">{t("footer.contact")}</h4>
            <p className="text-sm text-primary-foreground/60">Email: {t("contact.email")}</p>
            <p className="text-sm text-primary-foreground/60">Phone: {t("contact.phone")}</p>
            <p className="text-sm text-primary-foreground/60 mt-2">Arusha, Tanzania</p>
            <div className="flex items-center gap-3 mt-4">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary/20 transition-colors">
                  <Icon className="w-4 h-4 text-primary-foreground/70" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="text-xs text-primary-foreground/40">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
