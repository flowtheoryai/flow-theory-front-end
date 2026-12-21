import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useInView, useReducedMotion, animate } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

/*
 * MiClub case study. Unlisted page: not linked from navigation or the sitemap,
 * and marked noindex. Shared by direct link only.
 */

const CornerTicks = () => (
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

/* MiClub's own logo (from its CRM record); the white "Club" lettering follows the theme's text colour. */
const MiClubLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 233.4 187.5" className={className} role="img" aria-label="MiClub">
    <path fill="#519BD4" d="M34.7,186.4h-9.6v-18.6c0-7.4-1.4-12-6.8-12c-4.8,0-8.2,3.9-8.2,11.8v18.8H0.5v-38.3h9.6v4.4 c3.2-3.5,7.4-5.4,12-5.4s8.8,2.2,11.2,6.9c3.5-4.5,7.1-6.9,12.9-6.9c4.3,0,8.1,1.7,10.2,4.5c2.5,3.2,2.8,7.4,2.8,12.4v22.5h-9.6 v-21.2c0-6.3-2.2-9.4-6.6-9.4c-4.8,0-8.3,3.8-8.3,11.6L34.7,186.4L34.7,186.4z" />
    <path fill="#519BD4" d="M78.4,138.6c0,3.4-2.7,6.1-6.1,6.1s-6.1-3.1-6.1-6.6c0-3.3,2.8-5.9,6.1-5.9S78.4,135.2,78.4,138.6z M67.5,148.1h9.6v38.3h-9.6V148.1z" />
    <path fill="currentColor" d="M122.9,179.4c-4.1,5.3-9.9,8-17.4,8c-13.1,0-21.5-8.9-21.5-20.1s8.9-20.3,21.7-20.3c7.5,0,13.9,3.1,17.7,8.7 l-8,4.4c-2.7-2.9-5.4-4.3-9.6-4.3c-7.4,0-12.1,5-12.1,11.6s4.6,11.1,11.6,11.1c4.3,0,7.7-1.4,10-4.4L122.9,179.4L122.9,179.4z" />
    <path fill="currentColor" d="M131.1,133.3h9.6v53.1h-9.6V133.3z" />
    <path fill="currentColor" d="M149.6,148.1h9.6v20c0,6.9,2.2,10.5,7.2,10.5s7.2-3.5,7.2-10v-20.4h9.6v17.7c0,7.1-0.4,12.3-4.5,16.8 c-3,3.4-7,4.8-12.4,4.8c-9.2,0-14.9-4.7-16.5-13.6c-0.5-3.1-0.4-4.9-0.4-8.1L149.6,148.1L149.6,148.1z" />
    <path fill="currentColor" d="M202.5,186.4h-9.6v-53.1h9.6v19c3.5-3.5,7.4-5.2,12.1-5.2c9.9,0,18.1,8.2,18.1,20.2s-8.6,20.1-18.3,20.1 c-4.8,0-8.4-1.7-11.8-5.1V186.4z M202.1,167.2c0,6.9,4.6,11.5,10.5,11.5s10.4-4.8,10.4-11.4s-4-11.3-10.4-11.3 S202.1,160.4,202.1,167.2L202.1,167.2z" />
    <rect x="62.3" y="2.2" width="50.4" height="50.4" fill="none" stroke="#519BD4" strokeWidth={4.5} />
    <rect x="122.3" y="2.2" width="50.4" height="50.4" fill="#519BD4" stroke="#519BD4" strokeWidth={4.5} />
    <rect x="62.3" y="62.3" width="50.4" height="50.4" fill="none" stroke="#519BD4" strokeWidth={4.5} />
    <rect x="2.2" y="62.3" width="50.4" height="50.4" fill="none" stroke="#519BD4" strokeWidth={4.5} />
    <rect x="180.8" y="62.3" width="50.4" height="50.4" fill="none" stroke="#519BD4" strokeWidth={4.5} />
  </svg>
);

const usd = (n: number) => "$" + n.toLocaleString("en-US");

/* Counts up from zero the first time it scrolls into view. */
const CountUp = ({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) => {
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

/* ---------------- data ---------------- */

const heroStats = [
  { to: 16, label: "people interviewed across 9 functions" },
  { to: 128, label: "observations from MiClub's own team" },
  { to: 14, label: "solutions across three phases" },
  { to: 43, suffix: " hrs", label: "a week of measured time savings" },
];

const steps = [
  { t: "Interviews", d: "17 one-to-one conversations with 16 people, from the CEO to support, QA, marketing, operations and the delivery team." },
  { t: "Two-pass synthesis", d: "Every interview distilled on its own first, so no single voice set the agenda." },
  { t: "Impact surveys", d: "Short follow-ups put hours, volumes and costs on what people described." },
  { t: "Evidence wins", d: "Where a survey and an impression disagreed, the measured figure won." },
  { t: "Scoring", d: "Every solution scored on impact against cost and ease of delivery." },
];

type AreaKey = "scope" | "test" | "rel" | "coord" | "sup";
const areas: { k: AreaKey; name: string; x: number; y: number; body: string }[] = [
  { k: "scope", name: "Scoping", x: 260, y: 190, body: "Clearer, more complete specifications before development starts, so there is less rework in every step that follows." },
  { k: "test", name: "Testing", x: 95, y: 80, body: "Extending MiClub's new test automation effort so every release is checked faster and more consistently, with AI drafting the tests from the scope." },
  { k: "rel", name: "Release", x: 425, y: 80, body: "A shared release process so finished features reach customers, and the marketing team, sooner. Priced modules start earning as soon as they are ready." },
  { k: "coord", name: "Coordination", x: 95, y: 300, body: "Agreed handoffs between MiClub and its development partner, so priorities reach developers through one channel." },
  { k: "sup", name: "Support", x: 425, y: 300, body: "Better specs and release notes mean fewer surprises for support, and AI takes over call notes so agents spend their time helping clubs." },
];

type Phase = "q" | "d" | "l";
const phaseName: Record<Phase, string> = { q: "Quick Wins", d: "Deeper Implementations", l: "Long-term plays" };

interface Solution {
  ph: Phase;
  name: string;
  value: number;
  hours?: string;
  directional?: boolean;
  desc: string;
  flow: [string, string, string];
}

const solutions: Solution[] = [
  { ph: "q", name: "Support Call Intelligence", value: 42620, hours: "~29 hrs a week", desc: "Every recorded support call becomes a categorized, context-rich helpdesk ticket the moment the call ends, with no manual typing.", flow: ["Call ends", "AI transcribes, summarizes and categorizes", "Confident drafts publish; others get a quick agent check"] },
  { ph: "q", name: "Natural Language Data Access", value: 24000, desc: "Authorized staff ask questions of the product databases in plain English and get answers with an explanation in minutes. Read-only and guardrailed.", flow: ["Ask in plain English", "Guardrailed, read-only query", "Answer with an explanation"] },
  { ph: "q", name: "Support Knowledge Assistant", value: 28000, desc: "Cleans and retags 1,000+ help articles, gives agents one assistant across both knowledge bases, and broadcasts known issues to every shift.", flow: ["Clean and retag the articles", "One assistant across both knowledge bases", "Known issues reach every shift"] },
  { ph: "q", name: "Release Content Automation", value: 25000, desc: "Release notes, help articles, email and social copy drafted straight from release data. People review and approve; AI does the assembly.", flow: ["Structured release data", "AI drafts notes, help, email and social", "Team reviews and approves"] },
  { ph: "q", name: "Scope Completeness Checker", value: 38000, desc: "Scores any ticket or scope document against MiClub's new scoping template, flags what is missing, and drafts user stories and acceptance criteria.", flow: ["Ticket or scope document", "Scored against the template, gaps flagged", "Draft stories and acceptance criteria"] },
  { ph: "d", name: "Scoping Gate and Handoff", value: 50000, desc: "Turns the checker into a quality gate: work enters a sprint only once its scope is complete and signed off, with joint grooming across both teams.", flow: ["Scope passes completeness and sign-off", "Joint grooming across both teams", "One channel of direction to developers"] },
  { ph: "d", name: "AI Governance and Enablement", value: 34000, desc: "A clear AI usage policy, a sanctioned tool stack, quality standards for AI-written work, and hands-on training for both teams.", flow: ["Usage policy", "Sanctioned tools and quality standards", "Hands-on training for both teams"] },
  { ph: "d", name: "AI Test Generation", value: 38000, desc: "Generates test cases from scope documents and drafts automated tests for MiClub's test automation effort, so testing is planned before development starts.", flow: ["Scope documents", "AI drafts test cases and automated tests", "Added to the automation suite"] },
  { ph: "d", name: "Release Command Center", value: 45000, desc: "A launch readiness gate with automated readiness scoring and instant notifications to marketing, support and account management when a release is ready.", flow: ["Release reaches ready state", "Readiness scored automatically", "Marketing, support and accounts notified"] },
  { ph: "d", name: "Demand Intelligence", value: 40000, desc: "Clusters support tickets and feature requests into demand-counted themes, feeds prioritization, and routes escalations to a single owner.", flow: ["Tickets and requests clustered", "Demand counted per theme", "Monthly trends and one escalation owner"] },
  { ph: "d", name: "Project Operations Automation", value: 31000, hours: "~14 hrs a week", desc: "Contracts flow straight into project setup, tasks configure themselves per product, and one project health dashboard spans both continents.", flow: ["Signed contract", "Projects and tasks auto-configured", "One live project health dashboard"] },
  { ph: "l", name: "AI-Native Product Experience", value: 120000, directional: true, desc: "A prompt-driven admin experience for the highest-friction workflows, plus an in-product AI assistant for clubs and members.", flow: ["Pilot the highest-friction workflows", "Prompt-driven admin experience", "Self-service assistant for clubs and members"] },
  { ph: "l", name: "AI-Native Engineering", value: 100000, directional: true, desc: "AI code review on every merge, documentation maintained from code, an onboarding copilot, and one shared AI toolchain for both engineering teams.", flow: ["AI review on every merge", "Docs generated from code", "Onboarding copilot over the codebase"] },
  { ph: "l", name: "Organizational Intelligence Hub", value: 110000, directional: true, desc: "One conversational layer over every core system, with scheduled agents for analytics, project health and escalations. It hands off to a person whenever it is not confident.", flow: ["One interface over every system", "Scheduled agents for each team", "Escalates to a person when unsure"] },
];
const maxValue = Math.max(...solutions.map((s) => s.value));

const beforeAfter = [
  { label: "Where the opportunities were", before: "Ideas and pain points spread across 9 functions", after: "One upstream lever, named independently by 12 of 16 people" },
  { label: "What each was worth", before: "Known mostly anecdotally", after: "Measured where possible, such as about $31,610 USD a year in support call typing" },
  { label: "What to do first", before: "No agreed order", after: "14 solutions scored on impact and ease, each ready to sequence" },
];

const delivery = [
  { t: "Co-Design Sessions", d: "One-to-one sessions with every person a solution touches, including IT as a co-designer from day one." },
  { t: "Build and launch", d: "A fixed scope, success criteria agreed in writing, and AI that escalates to a person whenever it is not confident." },
  { t: "Continuous Improvement", d: "Each live solution is monitored, tuned and extended, so the value compounds year after year." },
];

/* ---------------- hero flow diagram ---------------- */

const CallFlow = () => {
  const [mode, setMode] = useState<"clear" | "unclear">("clear");
  const [cycle, setCycle] = useState(0);
  const reduce = useReducedMotion();
  const clear = mode === "clear";
  const conf = clear ? 94 : 58;

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setCycle((c) => c + 1), 4200);
    return () => clearInterval(id);
  }, [reduce, mode]);

  const pick = (m: "clear" | "unclear") => {
    setMode(m);
    setCycle((c) => c + 1);
  };

  const branch = clear ? "M330 120 C380 120 390 70 440 70" : "M330 120 C380 120 390 220 440 220";
  const accent = clear ? "hsl(var(--primary))" : "#f4a100";
  const idle = "hsl(var(--foreground) / 0.15)";

  return (
    <div className="relative border border-border/60 bg-background/60 backdrop-blur-sm p-5 sm:p-7">
      <CornerTicks />
      <svg viewBox="0 10 560 280" className="w-full h-auto" role="img" aria-label="A support call is transcribed by AI, confidence checked, then published to the helpdesk or sent to an agent for a quick check">
        <path d="M80 120 H330" fill="none" stroke={idle} strokeWidth={2} />
        <path d="M330 120 C380 120 390 70 440 70" fill="none" stroke={clear ? accent : idle} strokeWidth={2} style={{ transition: "stroke .4s" }} />
        <path d="M330 120 C380 120 390 220 440 220" fill="none" stroke={!clear ? accent : idle} strokeWidth={2} style={{ transition: "stroke .4s" }} />

        {/* phone */}
        <g transform="translate(40 70)">
          <rect width="80" height="100" fill="hsl(var(--card))" stroke={idle} />
          <path d="M24 38 c4-8 12-8 14-2 l3 8 c1 4-2 6-5 7 c3 8 9 14 17 17 c1-3 3-6 7-5 l8 3 c6 2 6 10-2 14 c-18 6-46-22-42-42z" fill="hsl(var(--primary))" />
          <text x="40" y="128" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="14" fontFamily="Inter">Call ends</text>
        </g>
        {/* transcript */}
        <g transform="translate(175 70)">
          <rect width="90" height="100" fill="hsl(var(--card))" stroke={idle} />
          {[62, 48, 56, 36].map((w, i) => (
            <motion.rect
              key={`${cycle}-${i}`}
              x="14" y={18 + i * 16} height="5" fill="hsl(var(--primary) / 0.8)"
              initial={{ width: reduce ? w : 0 }} animate={{ width: w }}
              transition={{ delay: reduce ? 0 : 0.5 + i * 0.12, duration: 0.35 }}
            />
          ))}
          <text x="45" y="128" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="14" fontFamily="Inter">AI summary</text>
        </g>
        {/* gauge */}
        <g transform="translate(330 120)">
          <text y="-42" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="14" fontFamily="Inter">Confidence check</text>
          <circle r="30" fill="hsl(var(--background))" stroke={idle} strokeWidth={2} />
          <path d="M-20 8 A21 21 0 0 1 20 8" fill="none" stroke={idle} strokeWidth={5} />
          <motion.path
            key={`g-${cycle}`}
            d="M-20 8 A21 21 0 0 1 20 8" fill="none" stroke={accent} strokeWidth={5}
            initial={{ pathLength: reduce ? conf / 100 : 0 }} animate={{ pathLength: conf / 100 }}
            transition={{ delay: reduce ? 0 : 1.1, duration: 0.6 }}
          />
          <text y="22" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontWeight="600" fontFamily="Inter">{conf}%</text>
        </g>
        {/* ticket */}
        <g transform="translate(440 35)">
          <text x="50" y="-10" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="14" fontFamily="Inter">Helpdesk ticket</text>
          <rect width="100" height="70" fill="hsl(var(--card))" stroke={clear ? accent : idle} style={{ transition: "stroke .4s" }} />
          <rect x="12" y="14" width="44" height="12" fill="hsl(var(--primary))" />
          <rect x="12" y="36" width="76" height="5" fill="hsl(var(--primary) / 0.6)" />
          <rect x="12" y="50" width="58" height="5" fill="hsl(var(--primary) / 0.6)" />
        </g>
        {/* agent */}
        <g transform="translate(440 190)">
          <rect width="100" height="64" fill="hsl(var(--card))" stroke={!clear ? accent : idle} style={{ transition: "stroke .4s" }} />
          <circle cx="32" cy="26" r="9" fill="#f4a100" />
          <path d="M17 50 c2-11 28-11 30 0z" fill="#f4a100" />
          <path d="M58 30 l8 8 l16-16" fill="none" stroke="hsl(var(--primary))" strokeWidth={4} strokeLinecap="square" />
          <text x="50" y="86" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="14" fontFamily="Inter">Agent quick check</text>
        </g>
        {/* travelling signal */}
        {!reduce && (
          <motion.circle
            key={`d-${cycle}`}
            r="6" fill={accent}
            style={{ offsetPath: `path("M80 120 H330 ${branch.slice(9)}")` } as React.CSSProperties}
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 2.6, ease: "easeInOut" }}
          />
        )}
      </svg>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {(["clear", "unclear"] as const).map((m) => (
          <button
            key={m}
            onClick={() => pick(m)}
            aria-pressed={mode === m}
            className={cn(
              "px-5 py-3 text-sm font-semibold border rounded-sm transition-all duration-300",
              mode === m ? "bg-primary/10 border-primary/40 text-primary" : "bg-card/30 border-border/40 text-muted-foreground hover:text-foreground hover:border-primary/20",
            )}
          >
            {m === "clear" ? "Clear call" : "Unclear call"}
          </button>
        ))}
        <AnimatePresence mode="wait">
          <motion.p
            key={mode}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
            className="text-sm text-muted-foreground flex-1 min-w-[220px]"
          >
            {clear
              ? "The AI is confident, so the categorized ticket publishes straight to the helpdesk."
              : "Confidence is low, so the draft goes to an agent for a quick check before it publishes."}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ---------------- page ---------------- */

const MiClubCaseStudyPage = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: methodRef, isVisible: methodVisible } = useScrollReveal({ threshold: 0.15 });
  const { ref: foundRef, isVisible: foundVisible } = useScrollReveal({ threshold: 0.15 });
  const { ref: solRef, isVisible: solVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: upRef, isVisible: upVisible } = useScrollReveal({ threshold: 0.2 });
  const { ref: gainRef, isVisible: gainVisible } = useScrollReveal({ threshold: 0.15 });
  const { ref: pathRef, isVisible: pathVisible } = useScrollReveal({ threshold: 0.15 });

  const [area, setArea] = useState<AreaKey>("scope");
  const [phase, setPhase] = useState<Phase>("q");
  const [sel, setSel] = useState(0);
  const [after, setAfter] = useState(true);
  const [tip, setTip] = useState<Record<Phase, string>>({ q: "", d: "", l: "" });

  const current = solutions[sel];
  const activeArea = areas.find((a) => a.k === area)!;
  const hub = areas[0];

  const pickPhase = (p: Phase) => {
    setPhase(p);
    setSel(solutions.findIndex((s) => s.ph === p));
  };

  return (
    <SiteLayout hideCTA>
      <SEO
        title="MiClub Case Study"
        description="How MiClub's AI Audit found an estimated $395,600 USD a year in upside across product, testing, release and support."
        canonicalUrl="https://www.flowtheoryai.com/case-studies/miclub"
        noIndex
      />

      {/* Hero */}
      <section className="pt-14 pb-20 sm:pb-28 relative overflow-hidden">
        <div ref={heroRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6" style={staggerStyle(0, heroVisible)}>
              <div className="flex items-center gap-5 mb-10">
                <MiClubLogo className="h-16 sm:h-20 w-auto text-foreground" />
                <span className="h-12 w-px bg-border" />
                <span className="text-mono text-muted-foreground">Case study</span>
              </div>
              <h1 className="text-hero-fit font-serif">
                MiClub found an estimated <span className="text-gradient whitespace-nowrap pr-[0.12em]">$395,600</span> a year in upside
              </h1>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-8 max-w-xl">
                MiClub builds club management and booking software for about 1,000 clubs and 500,000 end users across Australia. One AI Audit traced its biggest opportunities across product, testing, release and support back to a single place, and turned them into 14 ready-to-sequence solutions.
              </p>
            </div>
            <div className="lg:col-span-6" style={staggerStyle(1, heroVisible)}>
              <CallFlow />
              <p className="text-sm text-muted-foreground mt-3">Support Call Intelligence, the first Quick Win: every call becomes a categorized ticket the moment it ends.</p>
            </div>
          </div>

          <div className="max-w-screen-2xl mx-auto mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-border/30 border border-border/40">
            {heroStats.map((s, i) => (
              <div key={s.label} className="bg-background p-6 sm:p-8" style={staggerStyle(i + 2, heroVisible)}>
                <div className="font-serif text-4xl sm:text-5xl tracking-tight text-gradient">
                  <CountUp to={s.to} suffix={s.suffix} />
                </div>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="pb-20 sm:pb-28 relative">
        <div ref={methodRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-12 max-w-4xl" style={staggerStyle(0, methodVisible)}>
              <h2 className="text-heading font-serif">How we ran the audit</h2>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-6">We listened to every level of the business, measured what we heard, and let the evidence decide.</p>
            </div>
            <div className="relative">
              <div
                className="hidden md:block absolute left-0 right-0 top-[7px] h-px bg-primary/40 origin-left"
                style={{ transform: methodVisible ? "scaleX(1)" : "scaleX(0)", transition: "transform 1.2s cubic-bezier(.16,1,.3,1) .2s" }}
              />
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-6">
                {steps.map((s, i) => (
                  <div key={s.t} className="relative pl-8 md:pl-0 md:pt-10" style={staggerStyle(i + 1, methodVisible, { delay: 0.1 })}>
                    <span className="absolute left-0 top-0 w-[15px] h-[15px] rounded-full border-2 border-primary bg-background" />
                    <h3 className="font-serif text-2xl tracking-tight mb-2">{s.t}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we found */}
      <section className="py-20 sm:py-28 relative section-6">
        <div ref={foundRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-12 max-w-4xl" style={staggerStyle(0, foundVisible)}>
              <h2 className="text-heading font-serif">One upstream lever lifts four areas</h2>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-6">
                12 of 16 people independently pointed to scoping, defining a feature fully before it is built, as the place where better process would pay off most. MiClub had already started strengthening it with new business analyst hires and a new test automation effort.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-7" style={staggerStyle(1, foundVisible)}>
                <svg viewBox="0 0 520 380" className="w-full h-auto" role="group" aria-label="Scoping connected to testing, release, coordination and support">
                  {areas.slice(1).map((a, i) => (
                    <motion.line
                      key={a.k}
                      x1={hub.x} y1={hub.y} x2={a.x} y2={a.y}
                      stroke={area === a.k ? "hsl(var(--primary))" : "hsl(var(--foreground) / 0.18)"}
                      strokeWidth={area === a.k ? 2 : 1}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: foundVisible ? 1 : 0 }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.12 }}
                    />
                  ))}
                  {areas.map((a) => {
                    const isHub = a.k === "scope";
                    const on = area === a.k;
                    return (
                      <g
                        key={a.k}
                        transform={`translate(${a.x} ${a.y})`}
                        tabIndex={0}
                        role="button"
                        aria-pressed={on}
                        aria-label={a.name}
                        className="cursor-pointer focus:outline-none [&:focus-visible_circle]:stroke-[3]"
                        onClick={() => setArea(a.k)}
                        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setArea(a.k); } }}
                      >
                        <circle
                          r={isHub ? 64 : 54}
                          fill={on ? "hsl(var(--primary) / 0.14)" : "hsl(var(--background))"}
                          stroke={on ? "hsl(var(--primary))" : "hsl(var(--foreground) / 0.25)"}
                          strokeWidth={on ? 2 : 1}
                          style={{ transition: "all .35s" }}
                        />
                        <text textAnchor="middle" dy="6" fontFamily="Fraunces, serif" fontSize={isHub ? 22 : 16} fill="hsl(var(--foreground))">{a.name}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className="lg:col-span-5" style={staggerStyle(2, foundVisible)}>
                <div className="relative border border-border/60 bg-background/60 p-8 min-h-[260px]">
                  <CornerTicks />
                  <AnimatePresence mode="wait">
                    <motion.div key={area} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}>
                      {area === "scope" && (
                        <div className="font-serif text-6xl tracking-tight text-gradient mb-2">12 of 16</div>
                      )}
                      <h3 className="font-serif text-3xl tracking-tight mb-3">{area === "scope" ? "The upstream lever" : activeArea.name}</h3>
                      <p className="text-muted-foreground leading-relaxed">{activeArea.body}</p>
                    </motion.div>
                  </AnimatePresence>
                  <p className="text-xs text-muted-foreground/70 mt-6">Select any area in the diagram.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20 sm:py-28 relative">
        <div ref={solRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-10 max-w-4xl" style={staggerStyle(0, solVisible)}>
              <h2 className="text-heading font-serif">14 solutions, each with its own estimated value</h2>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-6">Every solution stands on its own, so MiClub can sequence them at its own pace. Pick a phase, then a solution, to see how it works.</p>
            </div>

            <div className="flex flex-wrap gap-3 mb-8" role="tablist" style={staggerStyle(1, solVisible)}>
              {(Object.keys(phaseName) as Phase[]).map((p) => (
                <button
                  key={p}
                  role="tab"
                  aria-selected={phase === p}
                  onClick={() => pickPhase(p)}
                  className={cn(
                    "px-5 py-3 text-sm font-semibold border rounded-sm transition-all duration-300",
                    phase === p ? "bg-primary/10 border-primary/30 text-primary" : "bg-card/30 border-border/30 text-muted-foreground hover:border-primary/20 hover:text-foreground",
                  )}
                >
                  {phaseName[p]}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}
                className={cn(
                  "grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/30 border border-border/40",
                  phase === "q" ? "lg:grid-cols-5" : phase === "d" ? "lg:grid-cols-3" : "lg:grid-cols-3",
                )}
              >
                {solutions.map((s, i) =>
                  s.ph !== phase ? null : (
                    <button
                      key={s.name}
                      onClick={() => setSel(i)}
                      aria-pressed={sel === i}
                      className={cn(
                        "relative text-left bg-background p-6 group transition-colors duration-500",
                        sel === i ? "bg-primary/[0.06]" : "hover:bg-primary/[0.03]",
                      )}
                    >
                      <span className={cn("absolute top-0 left-0 h-px bg-primary transition-all duration-500", sel === i ? "w-full" : "w-0 group-hover:w-full")} />
                      <h3 className="font-serif text-xl tracking-tight mb-4 min-h-[3.5rem]">{s.name}</h3>
                      <div className="text-lg font-semibold text-foreground">
                        ~{usd(s.value)} <span className="text-xs font-normal text-muted-foreground">a year{s.directional ? ", directional" : ""}</span>
                      </div>
                      <div className="mt-3 h-px bg-border/60 relative overflow-hidden">
                        <motion.span
                          className="absolute inset-y-0 left-0 bg-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${(s.value / maxValue) * 100}%` }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                          style={{ height: 2, top: -0.5 }}
                        />
                      </div>
                    </button>
                  ),
                )}
              </motion.div>
            </AnimatePresence>

            <div className="relative mt-px border border-border/40 bg-secondary/30 p-8 sm:p-10">
              <CornerTicks />
              <AnimatePresence mode="wait">
                <motion.div key={current.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4">
                      <h3 className="font-serif text-3xl tracking-tight">{current.name}</h3>
                      <p className="text-muted-foreground leading-relaxed mt-3">{current.desc}</p>
                      <div className="flex flex-wrap gap-6 mt-6">
                        <div>
                          <div className="font-serif text-3xl text-gradient">~{usd(current.value)}</div>
                          <p className="text-xs text-muted-foreground">estimated value a year{current.directional ? ", directional" : ""}</p>
                        </div>
                        {current.hours && (
                          <div>
                            <div className="font-serif text-3xl text-gradient">{current.hours}</div>
                            <p className="text-xs text-muted-foreground">of time saved</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                      {current.flow.map((f, j) => (
                        <motion.div
                          key={f}
                          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + j * 0.12, duration: 0.35 }}
                          className="relative border border-border/50 bg-background/70 p-5"
                        >
                          <span className="text-xs font-semibold text-primary block mb-2">{["Input", "AI step", "Outcome"][j]}</span>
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

      {/* Upside */}
      <section className="py-20 sm:py-28 relative section-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(45% 40% at 90% 20%, hsl(var(--primary) / 0.07), transparent 70%)" }}
        />
        <div ref={upRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-14">
              <div className="lg:col-span-6" style={staggerStyle(0, upVisible)}>
                <h2 className="text-heading font-serif">The upside</h2>
                <div className="accent-bar mt-6" />
              </div>
              <div className="lg:col-span-6" style={staggerStyle(1, upVisible)}>
                <div className="font-serif text-6xl sm:text-7xl tracking-tight text-gradient">
                  <CountUp to={395600} prefix="$" />
                </div>
                <p className="text-subheading mt-3">estimated a year across the Quick Wins and Deeper Implementations, before counting the long-term plays. Build costs are one-time, so net value is expected to grow in later years.</p>
              </div>
            </div>

            <div className="space-y-10">
              {(["q", "d", "l"] as Phase[]).map((p, row) => {
                const items = solutions.filter((s) => s.ph === p);
                const total = items.reduce((a, s) => a + s.value, 0);
                return (
                  <div key={p} style={staggerStyle(row + 2, upVisible)}>
                    <div className="flex flex-wrap justify-between gap-2 mb-3">
                      <h3 className="font-serif text-2xl tracking-tight">{phaseName[p]}</h3>
                      <span className="text-primary font-semibold">~{usd(Math.round(total / 100) * 100)} a year{p === "l" ? ", directional" : ""}</span>
                    </div>
                    <div
                      className="flex h-12 gap-px origin-left"
                      style={{
                        width: `${(total / 330000) * 100}%`,
                        transform: upVisible ? "scaleX(1)" : "scaleX(0)",
                        transition: `transform 1.1s cubic-bezier(.16,1,.3,1) ${0.3 + row * 0.15}s`,
                      }}
                    >
                      {items.map((s, j) => (
                        <button
                          key={s.name}
                          className={cn(
                            "h-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            p === "l" ? (j % 2 ? "bg-primary/30" : "bg-primary/20") : j % 2 ? "bg-primary/60" : "bg-primary/85",
                            "hover:bg-[#f4a100] focus:bg-[#f4a100]",
                          )}
                          style={{ width: `${(s.value / total) * 100}%` }}
                          aria-label={`${s.name}: about ${usd(s.value)} a year`}
                          onMouseEnter={() => setTip((t) => ({ ...t, [p]: `${s.name}: ~${usd(s.value)} a year` }))}
                          onFocus={() => setTip((t) => ({ ...t, [p]: `${s.name}: ~${usd(s.value)} a year` }))}
                          onClick={() => setTip((t) => ({ ...t, [p]: `${s.name}: ~${usd(s.value)} a year` }))}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 min-h-[1.25rem]">{tip[p] || "Hover or tap a segment to see each solution."}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-border/30 border border-border/40">
              {[
                { big: "29 hrs a week", d: "of support call typing handed to AI" },
                { big: "14 hrs a week", d: "of project tracking and re-entry automated" },
                { big: "~$330,000 a year", d: "further directional estimate from the long-term plays" },
              ].map((h, i) => (
                <div key={h.big} className="bg-background p-8" style={staggerStyle(i + 5, upVisible)}>
                  <div className="font-serif text-4xl tracking-tight text-gradient">{h.big}</div>
                  <p className="text-sm text-muted-foreground mt-2">{h.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What MiClub gained */}
      <section className="py-20 sm:py-28 relative">
        <div ref={gainRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-10">
              <div className="lg:col-span-6" style={staggerStyle(0, gainVisible)}>
                <h2 className="text-heading font-serif">What MiClub gained</h2>
                <div className="accent-bar mt-6" />
              </div>
              <div className="lg:col-span-6 space-y-6" style={staggerStyle(1, gainVisible)}>
                <p className="text-subheading">MiClub came away with a clear, evidence-backed picture of where its biggest gains are and what each one is worth.</p>
                <div className="inline-flex border border-border/40 rounded-sm p-1 bg-card/30">
                  {[false, true].map((v) => (
                    <button
                      key={String(v)}
                      onClick={() => setAfter(v)}
                      aria-pressed={after === v}
                      className={cn(
                        "relative px-5 py-2.5 text-sm font-semibold rounded-sm transition-colors duration-300",
                        after === v ? "text-primary" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {after === v && <motion.span layoutId="ba-pill" className="absolute inset-0 bg-primary/10 border border-primary/30 rounded-sm" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                      <span className="relative">{v ? "After the audit" : "Before the audit"}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/30 border border-border/40">
              {beforeAfter.map((r, i) => (
                <div key={r.label} className={cn("p-8 transition-colors duration-500 min-h-[180px]", after ? "bg-primary/[0.05]" : "bg-background")} style={staggerStyle(i + 2, gainVisible)}>
                  <span className="text-xs font-semibold text-muted-foreground block mb-4">{r.label}</span>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={after ? "a" : "b"}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, delay: i * 0.05 }}
                      className={cn("font-serif text-2xl leading-snug tracking-tight", after ? "text-foreground" : "text-muted-foreground")}
                    >
                      {after ? r.after : r.before}
                    </motion.p>
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery path */}
      <section className="pb-20 sm:pb-28 relative">
        <div ref={pathRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-12 max-w-4xl" style={staggerStyle(0, pathVisible)}>
              <h2 className="text-heading font-serif">A clear path to delivery</h2>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-6">Every recommendation comes with the same delivery path, shaped around how MiClub's team actually works.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/30 border border-border/40">
              {delivery.map((d, i) => (
                <article key={d.t} className="relative bg-background p-8 lg:p-10 group hover:bg-primary/[0.03] transition-colors duration-500" style={staggerStyle(i + 1, pathVisible, { delay: 0.08 })}>
                  <span className="absolute top-0 left-0 h-px w-0 group-hover:w-full bg-primary transition-all duration-500" />
                  <h3 className="font-serif text-2xl sm:text-3xl tracking-tight mb-3">{d.t}</h3>
                  <p className="text-muted-foreground leading-relaxed">{d.d}</p>
                </article>
              ))}
            </div>
            <div className="mt-12" style={staggerStyle(4, pathVisible)}>
              <Button asChild size="lg" className="group rounded-none text-mono uppercase px-8 py-6">
                <Link to="/contact">
                  Find your upside
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default MiClubCaseStudyPage;
