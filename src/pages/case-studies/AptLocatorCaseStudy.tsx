import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Home, Receipt, UserRound, Filter } from "lucide-react";
import aptLocatorLogo from "@/assets/apt-locator-logo.png";
import { CaseStudyTemplate, CornerTicks, Toggle, type CaseStudyData } from "@/components/case-study/CaseStudyTemplate";
import { cn } from "@/lib/utils";

const steps = [
  { icon: Filter, label: "Qualify the lead" },
  { icon: Home, label: "Match apartments" },
  { icon: Receipt, label: "Send the invoice" },
];

const units = [
  { name: "2 bed, Uptown", fit: "98% match" },
  { name: "2 bed, Midtown", fit: "95% match" },
  { name: "1 bed + den, East", fit: "91% match" },
];

const HeroVisual = () => {
  const [mode, setMode] = useState<"manual" | "auto">("auto");
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const auto = mode === "auto";

  useEffect(() => {
    setStep(reduce ? 3 : 0);
    if (reduce) return;
    const ms = auto ? 700 : 1600;
    const id = setInterval(() => setStep((s) => (s >= 5 ? 0 : s + 1)), ms);
    return () => clearInterval(id);
  }, [mode, auto, reduce]);

  const done = Math.min(step, 3);

  return (
    <div className="relative border border-border/60 bg-background/60 backdrop-blur-sm p-5 sm:p-7">
      <CornerTicks />
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <UserRound className="h-5 w-5 text-primary" />
          </span>
          <div>
            <p className="text-sm font-semibold">New renter lead</p>
            <p className="text-xs text-muted-foreground">2 bed, under $2,000, moving in 30 days</p>
          </div>
        </div>
        <div className="text-right">
          <AnimatePresence mode="wait">
            <motion.p key={mode} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className={cn("font-serif text-3xl tracking-tight", auto ? "text-gradient" : "text-muted-foreground")}>
              {auto ? "Seconds" : "Hours"}
            </motion.p>
          </AnimatePresence>
          <p className="text-xs text-muted-foreground">from lead to options</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {steps.map((s, i) => {
          const on = done > i;
          const Icon = s.icon;
          return (
            <div key={s.label} className={cn("relative border p-4 transition-colors duration-500", on ? "border-primary/40 bg-primary/[0.06]" : "border-border/50 bg-card/30")}>
              <Icon className={cn("h-5 w-5 mb-3 transition-colors", on ? "text-primary" : "text-muted-foreground")} />
              <p className="text-sm leading-tight">{s.label}</p>
              <p className="text-[11px] text-muted-foreground mt-1">{auto ? "Automated" : "By hand"}</p>
              {on && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </motion.span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 min-h-[132px]">
        <AnimatePresence>
          {done >= 2 &&
            units.map((u, i) => (
              <motion.div
                key={`${mode}-${u.name}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: auto ? i * 0.08 : i * 0.5, duration: 0.3 }}
                className="flex items-center justify-between border border-border/50 bg-background/80 px-4 py-2.5"
              >
                <span className="text-sm">{u.name}</span>
                <span className="text-xs font-semibold text-primary">{u.fit}</span>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Toggle id="apt-hero" value={mode} onChange={(v) => setMode(v as typeof mode)} options={[{ v: "manual", label: "Before" }, { v: "auto", label: "After" }]} />
        <p className="text-sm text-muted-foreground flex-1 min-w-[200px]">
          {auto ? "Only qualified leads reach the team, with matched units ready to send." : "Every lead vetted, researched and invoiced by hand."}
        </p>
      </div>
    </div>
  );
};

const data: CaseStudyData = {
  slug: "apt-locator",
  company: "APT Locator",
  seoTitle: "APT Locator Case Study: $120K a Year and 55 Hours a Week Saved",
  seoDescription: "How one of the largest apartment locating companies in the U.S. automated lead qualification, apartment matching and invoicing, saving up to $120K a year.",
  logo: <img src={aptLocatorLogo} alt="APT Locator" className="h-20 w-auto" />,
  sector: "Apartment locating, United States",
  headline: (
    <>
      APT Locator saved up to <span className="text-gradient whitespace-nowrap pr-[0.12em]">$120K</span> a year
    </>
  ),
  intro:
    "APT Locator is one of the largest apartment locating companies in the U.S. As it grew, lead vetting, apartment research and invoicing were all still done by hand. We turned those three jobs into one automated pipeline.",
  heroVisual: <HeroVisual />,
  heroCaption: "Lead qualification, apartment matching and invoicing, before and after.",
  stats: [
    { to: 120, prefix: "$", suffix: "K", label: "a year in savings, at the top of a $72K to $120K range" },
    { to: 55, prefix: "~", suffix: " hrs", label: "of team time reclaimed every week" },
    { to: 3, label: "manual workflows replaced end to end" },
  ],
  challengeTitle: "Growth outpaced the process",
  challengeIntro: "Three bottlenecks were draining the team's time and the company's margins.",
  challenges: [
    { t: "Manual lead qualification", d: "Inside sales associates spent their day vetting leads by hand, which slowed the whole sales funnel." },
    { t: "The research trap", d: "Finding the right unit for a client meant hours of searching and cross-referencing for every single lead." },
    { t: "Revenue friction", d: "Invoicing was slow, manual and error-prone, which delayed when revenue actually came in." },
  ],
  solutionsTitle: "Three systems, one pipeline",
  solutionsIntro: "Each one removes a manual step, so the team spends its time closing deals. Select a system to see how it works.",
  solutions: [
    {
      name: "AI lead qualification",
      metric: "High intent only",
      metricLabel: "leads reaching the team",
      desc: "We redesigned the inside sales workflow so qualification happens automatically, and only the highest-intent clients reach a person.",
      flow: ["A new renter lead comes in", "AI checks fit, budget and timing", "Qualified leads go straight to an associate"],
    },
    {
      name: "Apartment suggestion bot",
      metric: "Hours to seconds",
      metricLabel: "per client search",
      desc: "A custom AI bot matches each client's preferences to available units instantly, replacing hours of manual research.",
      flow: ["Client preferences captured", "Matched against available units", "Ranked options ready to send"],
    },
    {
      name: "Automated invoicing",
      metric: "Same day",
      metricLabel: "from closed deal to invoice",
      desc: "An end-to-end invoicing pipeline sends the invoice as soon as a deal is finalized, with far fewer errors.",
      flow: ["Deal marked as closed", "Invoice built from the deal record", "Sent and tracked automatically"],
    },
  ],
  resultsTitle: "The results",
  resultsIntro: "The impact showed up straight away, across the whole organization.",
  results: [
    { big: "$72K to $120K", d: "in annual cost savings" },
    { big: "~55 hrs a week", d: "of time reclaimed" },
    { big: "Hours to seconds", d: "to research apartments for a client" },
    { big: "Much faster", d: "response times for every new lead" },
  ],
  beforeAfter: [
    { label: "Lead handling", before: "Every lead vetted by hand", after: "Only high-intent leads reach the team" },
    { label: "Apartment research", before: "Hours of searching per client", after: "Matched options in seconds" },
    { label: "Billing", before: "Slow, manual, error-prone invoices", after: "Invoices out the moment a deal closes" },
  ],
  closingTitle: "More volume, same team",
  closing: "APT Locator showed that handling more volume doesn't take more staff, it takes better systems. If your team is buried in research or admin, we can find where the time goes.",
};

const AptLocatorCaseStudy = () => <CaseStudyTemplate data={data} />;
export default AptLocatorCaseStudy;
