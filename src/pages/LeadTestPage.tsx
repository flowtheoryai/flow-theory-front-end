import { useState } from "react";
import { Loader2, ArrowRight, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LEAD_TEST_API, STRATEGY_CALL_URL } from "@/lib/links";

const INDUSTRIES = ["realEstate", "homeServices", "law", "propertyMgmt", "insurance", "accounting", "agencies", "other"] as const;

const LeadTestPage = () => {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", company: "", website: "", industry: "", fax: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const set = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()) || !form.website.trim().includes(".")) {
      setError(t("leadTest.invalid"));
      return;
    }
    setState("sending");
    try {
      const r = await fetch(LEAD_TEST_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          industry: form.industry ? t(`leadTest.industries.${form.industry}`, { lng: "en" }) : "",
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setState("done");
    } catch {
      setState("error");
    }
  };

  const input =
    "w-full bg-transparent border-0 border-b border-foreground/20 rounded-none px-0 py-4 text-lg text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-colors";
  const steps = t("leadTest.steps", { returnObjects: true }) as string[];

  return (
    <SiteLayout hideCTA>
      <SEO
        title={t("leadTest.seoTitle")}
        description={t("leadTest.seoDesc")}
        canonicalUrl="https://www.flowtheoryai.com/free-test"
      />
      <section className="pt-32 pb-24 sm:pb-32">
        <div className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px]">
          <div className="grid grid-cols-12 gap-6 md:gap-10">
            <div className="col-span-12 lg:col-span-5">
              <h1 className="text-heading">
                {t("leadTest.titleA")}
                <br />
                <span className="text-gradient italic font-light">{t("leadTest.titleB")}</span>
              </h1>
              <div className="accent-bar mt-6" />
              <p className="text-subheading text-muted-foreground max-w-md mt-8">{t("leadTest.intro")}</p>
              <ol className="mt-10 space-y-4 max-w-md">
                {Array.isArray(steps) &&
                  steps.map((s, i) => (
                    <li key={i} className="flex gap-4 text-foreground/80">
                      <span className="text-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                      <span>{s}</span>
                    </li>
                  ))}
              </ol>
            </div>

            <div className="col-span-12 lg:col-span-7 lg:pl-10 xl:pl-20">
              {state === "done" ? (
                <div className="border border-foreground/10 rounded-2xl p-10">
                  <Check className="w-10 h-10 text-primary mb-6" />
                  <h2 className="text-2xl md:text-3xl font-medium mb-4">{t("leadTest.doneTitle")}</h2>
                  <p className="text-muted-foreground mb-8">{t("leadTest.doneBody")}</p>
                  <Button asChild variant="outline">
                    <a href={STRATEGY_CALL_URL} target="_blank" rel="noopener noreferrer">
                      {t("common.bookStrategyCall")} <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                    <div>
                      <label htmlFor="lt-name" className="text-mono text-foreground/50 block">{t("leadTest.labels.name")}</label>
                      <input id="lt-name" name="name" value={form.name} onChange={set} maxLength={100} autoComplete="name" className={input} />
                    </div>
                    <div>
                      <label htmlFor="lt-email" className="text-mono text-foreground/50 block">{t("leadTest.labels.email")} *</label>
                      <input id="lt-email" name="email" type="email" required value={form.email} onChange={set} maxLength={200} autoComplete="email" className={input} />
                    </div>
                    <div>
                      <label htmlFor="lt-website" className="text-mono text-foreground/50 block">{t("leadTest.labels.website")} *</label>
                      <input id="lt-website" name="website" required value={form.website} onChange={set} maxLength={300} placeholder="yourcompany.com" className={input} />
                    </div>
                    <div>
                      <label htmlFor="lt-company" className="text-mono text-foreground/50 block">{t("leadTest.labels.company")}</label>
                      <input id="lt-company" name="company" value={form.company} onChange={set} maxLength={150} autoComplete="organization" className={input} />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="lt-industry" className="text-mono text-foreground/50 block">{t("leadTest.labels.industry")}</label>
                      <Select dir={i18n.dir()} value={form.industry} onValueChange={(industry) => setForm((f) => ({ ...f, industry }))}>
                        <SelectTrigger id="lt-industry" className={`${input} h-auto data-[placeholder]:text-foreground/30 focus-visible:ring-0`}>
                          <SelectValue placeholder={t("leadTest.choose")} />
                        </SelectTrigger>
                        <SelectContent>
                          {INDUSTRIES.map((k) => (
                            <SelectItem key={k} value={k}>{t(`leadTest.industries.${k}`)}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* Honeypot, hidden from people */}
                    <input name="fax" value={form.fax} onChange={set} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  </div>
                  {error && <p className="text-sm text-destructive mt-6">{error}</p>}
                  {state === "error" && <p className="text-sm text-destructive mt-6">{t("leadTest.failed")}</p>}
                  <Button type="submit" size="lg" className="mt-10" disabled={state === "sending"}>
                    {state === "sending" ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    {t("leadTest.submit")} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <p className="text-xs text-muted-foreground mt-4">{t("leadTest.fine")}</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default LeadTestPage;
