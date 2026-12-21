import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import aptLocatorLogo from "@/assets/apt-locator-logo.png";
import eenLogo from "@/assets/een-logo.png";
import eliteAutoLogo from "@/assets/elite-auto-logo.png";
import { SiteLayout } from "@/components/SiteLayout";
import { SEO } from "@/components/SEO";
import { useScrollReveal, staggerStyle } from "@/hooks/useScrollReveal";

const studies = [
  { to: "/case-studies/elite-auto-plus", name: "Elite Auto Plus", sector: "Car rental, Niger", logo: eliteAutoLogo, logoClass: "rounded-full bg-white p-1", result: "+23% fleet utilization in 90 days", desc: "Four AI agents watching the fleet, revenue, payments and daily operations." },
  { to: "/case-studies/apt-locator", name: "APT Locator", sector: "Apartment locating, United States", logo: aptLocatorLogo, logoClass: "", result: "Up to $120K a year and ~55 hours a week saved", desc: "Automated lead qualification, apartment matching and invoicing." },
  { to: "/case-studies/empower-estates-network", name: "Empower Estates Network", sector: "Real estate wholesaling", logo: eenLogo, logoClass: "rounded-sm", result: "We fixed their sales engine, then built their SaaS", desc: "No more duplicate seller calls and 3 to 5x faster buyer outreach, then ARVYX, a property analysis platform connected to GoHighLevel." },
];

const CaseStudiesIndex = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  return (
    <SiteLayout>
      <SEO title="Client Case Studies" description="How Flow Theory AI clients saved time and money with automation, better systems and AI." canonicalUrl="https://www.flowtheoryai.com/case-studies" />
      <section className="pt-14 pb-20 sm:pb-28">
        <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-14 max-w-4xl" style={staggerStyle(0, isVisible)}>
              <h1 className="text-hero-fit font-serif">Case studies</h1>
              <div className="accent-bar mt-6" />
              <p className="text-subheading mt-8">Real businesses, the problem we found, what we built and what changed.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/30 border border-border/40">
              {studies.map((s, i) => (
                <Link key={s.to} to={s.to} className="relative bg-background p-8 lg:p-10 group hover:bg-primary/[0.03] transition-colors duration-500 flex flex-col" style={staggerStyle(i + 1, isVisible, { delay: 0.08 })}>
                  <span className="absolute top-0 left-0 h-px w-0 group-hover:w-full bg-primary transition-all duration-500" />
                  <div className="h-20 mb-8 flex items-center">
                    <img src={s.logo} alt={s.name} className={`max-h-20 w-auto ${s.logoClass}`} loading="lazy" />
                  </div>
                  <span className="text-sm text-muted-foreground">{s.sector}</span>
                  <h2 className="font-serif text-3xl tracking-tight mt-1 mb-3">{s.name}</h2>
                  <p className="text-primary font-semibold mb-3">{s.result}</p>
                  <p className="text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-mono text-xs text-primary">
                    Read the case study <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default CaseStudiesIndex;
