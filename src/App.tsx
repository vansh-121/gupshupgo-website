import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import LoadingSkeleton from "@/components/landing/LoadingSkeleton";
import ScrollToTop from "@/components/layout/ScrollToTop";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const DeleteAccount = lazy(() => import("./pages/DeleteAccount"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Support = lazy(() => import("./pages/Support"));
const BlogIndex = lazy(() => import("./pages/BlogIndex"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const CompareIndex = lazy(() => import("./pages/CompareIndex"));
const CompareWhatsApp = lazy(() => import("./pages/CompareWhatsApp"));
const CompareTelegram = lazy(() => import("./pages/CompareTelegram"));
const ProPage = lazy(() => import("./pages/ProPage"));
const PrivacyTools = lazy(() => import("./pages/PrivacyTools"));
const Changelog = lazy(() => import("./pages/Changelog"));
const PublicProfile = lazy(() => import("./pages/PublicProfile"));

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider
    attribute="class"
    defaultTheme="system"
    enableSystem
    storageKey="gsg-theme"
    disableTransitionOnChange
  >
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<LoadingSkeleton />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/delete-account" element={<DeleteAccount />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/support" element={<Support />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/compare" element={<CompareIndex />} />
              <Route path="/gupshupgo-vs-whatsapp" element={<CompareWhatsApp />} />
              <Route path="/gupshupgo-vs-telegram" element={<CompareTelegram />} />
              <Route path="/pro" element={<ProPage />} />
              <Route path="/open/pro" element={<ProPage />} />
              <Route path="/tools" element={<PrivacyTools />} />
              <Route path="/changelog" element={<Changelog />} />
              <Route path="/u/:username" element={<PublicProfile />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
