import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Router } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import FloatingBubbles from "./components/FloatingBubbles";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Accessibility from "./pages/Accessibility";
import ScrollToTop from "./components/ScrollToTop";
import MobileCTA from "./components/MobileCTA";
import CookieBanner from "./components/CookieBanner";
import Navigation from "./components/Navigation";

function AppRoutes() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/about"} component={About} />
      <Route path={"/services"} component={Services} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/privacy"} component={Privacy} />
      <Route path={"/terms"} component={Terms} />
      <Route path={"/accessibility"} component={Accessibility} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App({ ssrPath }: { readonly ssrPath?: string }) {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Router ssrPath={ssrPath}>
            {/* Skip link — keyboard users can bypass the nav on every page. */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
              style={{ color: "#43566b" }}
            >
              Skip to content
            </a>
            <FloatingBubbles />
            <Toaster />
            <ScrollToTop />
            <Navigation />
            <main
              id="main-content"
              tabIndex={-1}
              className="relative z-[2] focus:outline-none"
            >
              <AppRoutes />
            </main>
            <MobileCTA />
            <CookieBanner />
          </Router>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
