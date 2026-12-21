import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import eenLogo from "@/assets/een-logo.png";
import { CaseStudyTemplate, CornerTicks, Toggle, type CaseStudyData } from "@/components/case-study/CaseStudyTemplate";

/* Three reps, three contact records, one property. Before: all three call the same seller. After: one conversation. */
const HeroVisual = () => {
  const [mode, setMode] = useState<"before" | "after">("after");
  const reduce = useReducedMotion();
  const after = mode === "after";
  const reps = [70, 160, 250];
  const accent = "hsl(var(--primary))";
  const warn = "#f4a100";
  const idle = "hsl(var(--foreground) / 0.15)";

  return (
    <div className="relative border border-border/60 bg-background/60 backdrop-blur-sm p-5 sm:p-7">
      <CornerTicks />
      <svg viewBox="0 0 560 320" className="w-full h-auto" role="img" aria-label="Three sales reps calling one seller before, and one conversation after deduplication">
        {/* reps */}
        {reps.map((y, i) => (
          <g key={y} transform={`translate(30 ${y - 26})`}>
            <rect width="110" height="52" fill="hsl(var(--card))" stroke={after && i > 0 ? idle : after ? accent : warn} style={{ transition: "stroke .4s" }} />
            <circle cx="26" cy="26" r="11" fill={after && i > 0 ? idle : after ? accent : warn} style={{ transition: "fill .4s" }} />
            <text x="46" y="31" fill="hsl(var(--foreground))" fontSize="14" fontFamily="Inter">Rep {i + 1}</text>
          </g>
        ))}
        {/* contact records */}
        <text x="280" y="34" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="13" fontFamily="Inter">Contact records</text>
        {reps.map((y, i) => (
          <motion.g
            key={`rec-${i}`}
            animate={{ x: 0, y: after ? 160 - y : 0, opacity: after && i !== 1 ? 0 : 1 }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <rect x="230" y={y - 18} width="100" height="36" fill="hsl(var(--background))" stroke={after ? accent : warn} />
            <rect x="242" y={y - 6} width="56" height="5" fill={after ? accent : warn} opacity={0.7} />
            <rect x="242" y={y + 4} width="36" height="5" fill={after ? accent : warn} opacity={0.45} />
          </motion.g>
        ))}
        {/* lines */}
        {reps.map((y, i) => {
          const show = !after || i === 1;
          return (
            <g key={`ln-${i}`} style={{ opacity: show ? 1 : 0, transition: "opacity .4s" }}>
              <path d={`M140 ${y} H230`} stroke={after ? accent : warn} strokeWidth={2} fill="none" />
              <path d={`M330 ${after ? 160 : y} C380 ${after ? 160 : y} 390 160 430 160`} stroke={after ? accent : warn} strokeWidth={2} fill="none" />
            </g>
          );
        })}
        {/* seller / property */}
        <g transform="translate(430 110)">
          <rect width="110" height="100" fill="hsl(var(--card))" stroke={after ? accent : warn} style={{ transition: "stroke .4s" }} />
          <path d="M55 22 L85 46 H77 V72 H33 V46 H25 Z" fill={after ? accent : warn} style={{ transition: "fill .4s" }} />
          <text x="55" y="122" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="13" fontFamily="Inter">One seller</text>
        </g>
        {!reduce &&
          reps.map((y, i) =>
            !after || i === 1 ? (
              <motion.circle
                key={`${mode}-dot-${i}`}
                r="5"
                fill={after ? accent : warn}
                style={{ offsetPath: `path("M140 ${y} H330 C380 ${after ? 160 : y} 390 160 430 160")` } as React.CSSProperties}
                initial={{ offsetDistance: "0%" }}
                animate={{ offsetDistance: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6, delay: i * 0.25 }}
              />
            ) : null,
          )}
      </svg>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Toggle id="een-hero" value={mode} onChange={(v) => setMode(v as typeof mode)} options={[{ v: "before", label: "Before" }, { v: "after", label: "After" }]} />
        <AnimatePresence mode="wait">
          <motion.p key={mode} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="text-sm text-muted-foreground flex-1 min-w-[200px]">
            {after ? "Records for one address are merged, so the seller hears from one rep." : "Three records for one address meant three reps calling the same seller."}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

const data: CaseStudyData = {
  slug: "empower-estates-network",
  company: "Empower Estates Network",
  seoTitle: "Empower Estates Network Case Study: Zero Duplicate Calls, 3 to 5x Faster Outreach",
  seoDescription: "How Empower Estates Network removed duplicate seller calls and made buyer outreach 3 to 5 times faster with custom automation around its real estate CRM.",
  logo: <img src={eenLogo} alt="Empower Estates Network" className="h-16 w-auto rounded-sm" />,
  sector: "Real estate wholesaling",
  headline: (
    <>
      One property, <span className="text-gradient">one conversation</span>
    </>
  ),
  intro:
    "Empower Estates Network is a fast-growing real estate wholesaler. As deal flow grew, its CRM hit its limits: reps called the same sellers, buyer outreach lagged, and the founders heard about hot leads late. We built the systems around the CRM to fix all three.",
  heroVisual: <HeroVisual />,
  heroCaption: "Seller deduplication across every dialer queue.",
  stats: [
    { to: 0, label: "duplicate seller calls, down to near zero" },
    { to: 5, prefix: "3 to ", suffix: "x", label: "faster buyer outreach" },
    { to: 75, prefix: "60 to ", suffix: "%", label: "shorter disposition delays, estimated" },
  ],
  challengeTitle: "The CRM hit its limits",
  challengeIntro: "In wholesaling, speed and reputation are everything. Growth was putting both at risk.",
  challenges: [
    { t: "Fragmented data", d: "Several contact records were often tied to one property, so different reps called the same seller. It wasted dialer capacity and frustrated leads." },
    { t: "The disposition lag", d: "Once a property went under contract, buyer outreach was manual and slow. Every hour of manual outreach was an hour the deal sat cold." },
    { t: "No real-time view", d: "Founders were looking in the rear-view mirror, often hearing about hot leads hours or days after first contact." },
  ],
  solutionsTitle: "Infrastructure beyond the CRM",
  solutionsIntro: "Standard CRM tools weren't enough, so we built custom integrations that extend it. Select a system to see how it works.",
  solutions: [
    {
      name: "Seller deduplication",
      metric: "Near zero",
      metricLabel: "duplicate seller calls",
      desc: "Every contact record tied to a property address is identified, and duplicates are scrubbed from all active dialer queues as soon as a lead enters the system.",
      flow: ["A new lead enters the CRM", "All records for that address found and merged", "One rep, one conversation"],
    },
    {
      name: "Buyer matching engine",
      metric: "3 to 5x faster",
      metricLabel: "buyer outreach",
      desc: "Spreadsheets were replaced by an automated matching engine. The moment a property goes under contract, matched buyers are identified and contacted within minutes.",
      flow: ["Property moves to Under Contract", "Matched buyers identified", "Outreach starts within minutes"],
    },
    {
      name: "Real-time performance bot",
      metric: "Instant",
      metricLabel: "hot lead alerts to the founders",
      desc: "Whenever a rep generates a high-intent lead, the founders get an instant alert, so they can coach and support in real time.",
      flow: ["A rep logs a hot lead", "Founders alerted instantly", "Real-time coaching and follow-up"],
    },
  ],
  resultsTitle: "A disciplined sales operation",
  resultsIntro: "The sales team is no longer bogged down by clean-up work, with fewer stalled deals and clearer feedback loops.",
  results: [
    { big: "Near zero", d: "duplicate seller calls" },
    { big: "3 to 5x faster", d: "buyer outreach than the manual process" },
    { big: "60 to 75%", d: "shorter disposition delays, estimated" },
    { big: "Instant", d: "alerts on every high-intent lead" },
  ],
  beforeAfter: [
    { label: "Seller calls", before: "Several reps calling the same seller", after: "One property, one conversation" },
    { label: "Buyer outreach", before: "Manual spreadsheets, hours per deal", after: "Matched buyers contacted within minutes" },
    { label: "Founder visibility", before: "Hot leads found hours or days later", after: "An instant alert on every hot lead" },
  ],
  closingTitle: "From manual hustle to a scalable operation",
  closing: "When a CRM reaches its limits, the answer is rarely a new CRM. If your tools are slowing your team down, we can find where and fix it.",
};

const EenCaseStudy = () => <CaseStudyTemplate data={data} />;
export default EenCaseStudy;
