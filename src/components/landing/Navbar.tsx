import { useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/i18n/LanguageContext";
import logo from "@/assets/logo2.png";
import { Button } from "@/components/ui/button";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { label: t("nav.services"), href: "#features" },
    { label: t("nav.howItWorks"), href: "#how-it-works" },
    { label: t("nav.industries"), href: "#industries" },
    { label: t("nav.pricing"), href: "#pricing" },
    { label: t("nav.faq"), href: "#faq" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-border/20">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="SafeTrack TZ" className="h-20 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-primary-foreground/80 hover:text-secondary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <a href="#contact">{t("nav.requestDemo")}</a>
          </Button>

          {/* Language Switcher */}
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
            onClick={toggleTheme}
            className="p-2 rounded-full text-primary-foreground/80 hover:text-secondary transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          {/* Mobile Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 rounded-full text-primary-foreground/80 hover:text-secondary transition-colors">
                <Globe size={20} />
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
            onClick={toggleTheme}
            className="p-2 rounded-full text-primary-foreground/80 hover:text-secondary transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="text-primary-foreground" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-primary border-t border-border/20 px-4 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-primary-foreground/80 hover:text-secondary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" className="w-full mt-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <a href="#contact" onClick={() => setOpen(false)}>{t("nav.requestDemo")}</a>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
