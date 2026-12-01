import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import EobConversionPage from "./pages/EobConversionPage";
import EraProcessingPage from "./pages/EraProcessingPage";
import AcceleratorPage from "./pages/AcceleratorPage";
import ContractIntelligencePage from "./pages/ContractIntelligencePage";
import WhyClaimArcPage from "./pages/WhyClaimArcPage";
import OurStoryPage from "./pages/OurStoryPage";
import ContactPage from "./pages/ContactPage";
import InsightsIndex from "./pages/InsightsIndex";
import InsightsDetail from "./pages/InsightsDetail";
import NotFound from "./pages/NotFound";
import VerticalFork from "./pages/VerticalFork";
import { MedCalculatorPage, MedFaqPage, MedPricingPage, MedUseCasesPage } from "./pages/MedicalResources";
import DentalHome from "./pages/dental/DentalHome";
import { DentalAcceleratorPage, DentalEobPage, DentalEraPage } from "./pages/dental/DentalServicePages";
import {
  DentalArticlePage,
  DentalCalculatorPage,
  DentalFaqPage,
  DentalInsightsPage,
  DentalOnboardingPage,
  DentalPaperCalculatorPage,
  DentalPricingPage,
  DentalUseCasesPage,
  DentalWhyPage,
} from "./pages/dental/DentalPages";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Analytics />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<VerticalFork />} />
          <Route path="/medical" element={<Index />} />
          <Route path="/eob-conversion" element={<EobConversionPage />} />
          <Route path="/era-processing" element={<EraProcessingPage />} />
          <Route path="/accelerator" element={<AcceleratorPage />} />
          <Route path="/contract-intelligence" element={<ContractIntelligencePage />} />
          <Route path="/why-claimarc" element={<WhyClaimArcPage />} />
          <Route path="/our-story" element={<OurStoryPage />} />
          <Route path="/insights" element={<InsightsIndex />} />
          <Route path="/insights/:slug" element={<InsightsDetail />} />
          <Route path="/pricing" element={<MedPricingPage />} />
          <Route path="/use-cases" element={<MedUseCasesPage />} />
          <Route path="/calculator" element={<MedCalculatorPage />} />
          <Route path="/faq" element={<MedFaqPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Dental */}
          <Route path="/dental" element={<DentalHome />} />
          <Route path="/dental/eob-conversion" element={<DentalEobPage />} />
          <Route path="/dental/era-processing" element={<DentalEraPage />} />
          <Route path="/dental/accelerator" element={<DentalAcceleratorPage />} />
          <Route path="/dental/calculator" element={<DentalCalculatorPage />} />
          <Route path="/dental/paper-calculator" element={<DentalPaperCalculatorPage />} />
          <Route path="/dental/use-cases" element={<DentalUseCasesPage />} />
          <Route path="/dental/pricing" element={<DentalPricingPage />} />
          <Route path="/dental/onboarding" element={<DentalOnboardingPage />} />
          <Route path="/dental/why-claimarc" element={<DentalWhyPage />} />
          <Route path="/dental/faq" element={<DentalFaqPage />} />
          <Route path="/dental/insights" element={<DentalInsightsPage />} />
          <Route path="/dental/insights/:slug" element={<DentalArticlePage />} />

          {/* Legacy short-link redirects */}
          <Route path="/about" element={<Navigate to="/why-claimarc" replace />} />
          <Route path="/leadership" element={<Navigate to="/our-story" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
