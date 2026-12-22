import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { StratumVideo } from "@/components/StratumVideo";
import { SlipsThrough } from "@/components/SlipsThrough";
import { LeadTestBanner } from "@/components/LeadTestBanner";
import { TryItBanner } from "@/components/TryItBanner";
import { Process } from "@/components/Process";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { SelectedWork } from "@/components/SelectedWork";
import { Stratum } from "@/components/Stratum";
import { Founders } from "@/components/Founders";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { SEO } from "@/components/SEO";
import { OrganizationSchema, WebsiteSchema } from "@/components/StructuredData";
import { BlogPreview } from "@/components/BlogPreview";
import { SiteLayout } from "@/components/SiteLayout";

const Index = () => (
  <SiteLayout>
    <SEO
      title="AI and Automation Consultancy"
      description="Flow Theory AI is an AI and automation consultancy: strategy, workflow automation, CRM and system integration, Managed AI and custom software, built in your own accounts. Book a free 30 minute Strategy Call."
      canonicalUrl="https://www.flowtheoryai.com/"
    />
    <OrganizationSchema />
    <WebsiteSchema />
    <Hero />
    <About />
    <StratumVideo />
    <ServiceCatalog />
    <SelectedWork />
    <SlipsThrough />
    <LeadTestBanner />
    <TryItBanner />
    <Process />
    <Testimonials />
    <Founders />
    <Stratum />
    <FAQ />
    <BlogPreview />
  </SiteLayout>
);

export default Index;
