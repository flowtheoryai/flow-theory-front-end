import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import ServicesPage from "./pages/ServicesPage";
import AITransformationPage from "./pages/AITransformationPage";
import AIEngineeringPage from "./pages/AIEngineeringPage";
import AIAgentsPage from "./pages/AIAgentsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LeadTestPage from "./pages/LeadTestPage";
import DemoPage from "./pages/DemoPage";
import HoursCalculatorPage from "./pages/HoursCalculatorPage";
import IndustryPage from "./pages/IndustryPage";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import MiClubCaseStudyPage from "./pages/MiClubCaseStudyPage";
import CaseStudiesIndex from "./pages/case-studies/CaseStudiesIndex";
import AptLocatorCaseStudy from "./pages/case-studies/AptLocatorCaseStudy";
import EenCaseStudy from "./pages/case-studies/EenCaseStudy";
import EliteAutoCaseStudy from "./pages/case-studies/EliteAutoCaseStudy";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import PageTransition from "./components/PageTransition";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>

            <PageTransition>
              {(location) => (
            <>
            <ScrollToTop location={location} />
            <Routes location={location}>
              <Route path="/" element={<Index />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/ai-transformation" element={<AITransformationPage />} />
              <Route path="/services/ai-engineering" element={<AIEngineeringPage />} />
              <Route path="/services/ai-agents" element={<AIAgentsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/free-test" element={<LeadTestPage />} />
              <Route path="/demo" element={<DemoPage />} />
              <Route path="/hours-calculator" element={<HoursCalculatorPage />} />
              <Route path="/real-estate" element={<IndustryPage industry="realEstate" />} />
              <Route path="/law-firms" element={<IndustryPage industry="law" />} />
              <Route path="/case-studies" element={<CaseStudiesIndex />} />
              <Route path="/case-studies/miclub" element={<MiClubCaseStudyPage />} />
              <Route path="/case-studies/apt-locator" element={<AptLocatorCaseStudy />} />
              <Route path="/case-studies/empower-estates-network" element={<EenCaseStudy />} />
              <Route path="/case-studies/elite-auto-plus" element={<EliteAutoCaseStudy />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </>
              )}
            </PageTransition>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
