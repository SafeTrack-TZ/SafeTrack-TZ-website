import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const ScrollToTop = () => {
  const [opacity, setOpacity] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      if (scrollY <= heroHeight) {
        setVisible(false);
        setOpacity(0);
      } else {
        setVisible(true);
        const progress = Math.min((scrollY - heroHeight) / (maxScroll - heroHeight), 1);
        setOpacity(0.3 + progress * 0.7);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      style={{ opacity: visible ? opacity : 0 }}
      className={`fixed bottom-6 left-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-secondary-foreground border border-secondary/50 shadow-lg hover:shadow-xl transition-all duration-500 ease-in-out hover:!opacity-100 ${
        visible ? "translate-y-0 pointer-events-auto" : "translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="h-4 w-4 text-secondary-foreground" />
    </button>
  );
};

export default ScrollToTop;
