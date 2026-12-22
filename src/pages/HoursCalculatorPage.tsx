import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { STRATEGY_CALL_URL } from "@/lib/links";
import { TASKS, Task, WORK_WEEKS, calcHours } from "@/lib/hoursCalc";

const RATES = { min: 10, max: 150 };

const HoursCalculatorPage = () => {
  const { t, i18n } = useTranslation();
  const [hours, setHours] = useState<Record<Task, number>>({ followUp: 0, dataEntry: 0, scheduling: 0, documents: 0, invoicing: 0, reporting: 0 });
  const [rate, setRate] = useState(30);
  const [share, setShare] = useState(50);

  const r = calcHours({ hours, rate, share });
  const n = (v: number) => v.toLocaleString(i18n.language === "ar" ? "en-US" : i18n.language);
  const money = (v: number) => `$${v.toLocaleString("en-US")}`;
  const summary = r.top
    ? t("calc.summary", { hours: n(r.week), cost: money(r.yearCost), task: t(`calc.tasks.${r.top}.name`) })
    : "";
  const bookUrl = summary ? `${STRATEGY_CALL_URL}?notes=${encodeURIComponent(summary)}` : STRATEGY_CALL_URL;
  const range = "w-full h-6 cursor-pointer accent-[hsl(var(--primary))]";

  return (
    <SiteLayout hideCTA>
      <SEO title={t("calc.seoTitle")} description={t("calc.seoDesc")} canonicalUrl="https://www.flowtheoryai.com/hours-calculator" />
      <section className="pt-20 pb-24 sm:pb-32">
        <div className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px]">
          <h1 className="text-heading max-w-4xl">
            {t("calc.titleA")} <span className="text-gradient italic font-light">{t("calc.titleB")}</span>
          </h1>
          <div className="accent-bar mt-6" />
          <p className="text-subheading max-w-2xl mt-8">{t("calc.intro")}</p>

          <div className="grid grid-cols-12 gap-x-0 lg:gap-x-10 gap-y-12 mt-14 items-start">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="text-xl font-medium">{t("calc.question")}</h2>
              <p className="text-muted-foreground mt-2">{t("calc.questionHelp")}</p>
              <div className="mt-6">
                {TASKS.map((k) => (
                  <div key={k} className="py-5 border-t border-foreground/10">
                    <div className="flex items-baseline justify-between gap-4">
                      <label htmlFor={`calc-${k}`} className="font-medium">{t(`calc.tasks.${k}.name`)}</label>
                      <output htmlFor={`calc-${k}`} className="tabular-nums whitespace-nowrap">{t("calc.hoursValue", { n: hours[k] })}</output>
                    </div>
                    <p id={`calc-${k}-help`} className="text-sm text-muted-foreground mt-1 mb-2">{t(`calc.tasks.${k}.help`)}</p>
                    <input
                      id={`calc-${k}`}
                      type="range"
                      min={0}
                      max={60}
                      step={1}
                      value={hours[k]}
                      aria-describedby={`calc-${k}-help`}
                      aria-valuetext={t("calc.hoursValue", { n: hours[k] })}
                      onChange={(e) => setHours((h) => ({ ...h, [k]: Number(e.target.value) }))}
                      className={range}
                    />
                  </div>
                ))}
                <div className="py-5 border-t border-foreground/25">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <label htmlFor="calc-rate" className="font-medium">{t("calc.rate")}</label>
                    <output htmlFor="calc-rate" dir="ltr" className="tabular-nums">{money(rate)}</output>
                  </div>
                  <input id="calc-rate" type="range" min={RATES.min} max={RATES.max} step={5} value={rate} aria-valuetext={money(rate)} onChange={(e) => setRate(Number(e.target.value))} className={range} />
                </div>
                <div className="py-5 border-t border-foreground/10">
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor="calc-share" className="font-medium">{t("calc.share")}</label>
                    <output htmlFor="calc-share" dir="ltr" className="tabular-nums">{share}%</output>
                  </div>
                  <p id="calc-share-help" className="text-sm text-muted-foreground mt-1 mb-2">{t("calc.shareHelp")}</p>
                  <input id="calc-share" type="range" min={10} max={90} step={5} value={share} aria-valuetext={`${share}%`} aria-describedby="calc-share-help" onChange={(e) => setShare(Number(e.target.value))} className={range} />
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-24">
              <div className="border border-foreground/15 bg-card/60 p-6 md:p-10" aria-live="polite">
                {!r.top ? (
                  <p className="text-lg text-foreground/75">{t("calc.empty")}</p>
                ) : (
                  <>
                    <p className="text-muted-foreground">{t("calc.costLabel")}</p>
                    <p dir="ltr" className="font-serif text-5xl md:text-6xl mt-2 tabular-nums rtl:text-right">{money(r.yearCost)}</p>
                    <p className="text-muted-foreground mt-3">{t("calc.costDetail", { week: n(r.week), year: n(r.yearHours) })}</p>
                    <div className="border-t border-foreground/15 mt-7 pt-7">
                      <p>{t("calc.back", { share, hours: n(r.backWeek), cost: money(r.backCost) })}</p>
                    </div>
                    <div className="border-t border-foreground/15 mt-7 pt-7">
                      <h2 className="font-medium">{t("calc.startWith", { task: t(`calc.tasks.${r.top}.name`) })}</h2>
                      <p className="text-foreground/75 mt-2">{t(`calc.tasks.${r.top}.fix`)}</p>
                    </div>
                    <Button asChild size="lg" className="mt-8 rounded-none w-full whitespace-normal h-auto py-4">
                      <a href={bookUrl} target="_blank" rel="noopener noreferrer">
                        {t("common.bookStrategyCall")} <ArrowRight className="w-4 h-4 ms-2 shrink-0 rtl:rotate-180" />
                      </a>
                    </Button>
                    <p className="text-sm text-muted-foreground mt-4">{t("calc.bookNote")}</p>
                  </>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-5">{t("calc.method", { weeks: WORK_WEEKS })}</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default HoursCalculatorPage;
