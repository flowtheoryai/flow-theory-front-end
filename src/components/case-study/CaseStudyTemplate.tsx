import { ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useInView, useReducedMotion, animate } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

/* Shared layout for the interactive client case study pages. */

export const CornerTicks = () => (
  <>
    <span className="absolute top-0 left-0 w-3 h-px bg-primary" />
    <span className="absolute top-0 left-0 w-px h-3 bg-primary" />
    <span className="absolute top-0 right-0 w-3 h-px bg-primary" />
    <span className="absolute top-0 right-0 w-px h-3 bg-primary" />
    <span className="absolute bottom-0 left-0 w-3 h-px bg-primary" />
    <span className="absolute bottom-0 left-0 w-px h-3 bg-primary" />
    <span className="absolute bottom-0 right-0 w-3 h-px bg-primary" />
    <span className="absolute bottom-0 right-0 w-px h-3 bg-primary" />
  </>
);

/* Counts up from zero the first time it scrolls into view. */
export const CountUp = ({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
};

/* A small two-option switch with a sliding pill, used by the hero visuals and the before/after block. */
export const Toggle = <T extends string>({
  options,
  value,
  onChange,
  id,
}: {
  options: { v: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  id: string;
}) => (
  <div className="inline-flex border border-border/40 rounded-sm p-1 bg-card/30">
    {options.map((o) => (
      <button
        key={o.v}
        onClick={() => onChange(o.v)}
        aria-pressed={value === o.v}
        className={cn(
          "relative px-5 py-2.5 text-sm font-semibold rounded-sm transition-colors duration-300",
          value === o.v ? "text-primary" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {value === o.v && (
          <motion.span layoutId={`pill-${id}`} className="absolute inset-0 bg-primary/10 border border-primary/30 rounded-sm" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
        )}
        <span className="relative">{o.label}</span>
      </button>
    ))}
  </div>
);

export interface CaseStat {
  to: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface CaseSolution {
  /* Optional group label shown on the card, such as "The SaaS" or "Operations". */
  tag?: string;
  name: string;
  metric: string;
  metricLabel: string;
  desc: string;
  flow: [string, string, string];
}

export interface CaseStudyData {
  slug: string;
  company: string;
  seoTitle: string;
  seoDescription: string;
  logo: ReactNode;
  sector: string;
  headline: ReactNode;
  intro: string;
  heroVisual: ReactNode;
  heroCaption: string;
  stats: CaseStat[];
  challengeTitle: string;
  challengeIntro: string;
  challenges: { t: string; d: string }[];
  solutionsTitle: string;
  solutionsIntro: string;
  solutions: CaseSolution[];
  /* Optional extra section after the solutions, such as product screenshots. */
  showcase?: ReactNode;
  resultsTitle: string;
  resultsIntro: string;
  results: { big: string; d: string }[];
  beforeAfter: { label: string; before: string; after: string }[];
  quote?: { text: string; by: string };
  closingTitle: string;
  closing: string;
}

export const CaseStudyTemplate = ({ data }: { data: CaseStudyData }) => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: chRef, isVisible: chVisible } = useScrollReveal({ threshold: 0.15 });
  const { ref: solRef, isVisible: solVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: resRef, isVisible: resVisible } = useScrollReveal({ threshold: 0.15 });
  const { ref: gainRef, isVisible: gainVisible } = useScrollReveal({ threshold: 0.15 });
  const { ref: endRef, isVisible: endVisible } = useScrollReveal({ threshold: 0.2 });
  const [sel, setSel] = useState(0);
  const [after, setAfter] = useState<"b" | "a">("a");
  const current = data.solutions[sel];

  return (
    <SiteLayout hideCTA>
      <SEO title={data.seoTitle} description={data.seoDescription} canonicalUrl={`https://www.flowtheoryai.com/case-studies/${data.slug}`} />

      {/* Hero */}
      <section className="pt-14 pb-20 sm:pb-28 relative overflow-hidden">
        <div ref={heroRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6" style={staggerStyle(0, heroVisible)}>
              <div className="flex items-center gap-5 mb-10">
                {data.logo}
                <span className="h-12 w-px bg-border" />
                <div>
                  <span className="text-mono text-muted-foreground block">Case study</span>
                  <span className="text-sm text-muted-foreground">{data.sector}</span>
                </div>
              </div>
              <h1 className="text-hero-fit font-serif">{data.headline}</h1>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-8 max-w-xl">{data.intro}</p>
            </div>
            <div className="lg:col-span-6" style={staggerStyle(1, heroVisible)}>
              {data.heroVisual}
              <p className="text-sm text-muted-foreground mt-3">{data.heroCaption}</p>
            </div>
          </div>

          <div className={cn("max-w-screen-2xl mx-auto mt-16 grid grid-cols-2 gap-px bg-border/30 border border-border/40", data.stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
            {data.stats.map((s, i) => (
              <div key={s.label} className={cn("bg-background p-6 sm:p-8", data.stats.length === 3 && i === 2 && "col-span-2 lg:col-span-1")} style={staggerStyle(i + 2, heroVisible)}>
                <div className="font-serif text-4xl sm:text-5xl tracking-tight text-gradient">
                  <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-20 sm:py-28 relative section-6">
        <div ref={chRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5" style={staggerStyle(0, chVisible)}>
              <h2 className="text-heading font-serif">{data.challengeTitle}</h2>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-6">{data.challengeIntro}</p>
            </div>
            <div className="lg:col-span-7" style={staggerStyle(1, chVisible)}>
              <ul className="divide-y divide-border/40 border-y border-border/40">
                {data.challenges.map((c, i) => (
                  <li key={c.t} className="flex gap-6 py-7" style={staggerStyle(i + 2, chVisible, { delay: 0.08 })}>
                    <span className="text-mono text-primary/60 shrink-0 pt-2">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-serif text-2xl tracking-tight mb-2">{c.t}</h3>
                      <p className="text-muted-foreground leading-relaxed">{c.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 sm:py-28 relative">
        <div ref={solRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-10 max-w-4xl" style={staggerStyle(0, solVisible)}>
              <h2 className="text-heading font-serif">{data.solutionsTitle}</h2>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-6">{data.solutionsIntro}</p>
            </div>

            <div
              className={cn(
                "grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/30 border border-border/40",
                data.solutions.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
              )}
              style={staggerStyle(1, solVisible)}
            >
              {data.solutions.map((s, i) => (
                <button
                  key={s.name}
                  onClick={() => setSel(i)}
                  aria-pressed={sel === i}
                  className={cn("relative text-left bg-background p-6 group transition-colors duration-500", sel === i ? "bg-primary/[0.06]" : "hover:bg-primary/[0.03]")}
                >
                  <span className={cn("absolute top-0 left-0 h-px bg-primary transition-all duration-500", sel === i ? "w-full" : "w-0 group-hover:w-full")} />
                  <span className="text-mono text-[10px] tracking-widest text-foreground/40 block mb-4">/ {String(i + 1).padStart(2, "0")}{s.tag ? `  ${s.tag}` : ""}</span>
                  <h3 className="font-serif text-xl tracking-tight mb-4 min-h-[3.5rem]">{s.name}</h3>
                  <div className="text-lg font-semibold text-foreground">
                    {s.metric} <span className="text-xs font-normal text-muted-foreground">{s.metricLabel}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="relative mt-px border border-border/40 bg-secondary/30 p-8 sm:p-10">
              <CornerTicks />
              <AnimatePresence mode="wait">
                <motion.div key={current.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4">
                      <h3 className="font-serif text-3xl tracking-tight">{current.name}</h3>
                      <p className="text-muted-foreground leading-relaxed mt-3">{current.desc}</p>
                      <div className="mt-6">
                        <div className="font-serif text-3xl text-gradient">{current.metric}</div>
                        <p className="text-xs text-muted-foreground">{current.metricLabel}</p>
                      </div>
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                      {current.flow.map((f, j) => (
                        <motion.div
                          key={f}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + j * 0.12, duration: 0.35 }}
                          className="relative border border-border/50 bg-background/70 p-5"
                        >
                          <span className="text-xs font-semibold text-primary block mb-2">{["Trigger", "What the system does", "Outcome"][j]}</span>
                          <p className="text-foreground/90 leading-snug">{f}</p>
                          {j < 2 && <ArrowRight className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 h-4 w-4 text-primary bg-background" />}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {data.showcase}

      {/* Results */}
      <section className="py-20 sm:py-28 relative section-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(45% 40% at 90% 20%, hsl(var(--primary) / 0.07), transparent 70%)" }} />
        <div ref={resRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-14">
              <div className="lg:col-span-6" style={staggerStyle(0, resVisible)}>
                <h2 className="text-heading font-serif">{data.resultsTitle}</h2>
                <div className="accent-bar mt-6" />
              </div>
              <p className="lg:col-span-6 text-subheading self-end" style={staggerStyle(1, resVisible)}>{data.resultsIntro}</p>
            </div>
            <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-px bg-border/30 border border-border/40", data.results.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
              {data.results.map((r, i) => (
                <div key={r.big} className="bg-background p-8" style={staggerStyle(i + 2, resVisible)}>
                  <div className="font-serif text-4xl tracking-tight text-gradient">{r.big}</div>
                  <p className="text-sm text-muted-foreground mt-2">{r.d}</p>
                </div>
              ))}
            </div>
            {data.quote && (
              <figure className="relative mt-14 max-w-4xl border-l border-primary pl-8" style={staggerStyle(6, resVisible)}>
                <Quote className="h-6 w-6 text-primary mb-4" />
                <blockquote className="font-serif text-2xl sm:text-3xl leading-snug tracking-tight">{data.quote.text}</blockquote>
                <figcaption className="text-sm text-muted-foreground mt-4">{data.quote.by}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* Before and after */}
      <section className="py-20 sm:py-28 relative">
        <div ref={gainRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-10">
              <div className="lg:col-span-6" style={staggerStyle(0, gainVisible)}>
                <h2 className="text-heading font-serif">Before and after</h2>
                <div className="accent-bar mt-6" />
              </div>
              <div className="lg:col-span-6 self-end" style={staggerStyle(1, gainVisible)}>
                <Toggle id={`ba-${data.slug}`} value={after} onChange={(v) => setAfter(v as "a" | "b")} options={[{ v: "b", label: "Before" }, { v: "a", label: `After Flow Theory AI` }]} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/30 border border-border/40">
              {data.beforeAfter.map((r, i) => (
                <div key={r.label} className={cn("p-8 transition-colors duration-500 min-h-[180px]", after === "a" ? "bg-primary/[0.05]" : "bg-background")} style={staggerStyle(i + 2, gainVisible)}>
                  <span className="text-xs font-semibold text-muted-foreground block mb-4">{r.label}</span>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={after}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className={cn("font-serif text-2xl leading-snug tracking-tight", after === "a" ? "text-foreground" : "text-muted-foreground")}
                    >
                      {after === "a" ? r.after : r.before}
                    </motion.p>
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="pb-20 sm:pb-28 relative">
        <div ref={endRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="relative border border-border/60 bg-background/50 backdrop-blur-sm p-8 sm:p-12 lg:p-16" style={staggerStyle(0, endVisible)}>
              <CornerTicks />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
                <div className="lg:col-span-7">
                  <h2 className="text-heading font-serif">{data.closingTitle}</h2>
                  <p className="text-subheading mt-6">{data.closing}</p>
                </div>
                <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
                  <Button asChild size="lg" className="group rounded-none text-mono uppercase px-8 py-6">
                    <Link to="/contact">
                      Get in touch
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-none text-mono uppercase px-8 py-6">
                    <Link to="/case-studies">More case studies</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};
