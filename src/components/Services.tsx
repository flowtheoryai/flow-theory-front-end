import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { useEffect, useRef } from "react";

import { useTranslation } from "react-i18next";


const serviceDefs = [
  { key: "audits" },
  { key: "agents" },
  { key: "workflows" },
  { key: "integrations" },
  { key: "managedAI" },
  { key: "reporting" },
  { key: "training" },
  { key: "development" },
] as const;


const ServicesBelt = ({
  gridRef,
  gridVisible,
}: {
  gridRef: React.RefObject<HTMLDivElement>;
  gridVisible: boolean;
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  // Triple the list so the loop never visibly seams
  const belt = [...serviceDefs, ...serviceDefs, ...serviceDefs];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;
    let pos = 0;
    const speed = 1.1;
    let lastTs = performance.now();

    const tick = (ts: number) => {
      const delta = ts - lastTs;
      lastTs = ts;
      pos += speed * (delta / 16.67);
      const oneSet = track.scrollWidth / 3;
      if (pos >= oneSet) pos -= oneSet;
      track.style.transform = `translate3d(${-pos}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={gridRef}
      className="mt-16 sm:mt-20 -mx-4 sm:-mx-6 lg:-mx-8"
      style={staggerStyle(0, gridVisible, { distance: 20 })}
    >
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-10 md:w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 md:w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          ref={trackRef}
          className="flex gap-5 md:gap-6 will-change-transform py-8"
          style={{ width: "max-content" }}
        >
          {belt.map((service, i) => {
            const idx = (i % serviceDefs.length) + 1;
            const title = t(`services.items.${service.key}.title`);
            return (
              <article
                key={`${service.key}-${i}`}
                className="group relative w-[340px] sm:w-[380px] md:w-[420px] h-[440px] md:h-[480px] shrink-0 overflow-hidden border border-border/60 bg-background text-foreground hover:border-primary transition-colors duration-500"
              >
                <span className="pointer-events-none absolute -top-6 -right-3 font-display text-[180px] md:text-[220px] leading-none tracking-tighter select-none text-foreground/[0.04]">
                  {String(idx).padStart(2, "0")}
                </span>

                <span className="absolute top-0 left-0 h-[2px] w-full bg-primary" />
                <span className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

                <div className="relative h-full p-8 md:p-10 flex flex-col">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-mono text-[10px] tracking-widest text-primary">{String(idx).padStart(2, "0")}</span>
                    <span className="text-mono text-[10px] tracking-widest text-foreground/40">
                      / {t(`services.items.${service.key}.kicker`)}
                    </span>
                  </div>

                  <h4 className="font-display text-3xl md:text-4xl tracking-tight leading-[1.05] mb-4">
                    {title}
                  </h4>
                  <p className="text-sm leading-relaxed mb-6 text-muted-foreground">
                    {t(`services.items.${service.key}.description`)}
                  </p>

                  <ul className="mt-auto space-y-2 border-t border-border/60 pt-4">
                    {(["h1", "h2", "h3"] as const).map((h) => (
                      <li key={h} className="flex items-center gap-3 text-xs text-foreground/75">
                        <span className="h-px w-5 bg-primary" />
                        {t(`services.items.${service.key}.${h}`)}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const Services = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: saasRef, isVisible: saasVisible } = useScrollReveal();
  const { t } = useTranslation();

  return (
    <section id="services" className="py-24 sm:py-32 relative overflow-hidden section-5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-screen-2xl mx-auto">
          {/* Editorial header - matches site pattern */}
          <div ref={headerRef} className="mb-12 max-w-4xl">
            <span
              className="text-mono text-primary/70 block mb-6"
              style={staggerStyle(0, headerVisible)}
            >
              {t("services.eyebrow")}
            </span>
            <h2 className="text-heading" style={staggerStyle(1, headerVisible)}>
              {t("services.titleA")}<br />
              <span className="text-gradient">{t("services.titleB")}</span>
            </h2>
            <div className="accent-bar mt-6" style={staggerStyle(2, headerVisible)} />
          </div>

          {/* Sticky split - list on left, live highlight panel on right */}
          <ServicesBelt gridRef={gridRef} gridVisible={gridVisible} />

          {/* Custom SaaS - featured block */}
          <div
            ref={saasRef}
            className="group relative mt-16 sm:mt-20 border border-border/60 overflow-hidden bg-background"
            style={staggerStyle(0, saasVisible, { distance: 20 })}
          >
            <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent transition-transform duration-700 ease-out" />
            <span className="pointer-events-none absolute top-0 left-0 h-px bg-primary w-0 group-hover:w-full transition-[width] duration-700 ease-out" />

            <div className="relative p-8 md:p-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-mono text-xs text-primary">{t("services.featured")}</span>
                  <span className="h-px w-10 bg-primary/50" />
                </div>
                <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4 tracking-tight">
                  {t("services.saasTitle")}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {t("services.saasDescription")}
                </p>
              </div>
              <Button asChild size="lg" className="gap-2 rounded-none uppercase text-xs tracking-wider px-6 py-5 self-start lg:self-end shrink-0 group/btn">
                <Link to="/contact">
                  {t("services.saasCta")}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};

