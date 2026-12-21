import { Link } from "react-router-dom";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { useTranslation } from "react-i18next";

const items = [
  { key: "realEstate" },
  { key: "homeServices" },
  { key: "propertyMgmt" },
  { key: "law" },
  { key: "insurance" },
  { key: "accounting" },
  { key: "agencies" },
  { key: "services" },
] as const;

const INDUSTRY_LINKS: Record<string, string> = { realEstate: "/real-estate", law: "/law-firms" };

export const SlipsThrough = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const { t } = useTranslation();

  return (
    <section id="industries" className="py-24 sm:py-32 relative overflow-hidden section-4">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-14 max-w-3xl">
            <h2 className="text-heading" style={staggerStyle(1, isVisible)}>
              {t("slips.titleA")}<br />
              <span className="text-gradient italic font-light">{t("slips.titleB")}</span>
            </h2>
            <div className="accent-bar mt-6" style={staggerStyle(2, isVisible)} />
            <p className="text-subheading text-muted-foreground mt-8" style={staggerStyle(3, isVisible)}>
              {t("slips.intro")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-foreground/15">
            {items.map(({ key }, i) => (
              <article
                key={key}
                className="group border-b border-r border-foreground/15 p-6 sm:p-7 flex flex-col gap-4 bg-card/30 hover:bg-primary/[0.04] transition-colors"
                style={staggerStyle(4 + (i % 4), isVisible, { distance: 16 })}
              >
                <div className="flex items-center justify-between">
                  <span className="h-px w-6 bg-primary" />
                  <span className="text-mono text-muted-foreground/60">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-xl tracking-tight text-foreground">{t(`slips.items.${key}.title`)}</h3>
                <div>
                  <span className="text-mono text-muted-foreground block mb-1">{t("slips.slipsLabel")}</span>
                  <p className="text-sm text-foreground/85 leading-relaxed">{t(`slips.items.${key}.problem`)}</p>
                </div>
                <div className="mt-auto pt-4 border-t border-foreground/10">
                  <span className="text-mono text-primary/80 block mb-1">{t("slips.fixLabel")}</span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(`slips.items.${key}.fix`)}</p>
                  {INDUSTRY_LINKS[key] && (
                    <Link to={INDUSTRY_LINKS[key]} className="inline-block mt-3 text-mono text-xs text-primary hover:underline">
                      {t("slips.learnMore")} →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground/70 mt-10" style={staggerStyle(8, isVisible)}>
            {t("slips.closing")}
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};
