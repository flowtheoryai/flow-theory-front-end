import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, ExternalLink, RotateCcw, UserRound, Zap, Users } from "lucide-react";
import eenLogo from "@/assets/een-logo.png";
import { CaseStudyTemplate, CornerTicks, type CaseStudyData } from "@/components/case-study/CaseStudyTemplate";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { ARVYX_SHOTS, ARVYX_URL } from "@/lib/work";
import { cn } from "@/lib/utils";

/*
 * Hero: a new seller lead lands in the CRM, the workflow runs an ARVYX report with nobody touching it,
 * the numbers are written back onto the contact, and matched cash buyers get the deal.
 * Figures are an illustrative example, not a real property.
 */
const pipeline = [
  { icon: UserRound, t: "Lead enters the CRM", d: "123 Oak St, a new seller contact" },
  { icon: Zap, t: "ARVYX report runs", d: "Property lookup, 10 best comps, valuation" },
  { icon: Check, t: "Numbers on the contact", d: "ARV, rehab and max offer written back" },
  { icon: Users, t: "Buyers matched", d: "Cash buyers by area, price and type" },
];

const fields = [
  { k: "ARVYX ARV", v: "$312,000" },
  { k: "ARVYX Est. Rehab", v: "$42,600" },
  { k: "ARVYX Max Offer (Wholesale)", v: "$160,800" },
  { k: "ARVYX Last Run", v: "Today" },
];

const HeroVisual = () => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 4 : 0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce) return;
    setStep(0);
    const ids = [1, 2, 3, 4].map((s) => setTimeout(() => setStep(s), s * 1100));
    const loop = setTimeout(() => setRun((r) => r + 1), 9000);
    return () => { ids.forEach(clearTimeout); clearTimeout(loop); };
  }, [run, reduce]);

  return (
    <div className="relative border border-border/60 bg-background/60 backdrop-blur-sm p-5 sm:p-7">
      <CornerTicks />
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
        <ol className="sm:col-span-6 space-y-2">
          {pipeline.map((p, i) => {
            const on = step > i;
            const Icon = p.icon;
            return (
              <li key={p.t} className={cn("relative flex gap-3 border p-3 transition-colors duration-500", on ? "border-primary/40 bg-primary/[0.06]" : "border-border/50 bg-card/30")}>
                <span className={cn("w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors duration-500", on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">{p.t}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.d}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="sm:col-span-6 border border-border/50 bg-background/80 p-4">
          <div className="flex items-center gap-3 pb-3 border-b border-border/50">
            <span className="w-9 h-9 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-xs font-semibold text-primary">JS</span>
            <div>
              <p className="text-sm font-semibold">Seller contact</p>
              <p className="text-xs text-muted-foreground">123 Oak St</p>
            </div>
          </div>
          <dl className="mt-3 space-y-2">
            {fields.map((f, i) => (
              <div key={f.k} className="flex justify-between gap-3 text-xs">
                <dt className="text-muted-foreground">{f.k}</dt>
                <AnimatePresence mode="wait">
                  {step >= 3 ? (
                    <motion.dd key={`v-${run}`} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="font-semibold text-foreground">
                      {f.v}
                    </motion.dd>
                  ) : (
                    <motion.dd key={`e-${run}`} className="text-muted-foreground/50">empty</motion.dd>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </dl>
          <AnimatePresence>
            {step >= 4 && (
              <motion.div key={`b-${run}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 border-t border-border/50 pt-3">
                <p className="text-xs font-semibold text-primary">Deal sent to 12 matched cash buyers</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">No one opens a spreadsheet. The workflow does it all.</p>
        <button onClick={() => setRun((r) => r + 1)} className="inline-flex items-center gap-2 text-sm text-primary shrink-0" aria-label="Replay">
          <RotateCcw className="h-4 w-4" /> Replay
        </button>
      </div>
    </div>
  );
};

/* Real ARVYX screenshots, one tab per part of the product. */
const shots = [
  { k: "report", label: "Property report", img: ARVYX_SHOTS.report, d: "Owner, property facts and the after-repair value with its confidence score, from one address." },
  { k: "arv", label: "ARV and comps", img: ARVYX_SHOTS.arv, d: "Each comparable sale adjusted to match the property, with the value range, the comps on a map and a full breakdown." },
  { k: "calc", label: "Deal calculators", img: ARVYX_SHOTS.calc, d: "Wholesale, flip and BRRRR numbers, with the max offer to the seller and the price to the buyer." },
  { k: "tracker", label: "Deal tracker", img: ARVYX_SHOTS.tracker, d: "Every deal on one board, from offer to sold." },
  { k: "market", label: "Marketplace", img: ARVYX_SHOTS.market, d: "An off-market deal marketplace with filters, where investors list and find deals." },
  { k: "reports", label: "Saved reports", img: ARVYX_SHOTS.reports, d: "Every report run, with its deal stage." },
  { k: "extension", label: "Chrome extension", img: ARVYX_SHOTS.extension, d: "A value estimate and max offer on any listing, right in the browser." },
];

const Showcase = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const [i, setI] = useState(0);
  const s = shots[i];
  return (
    <section className="py-20 sm:py-28 relative section-6 overflow-hidden">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-10">
            <div className="lg:col-span-6" style={staggerStyle(0, isVisible)}>
              <h2 className="text-heading font-serif">
                Inside <span className="text-gradient">ARVYX</span>
              </h2>
              <div className="accent-bar mt-6" />
            </div>
            <div className="lg:col-span-6 self-end space-y-4" style={staggerStyle(1, isVisible)}>
              <p className="text-subheading">
                The property analysis platform we designed and built for Empower Estates Network. One address in, the whole deal out. Every number comes from fixed rules, never from AI guesswork.
              </p>
              <a href={ARVYX_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mono text-xs text-primary">
                Visit arvyx.ai <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-6" role="tablist" style={staggerStyle(2, isVisible)}>
            {shots.map((x, j) => (
              <button
                key={x.k}
                role="tab"
                aria-selected={i === j}
                onClick={() => setI(j)}
                className={cn(
                  "px-4 py-2.5 text-sm font-semibold border rounded-sm transition-all duration-300",
                  i === j ? "bg-primary/10 border-primary/30 text-primary" : "bg-card/30 border-border/30 text-muted-foreground hover:border-primary/20 hover:text-foreground",
                )}
              >
                {x.label}
              </button>
            ))}
          </div>
          <div className="relative border border-border/40 bg-[#0b0f14] p-3 sm:p-5" style={staggerStyle(3, isVisible)}>
            <CornerTicks />
            <AnimatePresence mode="wait">
              <motion.figure key={s.k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="flex flex-col items-center">
                <img src={s.img} alt={s.d} className={cn("w-auto rounded-sm", s.k === "extension" ? "max-h-[520px]" : "max-h-[560px] max-w-full")} loading="lazy" />
                <figcaption className="text-sm text-white/70 mt-4 text-center max-w-2xl">{s.d}</figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const data: CaseStudyData = {
  slug: "empower-estates-network",
  company: "Empower Estates Network",
  seoTitle: "Empower Estates Network Case Study: ARVYX and a CRM That Runs the Deal",
  seoDescription: "How we built ARVYX, a property analysis platform, for Empower Estates Network, connected it to GoHighLevel, and automated seller deduplication, buyer outreach and hot lead alerts.",
  logo: <img src={eenLogo} alt="Empower Estates Network" className="h-16 w-auto rounded-sm" />,
  sector: "Real estate wholesaling",
  headline: (
    <>
      From a new lead to a <span className="text-gradient">priced deal</span>, automatically
    </>
  ),
  intro:
    "Empower Estates Network is a fast-growing real estate wholesaler. We designed and built ARVYX, its property analysis platform, connected it straight into the CRM, and automated the work around every deal: seller calls, buyer outreach and lead alerts.",
  heroVisual: <HeroVisual />,
  heroCaption: "The \"Run ARVYX report\" workflow action in GoHighLevel. Example figures.",
  stats: [
    { to: 0, label: "duplicate seller calls, down to near zero" },
    { to: 5, prefix: "3 to ", suffix: "x", label: "faster buyer outreach" },
    { to: 10, label: "best comparable sales behind every valuation" },
    { to: 3, label: "deal calculators: wholesale, flip and BRRRR" },
  ],
  challengeTitle: "Speed and reputation, both at risk",
  challengeIntro: "In wholesaling, the team that prices a deal first and calls the seller once wins. Growth was putting both at risk.",
  challenges: [
    { t: "Pricing a deal took hours", d: "Every lead meant pulling records, finding comps and running numbers by hand before anyone could make an offer." },
    { t: "Fragmented seller data", d: "Several contact records were often tied to one property, so different reps called the same seller and frustrated leads." },
    { t: "Slow buyer outreach", d: "Once a property went under contract, buyers were contacted by hand from spreadsheets, and the deal sat cold." },
    { t: "No real-time view", d: "Founders often heard about hot leads hours or days after first contact." },
  ],
  solutionsTitle: "A platform, connected to the CRM",
  solutionsIntro: "We built ARVYX first, then wired it and a set of automations into the CRM the team already works in. Select a system to see how it works.",
  solutions: [
    {
      name: "ARVYX property analysis",
      metric: "One address",
      metricLabel: "in, the whole deal out",
      desc: "Enter an address and ARVYX pulls the public record, finds the 10 most similar recent sales, adjusts each one to match the property and returns an after-repair value with a range and a confidence score.",
      flow: ["An address is entered", "Comps found, filtered, ranked and adjusted", "ARV, confidence, max offer and a PDF report"],
    },
    {
      name: "ARVYX inside GoHighLevel",
      metric: "Zero tab switching",
      metricLabel: "reports run from the contact",
      desc: "ARVYX is a HighLevel Marketplace app. Reps open it from the CRM menu, pick a contact, run the report on that property and save the ARV, rehab estimate and max offer back onto the contact with a note.",
      flow: ["Rep opens ARVYX inside the CRM", "Picks a contact and runs the report", "Numbers and a note saved on the contact"],
    },
    {
      name: "Hands-free report action",
      metric: "Automatic",
      metricLabel: "the moment a lead arrives",
      desc: "A \"Run ARVYX report\" workflow action runs the whole report with no screen at all. A tag or a new contact triggers it, and the numbers appear on the contact a few minutes later, ready for the next workflow step.",
      flow: ["A new lead enters the CRM", "The workflow runs the full ARVYX report", "ARV and max offer land on the contact"],
    },
    {
      name: "Cash buyer matching",
      metric: "3 to 5x faster",
      metricLabel: "buyer outreach",
      desc: "Cash buyers are matched on their areas, price range and property types. The moment a property goes under contract, matched buyers get the deal within minutes.",
      flow: ["Property moves to Under Contract", "Buyers matched on area, price and type", "Deal sent to every matched buyer"],
    },
    {
      name: "Seller deduplication",
      metric: "Near zero",
      metricLabel: "duplicate seller calls",
      desc: "Every contact record tied to a property address is found, and duplicates are scrubbed from all active dialer queues as soon as a lead enters the system.",
      flow: ["A new lead enters the CRM", "All records for that address merged", "One rep, one conversation"],
    },
    {
      name: "Hot lead alerts",
      metric: "Instant",
      metricLabel: "alerts to the founders",
      desc: "Whenever a rep generates a high-intent lead, the founders get an instant alert, so they can coach and step in while it matters.",
      flow: ["A rep logs a hot lead", "Founders alerted instantly", "Real-time coaching and follow-up"],
    },
  ],
  showcase: <Showcase />,
  resultsTitle: "A disciplined, faster deal machine",
  resultsIntro: "The team prices deals in minutes inside the CRM it already uses, calls each seller once and gets buyers on a deal while it is hot.",
  results: [
    { big: "Minutes", d: "to price a deal, inside the CRM" },
    { big: "Near zero", d: "duplicate seller calls" },
    { big: "3 to 5x faster", d: "buyer outreach, with disposition delays cut an estimated 60 to 75%" },
    { big: "Instant", d: "alerts on every high-intent lead" },
  ],
  beforeAfter: [
    { label: "Pricing a deal", before: "Hours of records, comps and spreadsheets", after: "A full ARVYX report the moment the lead lands" },
    { label: "Seller calls", before: "Several reps calling the same seller", after: "One property, one conversation" },
    { label: "Buyer outreach", before: "Manual spreadsheets, hours per deal", after: "Matched buyers contacted within minutes" },
  ],
  closingTitle: "Custom software, built to run your business",
  closing: "ARVYX grew from one firm's workflow into a full product, with plans, a deal marketplace and a Chrome extension. If your team needs software that fits how it actually works, let's talk.",
};

const EenCaseStudy = () => <CaseStudyTemplate data={data} />;
export default EenCaseStudy;
