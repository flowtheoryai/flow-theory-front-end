import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";
import logoSrc from "@/assets/flow-theory-logo.png";
import { STRATEGY_CALL_URL } from "@/lib/links";
import { CATEGORIES } from "./ServiceCatalog";

interface HeaderProps {
  onContactClick: () => void;
}

export const Header = ({ onContactClick }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggle } = useTheme();
  const { t } = useTranslation();

  const navLinks = [
    {
      label: t("nav.services"),
      href: "/services",
      isRoute: true,
      mega: true,
    },
    { label: t("nav.about"), href: "/about", isRoute: true },
    { label: t("nav.caseStudies"), href: "/case-studies", isRoute: true },
    { label: t("nav.blog"), href: "/blog", isRoute: true },
    { label: t("nav.contact"), href: "/contact", isRoute: true },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (link: { href: string; isRoute?: boolean }) => {
    if (link.isRoute) {
      navigate(link.href);
    } else {
      navigate({ pathname: "/", hash: link.href });
    }

    setIsOpen(false);
  };

  const handleLogoClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={`transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-xl border-b border-foreground/15'
          : 'bg-transparent border-b border-transparent'
      }`}>
        <div className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px]">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={handleLogoClick}
              className="flex items-center gap-2 text-mono text-foreground hover:text-primary transition-colors"
              aria-label="Flow Theory AI - home"
            >
              <img
                src={logoSrc}
                alt=""
                className="h-11 md:h-12 w-auto object-contain"
              />
              <span>FLOW THEORY <span className="text-primary">AI</span></span>
            </button>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group py-5">
                  <button
                    onClick={() => handleNavClick(link)}
                    className={`text-mono transition-colors story-link ${
                      location.pathname.startsWith(link.href) && link.href !== "/" ? "text-primary" : "text-foreground/65 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </button>
                  {"mega" in link && link.mega && (
                    <div className="fixed left-0 right-0 top-14 pt-2 opacity-0 invisible -translate-y-1.5 transition-[opacity,transform,visibility] duration-200 ease-out group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:delay-75 group-has-[:focus-visible]:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0">
                      <div className="border-y border-foreground/15 bg-background backdrop-blur-xl shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
                        <div className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px] py-8">
                          <div className="grid grid-cols-3 gap-x-10 gap-y-8">
                            {CATEGORIES.map((cat) => (
                              <div key={cat.key}>
                                <button
                                  onClick={() => navigate(cat.href ?? `/services#svc-${cat.key}`)}
                                  className="text-left font-medium text-sm text-foreground hover:text-primary transition-colors"
                                >
                                  {t(`catalog.cats.${cat.key}.title`)}
                                </button>
                                <p className="text-xs text-muted-foreground mt-1 mb-3">{t(`catalog.cats.${cat.key}.desc`)}</p>
                                <ul className="space-y-1.5">
                                  {cat.items.map((item) => (
                                    <li key={item}>
                                      <button
                                        onClick={() => navigate(`/services#svc-${cat.key}`)}
                                        className="text-left text-sm text-foreground/65 hover:text-primary transition-colors"
                                      >
                                        {t(`catalog.cats.${cat.key}.items.${item}.name`)}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          <div className="mt-8 pt-5 border-t border-foreground/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                            <span className="text-mono text-xs text-muted-foreground">{t("footer.industries")}</span>
                            <button onClick={() => navigate("/real-estate")} className="text-foreground/70 hover:text-primary">{t("industryPage.realEstate.crumb")}</button>
                            <button onClick={() => navigate("/law-firms")} className="text-foreground/70 hover:text-primary">{t("industryPage.law.crumb")}</button>
                            <button onClick={() => navigate("/services")} className="ml-auto text-mono text-xs text-primary inline-flex items-center gap-2">
                              {t("catalog.allServices")} <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-1 md:gap-2">
              <LanguageSwitcher />
              <button
                onClick={toggle}
                className="p-2 text-foreground/70 hover:text-foreground transition-colors"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <Button
                asChild
                className="hidden md:inline-flex gap-2 text-mono rounded-none px-5"
                size="sm"
              >
                <a href={STRATEGY_CALL_URL} target="_blank" rel="noopener noreferrer">
                  {t("nav.bookIntro")}
                  <ArrowRight className="w-3 h-3" />
                </a>
              </Button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 text-foreground"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-b border-border/30"
        >
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.href} className="flex flex-col">
                <button
                  onClick={() => handleNavClick(link)}
                  className="px-4 py-3 text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  {link.label}
                </button>
                {"mega" in link && link.mega && (
                  <>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.key}
                        onClick={() => { navigate(`/services#svc-${cat.key}`); setIsOpen(false); }}
                        className="pl-8 pr-4 py-2 text-xs text-mono text-muted-foreground/80 hover:text-foreground transition-colors text-left"
                      >
                        {t(`catalog.cats.${cat.key}.title`)}
                      </button>
                    ))}
                    <button onClick={() => { navigate("/real-estate"); setIsOpen(false); }} className="pl-8 pr-4 py-2 text-xs text-mono text-muted-foreground/80 hover:text-foreground text-left">{t("industryPage.realEstate.crumb")}</button>
                    <button onClick={() => { navigate("/law-firms"); setIsOpen(false); }} className="pl-8 pr-4 py-2 text-xs text-mono text-muted-foreground/80 hover:text-foreground text-left">{t("industryPage.law.crumb")}</button>
                  </>
                )}
              </div>
            ))}
            <a
              href={STRATEGY_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 mx-4 px-4 py-3 text-mono text-center bg-primary text-primary-foreground"
            >
              {t("nav.bookIntro")}
            </a>
          </nav>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
};
