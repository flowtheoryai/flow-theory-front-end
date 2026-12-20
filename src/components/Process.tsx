import { Button } from "@/components/ui/button";
import { ArrowRight, PhoneCall, Wrench, ShieldCheck } from "lucide-react";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { useTranslation } from "react-i18next";
import { STRATEGY_CALL_URL } from "@/lib/links";

const steps = [
  { key: "call", icon: PhoneCall },
  { key: "build", icon: Wrench },
  { key: "keep", icon: ShieldCheck },
] as const;

export const Process = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const { t } = useTranslation();

  return (
    <section id="how-it-works" className="py-24 sm:py-32 relative overflow-hidden section-5">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-14 max-w-3xl">
            <span className="text-mono text-primary/70 block mb-6" style={staggerStyle(0, isVisible)}>
              {t("process.eyebrow")}
            </span>
            <h2 className="text-heading" style={staggerStyle(1, isVisible)}>
              {t("process.titleA")}<br />
              <span className="text-gradient">{t("process.titleB")}</span>
            </h2>
            <div className="accent-bar mt-6" style={staggerStyle(2, isVisible)} />
          </div>

          <ol className="grid md:grid-cols-3 gap-px bg-foreground/15 border border-foreground/15">
            {steps.map(({ key, icon: Icon }, i) => (
              <li key={key} className="bg-background p-7 sm:p-9 flex flex-col gap-5" style={staggerStyle(3 + i, isVisible, { distance: 20 })}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 border border-primary/50 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-mono text-muted-foreground">{t("process.stepLabel")} {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-2xl tracking-tight">{t(`process.steps.${key}.title`)}</h3>
                <p className="text-muted-foreground leading-relaxed">{t(`process.steps.${key}.body`)}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5" style={staggerStyle(6, isVisible)}>
            <Button asChild size="lg" className="group rounded-none font-medium tracking-wide px-8 py-6 text-sm uppercase">
              <a href={STRATEGY_CALL_URL} target="_blank" rel="noopener noreferrer">
                {t("common.bookStrategyCall")}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <span className="text-sm text-muted-foreground">{t("process.ctaNote")}</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};
