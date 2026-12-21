import { STRATEGY_CALL_URL } from "@/lib/links";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { useTranslation } from "react-i18next";
import photoHakim from "@/assets/hakim.png";
import photoYassine from "@/assets/yassine.jpg";
import photoYunus from "@/assets/yunus.jpg";

export const CTABanner = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
  const { t } = useTranslation();

  return (
    <section id="cta" className="relative border-t border-border/20 overflow-hidden">
      {/* technical grid */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border) / 0.35) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border) / 0.35) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* founders, real photos */}
      <div className="hidden lg:flex absolute inset-y-0 right-0 w-1/2 items-center justify-end gap-4 pr-12 pointer-events-none select-none">
        {[photoHakim, photoYassine, photoYunus].map((src, i) => (
          <img key={i} src={src} alt="" className="w-44 h-56 object-cover border border-border/60" style={{ marginTop: i === 1 ? "4rem" : 0 }} />
        ))}
      </div>


      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 sm:py-28">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7" style={staggerStyle(0, isVisible)}>
            <span className="text-mono text-primary/70 block mb-6">{t("ctaBanner.eyebrow")}</span>
            <h2 className="text-heading font-serif">
              {t("ctaBanner.titleA")}
              <br />
              <span className="text-gradient italic font-light">{t("ctaBanner.titleB")}</span>
            </h2>
            <div className="accent-bar mt-6" />
            <p className="text-body text-muted-foreground mt-8 max-w-xl">{t("ctaBanner.lead")}</p>
            <Button
              asChild
              size="lg"
              className="group mt-10 rounded-none font-medium tracking-wide px-8 py-6 text-sm uppercase"
            >
              <a href={STRATEGY_CALL_URL} target="_blank" rel="noopener noreferrer">
                {t("common.bookStrategyCall")}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
};
