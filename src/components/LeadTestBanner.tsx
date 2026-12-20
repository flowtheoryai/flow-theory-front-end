import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { LEAD_TEST_PATH } from "@/lib/links";

export const LeadTestBanner = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal();
  return (
    <section className="py-16 sm:py-20">
      <div ref={ref} className="container mx-auto px-6 md:px-20 lg:px-28 max-w-[1600px]">
        <div
          className="border border-primary/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          style={staggerStyle(0, isVisible)}
        >
          <div className="max-w-2xl">
            <span className="text-mono text-primary/70 block mb-3">{t("leadTest.bannerEyebrow")}</span>
            <h2 className="text-2xl md:text-3xl font-medium">{t("leadTest.bannerTitle")}</h2>
            <p className="text-muted-foreground mt-3">{t("leadTest.bannerBody")}</p>
          </div>
          <Link
            to={LEAD_TEST_PATH}
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition whitespace-nowrap"
          >
            {t("leadTest.bannerCta")} <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};
