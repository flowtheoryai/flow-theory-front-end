import { useRef, useState } from "react";
import { ArrowRight, Check, Loader2, Minus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { INQUIRY_DEMO_API, STRATEGY_CALL_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const SCENARIOS = ["apartments", "cars", "homeservices"] as const;
type Scenario = (typeof SCENARIOS)[number];
const MAX = 600;

interface DemoResult {
  need: Record<string, string | number | boolean | null>;
  options: { id: string; name: string; price: number; unit: string; why: string[]; miss: string[] }[];
  lead: { status: "hot" | "warm" | "urgent" | "needs_info" | "no_match" | "not_a_lead"; missing: string[] };
  reply: string;
  checked: boolean;
  lang: "en" | "fr" | "ar";
  ms: { read: number; total: number };
}

const Step = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <li className="grid grid-cols-[2.5rem_1fr] gap-2 py-6 border-t border-foreground/10 first:border-t-0 first:pt-0">
    <span className="text-mono text-primary pt-1">{String(n).padStart(2, "0")}</span>
    <div className="min-w-0">
      <h3 className="font-medium mb-3">{title}</h3>
      {children}
    </div>
  </li>
);

const DemoPage = () => {
  const { t, i18n } = useTranslation();
  const [scenario, setScenario] = useState<Scenario>("apartments");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<DemoResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const choose = (s: Scenario) => {
    setScenario(s);
    setMessage("");
    setResult(null);
    setError("");
    setState("idle");
  };

  const run = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    if (message.trim().length < 5) {
      setError(t("demo.errors.empty"));
      return;
    }
    setError("");
    setResult(null);
    setState("sending");
    try {
      const r = await fetch(INQUIRY_DEMO_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario, message: message.trim(), lang: i18n.language.slice(0, 2) }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(t(d.error === "slow_down" ? "demo.errors.slow" : d.error === "full_today" ? "demo.errors.full" : "demo.errors.failed"));
        setState("idle");
        return;
      }
      setResult(d as DemoResult);
      setState("done");
      if (window.innerWidth < 1024) requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch {
      setError(t("demo.errors.failed"));
      setState("idle");
    }
  };

  const examples = t(`demo.scenarios.${scenario}.examples`, { returnObjects: true }) as string[];
  const showValue = (k: string, v: string | number | boolean) => {
    if (typeof v === "boolean") return t(v ? "demo.yes" : "demo.no");
    if (k === "budget") return `$${Number(v).toLocaleString("en-US")}`;
    return t(`demo.values.${v}`, { defaultValue: String(v) });
  };
  const facts = result ? Object.entries(result.need).filter(([k, v]) => v !== null && !(k === "emergency" && v === false)) : [];

  return (
    <SiteLayout hideCTA>
      <SEO title={t("demo.seoTitle")} description={t("demo.seoDesc")} canonicalUrl="https://www.flowtheoryai.com/demo" />
      <section className="pt-20 pb-24 sm:pb-32">
        <div className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px]">
          <h1 className="text-heading max-w-4xl">
            {t("demo.titleA")} <span className="text-gradient italic font-light">{t("demo.titleB")}</span>
          </h1>
          <div className="accent-bar mt-6" />
          <p className="text-subheading max-w-2xl mt-8">{t("demo.intro")}</p>

          <div className="grid grid-cols-12 gap-x-0 lg:gap-x-10 gap-y-12 mt-14">
            <form onSubmit={run} className="col-span-12 lg:col-span-5">
              <fieldset>
                <legend className="font-medium mb-3">{t("demo.pick")}</legend>
                <div className="flex flex-wrap gap-2">
                  {SCENARIOS.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => choose(s)}
                      aria-pressed={scenario === s}
                      className={cn(
                        "px-4 py-2.5 text-sm border transition-colors",
                        scenario === s ? "border-primary text-primary bg-primary/10" : "border-foreground/20 text-foreground/75 hover:border-foreground/50",
                      )}
                    >
                      {t(`demo.scenarios.${s}.name`)}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label htmlFor="demo-message" className="font-medium block mt-8 mb-3">
                {t("demo.write")}
              </label>
              <textarea
                id="demo-message"
                dir="auto"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={MAX}
                rows={5}
                placeholder={t("demo.placeholder")}
                aria-describedby="demo-note"
                className="w-full bg-card/60 border border-foreground/20 p-4 text-base leading-relaxed placeholder:text-foreground/45 focus:outline-none focus:border-primary transition-colors resize-y"
              />
              <p className="text-sm text-muted-foreground mt-4 mb-2">{t("demo.orTry")}</p>
              <ul className="space-y-2">
                {Array.isArray(examples) &&
                  examples.map((x) => (
                    <li key={x}>
                      <button
                        type="button"
                        dir="auto"
                        onClick={() => setMessage(x)}
                        className="w-full text-start text-sm text-foreground/75 border border-foreground/10 px-4 py-3 hover:border-primary/60 hover:text-foreground transition-colors"
                      >
                        {x}
                      </button>
                    </li>
                  ))}
              </ul>
              {error && <p role="alert" className="text-sm text-destructive mt-5">{error}</p>}
              <Button type="submit" size="lg" className="mt-6 rounded-none px-8" disabled={state === "sending"}>
                {state === "sending" ? <Loader2 className="w-4 h-4 me-2 animate-spin" /> : null}
                {t(state === "sending" ? "demo.running" : "demo.run")}
              </Button>
              <p id="demo-note" className="text-sm text-muted-foreground mt-5 max-w-md">{t("demo.note")}</p>
            </form>

            <div ref={resultRef} className="col-span-12 lg:col-span-7 scroll-mt-24" aria-live="polite">
              <div className="border border-foreground/15 bg-card/40 p-6 md:p-10 min-h-[24rem]">
                {!result ? (
                  <div className="text-foreground/70 max-w-md">
                    <h2 className="text-xl font-medium text-foreground mb-4">{t("demo.emptyTitle")}</h2>
                    <ol className="space-y-3">
                      {(t("demo.emptySteps", { returnObjects: true }) as string[]).map((s, i) => (
                        <li key={s} className="flex gap-4">
                          <span className="text-mono text-primary pt-1">{String(i + 1).padStart(2, "0")}</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : (
                  <>
                    <p className="text-lg font-medium mb-8">
                      {t("demo.took", { s: (result.ms.total / 1000).toLocaleString(i18n.language, { maximumFractionDigits: 1 }) })}
                    </p>
                    <ol>
                      <Step n={1} title={t("demo.steps.read")}>
                        {result.lead.status === "not_a_lead" ? (
                          <p className="text-foreground/75">{t("demo.notALead")}</p>
                        ) : facts.length ? (
                          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                            {facts.map(([k, v]) => (
                              <div key={k} className="flex justify-between gap-4 border-b border-foreground/10 py-1.5 text-sm">
                                <dt className="text-muted-foreground">{t(`demo.fields.${k}`)}</dt>
                                <dd dir="auto" className="text-end">{showValue(k, v as string | number | boolean)}</dd>
                              </div>
                            ))}
                          </dl>
                        ) : (
                          <p className="text-foreground/75">{t("demo.nothingRead")}</p>
                        )}
                      </Step>
                      {result.lead.status !== "not_a_lead" && (
                        <Step n={2} title={t("demo.steps.match")}>
                          {result.options.length ? (
                            <ul className="space-y-3">
                              {result.options.map((o) => (
                                <li key={o.id} className="border border-foreground/15 p-4">
                                  <div className="flex flex-wrap justify-between gap-2">
                                    <span className="font-medium">{o.name}</span>
                                    <span dir="ltr">${o.price.toLocaleString("en-US")} / {t(`demo.units.${o.unit}`)}</span>
                                  </div>
                                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm">
                                    {o.why.map((w) => (
                                      <span key={w} className="inline-flex items-center gap-1.5 text-foreground/75"><Check className="w-3.5 h-3.5 text-primary" />{t(`demo.why.${w}`)}</span>
                                    ))}
                                    {o.miss.map((w) => (
                                      <span key={w} className="inline-flex items-center gap-1.5 text-muted-foreground"><Minus className="w-3.5 h-3.5" />{t(`demo.miss.${w}`)}</span>
                                    ))}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-foreground/75">{t(result.lead.status === "needs_info" ? "demo.tooEarly" : "demo.noMatch")}</p>
                          )}
                        </Step>
                      )}
                      <Step n={result.lead.status === "not_a_lead" ? 2 : 3} title={t("demo.steps.qualify")}>
                        <p>
                          <span className="font-medium text-primary">{t(`demo.status.${result.lead.status}.label`)}</span>{" "}
                          <span className="text-foreground/75">{t(`demo.status.${result.lead.status}.next`)}</span>
                        </p>
                      </Step>
                      {result.reply && (
                        <Step n={4} title={t("demo.steps.reply")}>
                          <blockquote dir={result.lang === "ar" ? "rtl" : "ltr"} className="bg-background border border-foreground/15 p-5 whitespace-pre-line leading-relaxed">
                            {result.reply}
                          </blockquote>
                          <p className="text-sm text-muted-foreground mt-3">{t(result.checked ? "demo.priceOk" : "demo.priceFixed")}</p>
                        </Step>
                      )}
                    </ol>
                    <div className="mt-8 pt-8 border-t border-foreground/15">
                      <p className="text-foreground/80 max-w-xl mb-5">{t("demo.after")}</p>
                      <Button asChild size="lg" variant="outline" className="rounded-none">
                        <a href={STRATEGY_CALL_URL} target="_blank" rel="noopener noreferrer">
                          {t("common.bookStrategyCall")} <ArrowRight className="w-4 h-4 ms-2 rtl:rotate-180" />
                        </a>
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default DemoPage;
