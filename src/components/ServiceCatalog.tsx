import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";

export const CATEGORIES = [
  { key: "strategy", items: ["audit", "roadmap", "governance", "leadership"], href: "/services/ai-transformation" },
  { key: "automation", items: ["frontdesk", "workflows", "documents", "clientcomms"], href: "/services/ai-agents" },
  { key: "systems", items: ["crm", "integration", "reporting", "data"], href: "/services/ai-agents" },
  { key: "ai", items: ["managed", "assistants", "askdata", "training"], href: "/services/ai-agents" },
  { key: "software", items: ["custom", "features", "saas", "modernization"], href: "/services/ai-engineering" },
  { key: "support", items: ["maintenance", "improvement", "handover"], href: null },
] as const;

const MODELS = ["project", "audit", "partnership"] as const;

export const ServiceCatalog = () => {
  const { t } = useTranslation();
  const { ref: headRef, isVisible: headVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.05 });
  const { ref: modelRef, isVisible: modelVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="services" className="py-24 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div ref={headRef} className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
            <h2 className="lg:col-span-7 text-heading font-serif" style={staggerStyle(0, headVisible)}>
              {t("catalog.titleA")}
              <br />
              <span className="text-gradient italic font-light">{t("catalog.titleB")}</span>
            </h2>
            <p className="lg:col-span-5 text-body text-muted-foreground" style={staggerStyle(1, headVisible)}>
              {t("catalog.intro")}
            </p>
          </div>

          <div ref={gridRef} className="grid md:grid-cols-2 xl:grid-cols-3 border-t border-l border-foreground/15">
            {CATEGORIES.map((cat, i) => (
              <article
                key={cat.key}
                id={`svc-${cat.key}`}
                className="scroll-mt-24 border-b border-r border-foreground/15 p-7 sm:p-9 flex flex-col bg-card/20"
                style={staggerStyle(i, gridVisible, { distance: 16 })}
              >
                <span className="text-mono text-primary text-xs mb-5">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl tracking-tight mb-2">{t(`catalog.cats.${cat.key}.title`)}</h3>
                <p className="text-sm text-muted-foreground mb-6">{t(`catalog.cats.${cat.key}.desc`)}</p>
                <ul className="space-y-4 border-t border-foreground/10 pt-6 flex-1">
                  {cat.items.map((item) => (
                    <li key={item}>
                      <p className="text-sm font-medium text-foreground">{t(`catalog.cats.${cat.key}.items.${item}.name`)}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed mt-0.5">
                        {t(`catalog.cats.${cat.key}.items.${item}.desc`)}
                      </p>
                    </li>
                  ))}
                </ul>
                {cat.href && (
                  <Link to={cat.href} className="group mt-7 inline-flex items-center gap-2 text-mono text-xs text-primary">
                    {t("catalog.learnMore")}
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </article>
            ))}
          </div>

          <div ref={modelRef} className="mt-20">
            <h3 className="font-display text-3xl tracking-tight mb-8" style={staggerStyle(0, modelVisible)}>
              {t("catalog.modelsTitle")}
            </h3>
            <div className="grid md:grid-cols-3 gap-px bg-foreground/15 border border-foreground/15">
              {MODELS.map((m, i) => (
                <div key={m} className="bg-background p-7 sm:p-8" style={staggerStyle(1 + i, modelVisible, { distance: 16 })}>
                  <p className="font-medium text-foreground mb-2">{t(`catalog.models.${m}.name`)}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(`catalog.models.${m}.desc`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};

export default ServiceCatalog;
