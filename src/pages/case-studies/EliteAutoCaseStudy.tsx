import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Car, TrendingUp, Wallet, ClipboardList } from "lucide-react";
import eliteAutoLogo from "@/assets/elite-auto-logo.png";
import { CaseStudyTemplate, CornerTicks, type CaseStudyData } from "@/components/case-study/CaseStudyTemplate";
import { cn } from "@/lib/utils";

const agents = [
  { k: "fleet", name: "Fleet", icon: Car, x: 90, y: 70, event: "Vehicle 14 is 2 hours overdue. Follow-up sent to the client.", },
  { k: "rev", name: "Revenue", icon: TrendingUp, x: 470, y: 70, event: "Bookings are 8% under today's target. Founders notified.", },
  { k: "pay", name: "Payments", icon: Wallet, x: 90, y: 250, event: "An invoice passed 14 days unpaid. Reminder sequence started.", },
  { k: "ops", name: "Operations", icon: ClipboardList, x: 470, y: 250, event: "Morning briefing assembled from live data and delivered.", },
];

const HeroVisual = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % agents.length), 3200);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const a = agents[active];
  const hub = { x: 280, y: 160 };

  return (
    <div className="relative border border-border/60 bg-background/60 backdrop-blur-sm p-5 sm:p-7">
      <CornerTicks />
      <div className="relative">
        <svg viewBox="0 0 560 320" className="w-full h-auto" aria-hidden="true">
          {agents.map((g, i) => (
            <path
              key={g.k}
              id={`elite-path-${g.k}`}
              d={`M${g.x} ${g.y} L${hub.x} ${hub.y}`}
              stroke={i === active ? "hsl(var(--primary))" : "hsl(var(--foreground) / 0.15)"}
              strokeWidth={i === active ? 2 : 1}
              strokeDasharray={i === active ? "0" : "4 6"}
              style={{ transition: "stroke .4s" }}
            />
          ))}
          <circle cx={hub.x} cy={hub.y} r="62" fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary))" strokeWidth={2} />
          {!reduce && (
            <motion.circle cx={hub.x} cy={hub.y} r="62" fill="none" stroke="hsl(var(--primary))" initial={{ scale: 1, opacity: 0.6 }} animate={{ scale: 1.35, opacity: 0 }} transition={{ duration: 2, repeat: Infinity }} style={{ transformOrigin: `${hub.x}px ${hub.y}px` }} />
          )}
          <text x={hub.x} y={hub.y - 4} textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fill="hsl(var(--foreground))">Intelligence</text>
          <text x={hub.x} y={hub.y + 18} textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fill="hsl(var(--foreground))">layer</text>
          {!reduce && (
            <motion.circle
              key={`pulse-${active}`}
              r="6"
              fill="hsl(var(--primary))"
              style={{ offsetPath: `path("M${a.x} ${a.y} L${hub.x} ${hub.y}")` } as React.CSSProperties}
              initial={{ offsetDistance: "0%" }}
              animate={{ offsetDistance: "100%" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          )}
        </svg>
        {agents.map((g, i) => {
          const Icon = g.icon;
          return (
            <button
              key={g.k}
              onClick={() => { setActive(i); setPaused(true); }}
              aria-pressed={i === active}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-3 border rounded-sm text-sm font-semibold transition-all duration-300",
                i === active ? "bg-primary/10 border-primary/50 text-primary" : "bg-background border-border/50 text-muted-foreground hover:text-foreground",
              )}
              style={{ left: `${(g.x / 560) * 100}%`, top: `${(g.y / 320) * 100}%` }}
            >
              <Icon className="h-4 w-4" /> {g.name}
            </button>
          );
        })}
      </div>
      <div className="mt-5 border border-border/50 bg-background/80 p-4 min-h-[76px]">
        <span className="text-xs font-semibold text-primary block mb-1">{a.name} agent, acting on its own</span>
        <AnimatePresence mode="wait">
          <motion.p key={a.k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="text-sm text-foreground/90">
            {a.event}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

const data: CaseStudyData = {
  slug: "elite-auto-plus",
  company: "Elite Auto Plus",
  seoTitle: "Elite Auto Plus Case Study: 23% Higher Fleet Utilization in 90 Days",
  seoDescription: "How a car rental company in Niger raised fleet utilization 23%, cut its payment cycle by 18 days and reduced admin hours 60% with four AI agents.",
  logo: <img src={eliteAutoLogo} alt="Elite Auto Plus" className="h-20 w-auto rounded-full bg-white p-1" />,
  sector: "Car rental and fleet management, Niger",
  headline: (
    <>
      <span className="text-gradient">23% more</span> of the fleet on the road in 90 days
    </>
  ),
  intro:
    "Elite Auto Plus rents vehicles to corporate clients, NGOs and government contractors in Niger. The business was growing, but its tools didn't talk to each other and people filled the gaps. We connected those tools and put four AI agents to work inside them.",
  heroVisual: <HeroVisual />,
  heroCaption: "Four agents watch the business and act within limits the founders set. Select one to see it work.",
  stats: [
    { to: 23, prefix: "+", suffix: "%", label: "fleet utilization" },
    { to: 18, suffix: " days", label: "shorter payment collection cycle" },
    { to: 60, suffix: "%", label: "fewer daily admin hours" },
    { to: 2, suffix: " hrs", label: "a day back for the founders" },
  ],
  challengeTitle: "An infrastructure problem, not an effort problem",
  challengeIntro: "The team was doing everything right. Every update, follow-up and report just depended on a person remembering to do it.",
  challenges: [
    { t: "No live view of the fleet", d: "Overdue vehicles went unnoticed until someone checked, and cars sat idle because nobody could see availability." },
    { t: "Payments on memory", d: "Invoices could sit unpaid for weeks when the person handling follow-ups was busy with something else." },
    { t: "Reporting by hand", d: "Three to four hours of staff time a day went into logging, status updates and reports that were out of date when finished." },
  ],
  solutionsTitle: "Four agents, one intelligence layer",
  solutionsIntro: "We first mapped where the data lived and which decisions were made by hand, then connected the existing tools and deployed four agents. Select one to see how it works.",
  solutions: [
    {
      name: "Fleet agent",
      metric: "+23%",
      metricLabel: "fleet utilization",
      desc: "Watches the whole fleet in real time. When a car goes overdue it works out the priority and starts the follow-up itself.",
      flow: ["A vehicle passes its return time", "Priority assessed against the schedule", "Client follow-up sent automatically"],
    },
    {
      name: "Revenue and bookings agent",
      metric: "Same day",
      metricLabel: "alerts when targets drift",
      desc: "Tracks daily bookings and revenue against targets, so the founders know about a dip the same day, not at month end.",
      flow: ["Bookings and revenue tracked live", "Compared with daily targets", "Founders told the moment it drifts"],
    },
    {
      name: "Payments agent",
      metric: "18 days",
      metricLabel: "faster collection",
      desc: "Monitors every open invoice. When an account passes a set threshold, a follow-up sequence starts. Nobody has to remember.",
      flow: ["An invoice passes its threshold", "Follow-up sequence starts", "Payment collected sooner"],
    },
    {
      name: "Operations agent",
      metric: "60%",
      metricLabel: "fewer admin hours",
      desc: "Removes the manual reporting layer. Daily briefings and status summaries are built from live data and delivered automatically.",
      flow: ["Live data from every system", "Briefings and summaries assembled", "Delivered to the team each morning"],
    },
  ],
  resultsTitle: "What changed in 90 days",
  resultsIntro: "The founders also gained something they never had: questions about the business, in plain language, answered from live data. All without hiring anyone.",
  results: [
    { big: "+23%", d: "fleet utilization, with idle vehicles deployed proactively" },
    { big: "18 days", d: "shorter average payment collection cycle" },
    { big: "60%", d: "fewer daily admin hours" },
    { big: "~2 hrs a day", d: "reclaimed by the founders" },
  ],
  beforeAfter: [
    { label: "The founders' morning", before: "Asking the team what's happening", after: "A briefing waiting before they ask" },
    { label: "Overdue vehicles", before: "Noticed when someone checks", after: "Followed up the moment they're late" },
    { label: "Unpaid invoices", before: "Chased from memory", after: "Followed up automatically, every time" },
  ],
  quote: {
    text: "Before, I was spending half my day just trying to understand what was happening in my own business. Now the system tells me before I even ask. I can actually focus on growing the company instead of running behind it.",
    by: "Almoctar Boubacar, founder, Elite Auto Plus",
  },
  closingTitle: "Built for them, owned by them",
  closing: "Everything runs on Elite Auto Plus's own tools and accounts, with no licensing fees to use their own system. If your business needs to watch, reason and act on its own, let's talk.",
};

const EliteAutoCaseStudy = () => <CaseStudyTemplate data={data} />;
export default EliteAutoCaseStudy;
