import { useTranslation } from "react-i18next";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArvyxFeature, CaseStudyCards } from "@/components/SelectedWork";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { ARVYX_SHOTS } from "@/lib/work";

const GALLERY = ["arv", "calc", "tracker", "market", "reports", "extension"] as const;

const WorkPage = () => {
  const { t } = useTranslation();
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: galRef, isVisible: galVisible } = useScrollReveal({ threshold: 0.05 });

  return (
    <SiteLayout>
      <SEO title={t("work.seoTitle")} description={t("work.seoDesc")} canonicalUrl="https://www.flowtheoryai.com/work" />

      <section className="pt-14 pb-16 sm:pb-20">
        <div ref={heroRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <Breadcrumbs items={[{ label: t("nav.work") }]} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <h1 className="lg:col-span-7 text-display font-serif" style={staggerStyle(0, heroVisible)}>{t("work.pageTitle")}</h1>
              <p className="lg:col-span-5 text-lead text-foreground/90" style={staggerStyle(1, heroVisible)}>{t("work.intro")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 section-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <ArvyxFeature full />
            <div ref={galRef} className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY.map((s, i) => (
                <figure key={s} style={staggerStyle(i, galVisible, { distance: 16 })}>
                  <div className="aspect-[4/3] overflow-hidden border border-foreground/15 bg-[#0b0d10]">
                    <img src={ARVYX_SHOTS[s]} alt={t(`work.arvyx.alt.${s}`)} className={`w-full h-full ${s === "extension" ? "object-contain" : "object-cover object-top"}`} loading="lazy" />
                  </div>
                  <figcaption className="text-sm text-muted-foreground mt-3">{t(`work.arvyx.alt.${s}`)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <h2 className="text-heading font-serif mb-12">{t("work.casesTitle")}</h2>
            <CaseStudyCards />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default WorkPage;
