import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { SmoothNumber } from "@/components/SmoothNumber";
import { STRATEGY_CALL_URL } from "@/lib/links";
import { TASKS, Task, WORK_WEEKS, calcHours } from "@/lib/hoursCalc";

const RATES = { min: 10, max: 150 };

interface SliderRowProps {
  id: string;
  label: string;
  help?: string;
  value: number;
  min?: number;
  max: number;
  step?: number;
  dir: "ltr" | "rtl";
  show: (v: number) => string;
  onChange: (v: number) => void;
}

const SliderRow = ({ id, label, help, value, min = 0, max, step = 1, dir, show, onChange }: SliderRowProps) => (
  <div className="py-5 border-t border-foreground/10">
    <div className="flex items-baseline justify-between gap-4">
      <span id={`${id}-label`} className="font-medium">{label}</span>
      <span dir="auto" aria-hidden="true" className="tabular-nums whitespace-nowrap">{show(value)}</span>
    </div>
    {help && <p id={`${id}-help`} className="text-sm text-muted-foreground mt-1">{help}</p>}
    <Slider
      className="mt-2"
      value={[value]}
      min={min}
      max={max}
      step={step}
      dir={dir}
      onValueChange={([v]) => onChange(v)}
      thumbProps={{ id, "aria-labelledby": `${id}-label`, "aria-describedby": help ? `${id}-help` : undefined, "aria-valuetext": show(value) }}
    />
  </div>
);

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
                  <SliderRow
                    key={k}
                    id={`calc-${k}`}
                    label={t(`calc.tasks.${k}.name`)}
                    help={t(`calc.tasks.${k}.help`)}
                    value={hours[k]}
                    max={60}
                    dir={i18n.dir()}
                    show={(v) => t("calc.hoursValue", { n: v })}
                    onChange={(v) => setHours((h) => ({ ...h, [k]: v }))}
                  />
                ))}
                <SliderRow id="calc-rate" label={t("calc.rate")} value={rate} min={RATES.min} max={RATES.max} step={5} dir={i18n.dir()} show={money} onChange={setRate} />
                <SliderRow id="calc-share" label={t("calc.share")} help={t("calc.shareHelp")} value={share} min={10} max={90} step={5} dir={i18n.dir()} show={(v) => `${v}%`} onChange={setShare} />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-24">
              <div className="border border-foreground/15 bg-card/60 p-6 md:p-10" aria-live="polite">
                {!r.top ? (
                  <p className="text-lg text-foreground/75">{t("calc.empty")}</p>
                ) : (
                  <div className="animate-in fade-in-0 duration-300">
                    <p className="text-muted-foreground">{t("calc.costLabel")}</p>
                    <p dir="ltr" className="font-serif text-5xl md:text-6xl mt-2 tabular-nums rtl:text-right"><SmoothNumber value={r.yearCost} format={money} /></p>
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
                  </div>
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
