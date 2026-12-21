import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Process } from "@/components/Process";
import { Button } from "@/components/ui/button";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { STRATEGY_CALL_URL, LEAD_TEST_PATH } from "@/lib/links";

const CONFIG = {
  realEstate: { path: "/real-estate", items: ["speed", "missed", "past", "paperwork"] },
  law: { path: "/law-firms", items: ["intake", "updates", "documents", "noshows"] },
} as const;

type Props = { industry: keyof typeof CONFIG };

const IndustryPage = ({ industry }: Props) => {
  const { t } = useTranslation();
  const cfg = CONFIG[industry];
  const k = `industryPage.${industry}`;
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: promRef, isVisible: promVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <SiteLayout>
      <SEO title={t(`${k}.seoTitle`)} description={t(`${k}.seoDesc`)} canonicalUrl={`https://www.flowtheoryai.com${cfg.path}`} />

      <section className="pt-14 pb-20 sm:pb-28 relative overflow-hidden">
        <div ref={heroRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-screen-2xl mx-auto">
            <Breadcrumbs items={[{ label: t(`${k}.crumb`) }]} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              <div className="lg:col-span-7" style={staggerStyle(0, heroVisible)}>
                <h1 className="text-display font-serif">{t(`${k}.title`)}</h1>
                <div className="accent-bar mt-6" />
              </div>
              <div className="lg:col-span-5 space-y-5" style={staggerStyle(1, heroVisible)}>
                <p className="text-lead text-foreground/90">{t(`${k}.lead1`)}</p>
                <p className="text-body text-muted-foreground">{t(`${k}.lead2`)}</p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg" className="group rounded-none text-mono uppercase px-8 py-6">
                    <a href={STRATEGY_CALL_URL} target="_blank" rel="noopener noreferrer">
                      {t("common.bookStrategyCall")}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-none text-mono uppercase px-8 py-6">
                    <Link to={LEAD_TEST_PATH}>{t("industryPage.testCta")}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 relative section-2">
        <div ref={gridRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <h2 className="text-heading font-serif mb-12 max-w-3xl" style={staggerStyle(0, gridVisible)}>
              {t(`${k}.gridTitle`)}
            </h2>
            <div className="grid sm:grid-cols-2 border-t border-l border-foreground/15">
              {cfg.items.map((item, i) => (
                <article
                  key={item}
                  className="border-b border-r border-foreground/15 p-7 sm:p-9 flex flex-col gap-5 bg-card/30"
                  style={staggerStyle(1 + i, gridVisible, { distance: 16 })}
                >
                  <div className="flex items-center justify-between">
                    <span className="h-px w-6 bg-primary" />
                    <span className="text-mono text-muted-foreground/60">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-display text-2xl tracking-tight">{t(`${k}.items.${item}.title`)}</h3>
                  <div>
                    <span className="text-mono text-muted-foreground block mb-1">{t("slips.slipsLabel")}</span>
                    <p className="text-foreground/85 leading-relaxed">{t(`${k}.items.${item}.problem`)}</p>
                  </div>
                  <div className="mt-auto pt-4 border-t border-foreground/10">
                    <span className="text-mono text-primary/80 block mb-1">{t("slips.fixLabel")}</span>
                    <p className="text-muted-foreground leading-relaxed">{t(`${k}.items.${item}.fix`)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 relative">
        <div ref={promRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto grid md:grid-cols-3 gap-px bg-foreground/15 border border-foreground/15">
            {["p1", "p2", "p3"].map((p, i) => (
              <div key={p} className="bg-background p-7 sm:p-9" style={staggerStyle(i, promVisible, { distance: 16 })}>
                <h3 className="font-display text-xl tracking-tight mb-3">{t(`industryPage.promises.${p}.title`)}</h3>
                <p className="text-muted-foreground leading-relaxed">{t(`industryPage.promises.${p}.body`)}</p>
                {p === "p1" && <p className="text-xs text-muted-foreground/70 mt-3">{t("industryPage.promises.p1.fine")}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />
    </SiteLayout>
  );
};

export default IndustryPage;
