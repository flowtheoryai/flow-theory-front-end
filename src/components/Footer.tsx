import { Link } from "react-router-dom";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import logo from "@/assets/flow-theory-logo.png";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { useTranslation } from "react-i18next";

const social = [
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/107525980" },
  { name: "Twitter", icon: Twitter, href: "https://x.com/flowtheoryai" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/flowtheoryai/" },
];

interface FooterProps {
  onContactClick: () => void;
}

export const Footer = ({ onContactClick }: FooterProps) => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const { t } = useTranslation();

  return (
    <footer className="relative border-t border-border/20 section-9">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div style={staggerStyle(0, isVisible)}>
              <img src={logo} alt="Flow Theory AI" className="h-10 w-auto mb-4 opacity-70" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("footer.tagline")}
              </p>
            </div>

            <div style={staggerStyle(1, isVisible)}>
              <h4 className="text-mono text-foreground mb-4">{t("footer.navigate")}</h4>
              <nav className="flex flex-col gap-2">
                <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("common.home")}</Link>
                <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.services")}</Link>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.about")}</Link>
                <Link to="/case-studies" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.caseStudies")}</Link>
                <Link to="/real-estate" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("industryPage.realEstate.crumb")}</Link>
                <Link to="/law-firms" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("industryPage.law.crumb")}</Link>
                <Link to="/demo" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("tryIt.demoCta")}</Link>
                <Link to="/hours-calculator" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("tryIt.calcCta")}</Link>
                <Link to="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.blog")}</Link>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.contact")}</Link>
              </nav>
            </div>

            <div style={staggerStyle(2, isVisible)}>
              <h4 className="text-mono text-foreground mb-4">{t("footer.connect")}</h4>
              <div className="flex gap-4">
                {social.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-border/30 hover:border-primary/30 text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
                    aria-label={item.name}
                  >
                    <item.icon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={staggerStyle(3, isVisible)}>
            <p className="text-xs text-muted-foreground">{t("footer.copyright")}</p>
            <p className="text-xs text-muted-foreground/50 italic">{t("footer.built")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
