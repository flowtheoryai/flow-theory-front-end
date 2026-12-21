import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { ARVYX_SHOTS, ARVYX_URL, CASE_STUDIES } from "@/lib/work";

const SLIDES = ["report", "arv", "calc", "tracker", "market", "reports", "extension"] as const;

const ArvyxCarousel = () => {
  const { t } = useTranslation();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = SLIDES.length;
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 4500);
    return () => window.clearInterval(id);
  }, [paused, n]);
  const go = (d: number) => setI((v) => (v + d + n) % n);
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative aspect-[16/10] overflow-hidden border border-foreground/15 bg-[#0b0d10] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
        {SLIDES.map((s, k) => (
          <img
            key={s}
            src={ARVYX_SHOTS[s]}
            alt={t(`work.arvyx.alt.${s}`)}
            loading={k === 0 ? "eager" : "lazy"}
            aria-hidden={k !== i}
            className={`absolute inset-0 w-full h-full object-contain p-3 transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <button onClick={() => go(-1)} aria-label="Previous screenshot" className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white hover:bg-black/70 transition-colors">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button onClick={() => go(1)} aria-label="Next screenshot" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white hover:bg-black/70 transition-colors">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-6">
        <p className="text-sm text-muted-foreground min-h-[2.5rem]" aria-live="polite">{t(`work.arvyx.alt.${SLIDES[i]}`)}</p>
        <div className="flex gap-2 pt-1.5 shrink-0">
          {SLIDES.map((s, k) => (
            <button
              key={s}
              onClick={() => setI(k)}
              aria-label={`Show screenshot ${k + 1}`}
              className={`h-1.5 transition-all ${k === i ? "w-6 bg-primary" : "w-1.5 bg-foreground/25 hover:bg-foreground/50"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ArvyxFeature = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const built = ["b1", "b2", "b3", "b4"];
  return (
    <div ref={ref} className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div className="lg:col-span-5" style={staggerStyle(0, isVisible)}>
        <p className="text-mono text-xs text-muted-foreground mb-4">{t("work.arvyx.kicker")}</p>
        <h3 className="font-display text-4xl sm:text-5xl tracking-tight mb-4">ARVYX</h3>
        <p className="text-lead text-foreground/90 mb-4">{t("work.arvyx.tagline")}</p>
        <p className="text-body text-muted-foreground mb-6">{t("work.arvyx.body")}</p>
        <ul className="space-y-2.5 mb-8">
          {built.map((b) => (
            <li key={b} className="flex gap-3 text-sm text-foreground/85">
              <span className="mt-2 h-px w-4 shrink-0 bg-primary" />
              {t(`work.arvyx.${b}`)}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-6">
          <a href={ARVYX_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-mono text-xs text-primary">
            {t("work.visit")} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      <div className="lg:col-span-7" style={staggerStyle(1, isVisible, { distance: 30 })}>
        <ArvyxCarousel />
      </div>
    </div>
  );
};

export const CaseStudyCards = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  return (
    <div ref={ref} className="grid md:grid-cols-3 gap-6">
      {CASE_STUDIES.map((c, i) => (
        <Link key={c.key} to={c.href} className="group border border-foreground/15 bg-card/30 flex flex-col" style={staggerStyle(i, isVisible, { distance: 16 })}>
          <div className="aspect-video overflow-hidden bg-muted">
            <img src={c.cover} alt={t(`work.cases.${c.key}.name`)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          </div>
          <div className="p-6 flex flex-col flex-1">
            <p className="font-display text-xl tracking-tight mb-1">{t(`work.cases.${c.key}.name`)}</p>
            <p className="text-sm text-primary mb-3">{t(`work.cases.${c.key}.result`)}</p>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">{t(`work.cases.${c.key}.desc`)}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-mono text-xs text-primary">
              {t("work.readCase")} <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export const SelectedWork = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  return (
    <section id="work" className="py-24 sm:py-32 relative section-2">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div ref={ref} className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
            <h2 className="lg:col-span-7 text-heading font-serif" style={staggerStyle(0, isVisible)}>
              {t("work.titleA")}
              <br />
              <span className="text-gradient italic font-light">{t("work.titleB")}</span>
            </h2>
            <p className="lg:col-span-5 text-body text-muted-foreground" style={staggerStyle(1, isVisible)}>{t("work.intro")}</p>
          </div>
          <ArvyxFeature />
          <div className="mt-20">
            <CaseStudyCards />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};

export default SelectedWork;
