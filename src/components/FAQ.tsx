import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";
import { useTranslation } from "react-i18next";

const keys = ["hire", "freelancer", "own", "tools", "price", "ai", "breaks", "larger"] as const;

export const FAQ = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const { t } = useTranslation();

  return (
    <section id="faq" className="py-24 sm:py-32 relative overflow-hidden section-3">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="text-mono text-primary/70 block mb-6" style={staggerStyle(0, isVisible)}>
              {t("faq.eyebrow")}
            </span>
            <h2 className="text-heading" style={staggerStyle(1, isVisible)}>
              {t("faq.titleA")}<br />
              <span className="text-gradient italic font-light">{t("faq.titleB")}</span>
            </h2>
            <div className="accent-bar mt-6" style={staggerStyle(2, isVisible)} />
          </div>
          <div className="lg:col-span-8" style={staggerStyle(3, isVisible, { distance: 20 })}>
            <Accordion type="single" collapsible className="border-t border-foreground/15">
              {keys.map((k) => (
                <AccordionItem key={k} value={k} className="border-b border-foreground/15">
                  <AccordionTrigger className="text-left font-display text-lg sm:text-xl tracking-tight hover:no-underline py-6">
                    {t(`faq.items.${k}.q`)}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                    {t(`faq.items.${k}.a`)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
};
