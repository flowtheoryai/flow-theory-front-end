import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DEMO_PATH, HOURS_CALC_PATH } from "@/lib/links";

export const TryItBanner = () => {
  const { t } = useTranslation();
  const items = [
    { to: DEMO_PATH, title: t("tryIt.demoTitle"), body: t("tryIt.demoBody"), cta: t("tryIt.demoCta") },
    { to: HOURS_CALC_PATH, title: t("tryIt.calcTitle"), body: t("tryIt.calcBody"), cta: t("tryIt.calcCta") },
  ];
  return (
    <section className="pb-16 sm:pb-20">
      <div className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px] grid md:grid-cols-2 gap-6">
        {items.map((x) => (
          <Link key={x.to} to={x.to} className="group border border-foreground/15 rounded-2xl p-8 md:p-10 flex flex-col hover:border-primary/60 transition-colors">
            <h2 className="text-2xl font-medium">{x.title}</h2>
            <p className="text-muted-foreground mt-3 mb-6">{x.body}</p>
            <span className="mt-auto inline-flex items-center font-medium text-primary">
              {x.cta} <ArrowRight className="w-4 h-4 ms-2 rtl:rotate-180" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
