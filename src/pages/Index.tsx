import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { SlipsThrough } from "@/components/SlipsThrough";
import { LeadTestBanner } from "@/components/LeadTestBanner";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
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
      title="No Lead, Request or File Slips Through"
      description="Flow Theory AI sets up the background systems that answer new inquiries in minutes, chase what's missing and keep clients updated, using the tools you already have. Book a free 30 minute Strategy Call."
      canonicalUrl="https://www.flowtheoryai.com/"
    />
    <OrganizationSchema />
    <WebsiteSchema />
    <Hero />
    <About />
    <SlipsThrough />
    <LeadTestBanner />
    <Process />
    <Testimonials />
    <Founders />
    <Services />
    <Stratum />
    <FAQ />
    <BlogPreview />
  </SiteLayout>
);

export default Index;
