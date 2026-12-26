import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ToastStack } from "./components/UI";
import { Preloader, ScrollProgress, BackToTop, CompareBar, CustomCursor, MobileNav } from "./components/Chrome";

import Home from "./pages/Home";
import Listings from "./pages/Listings";
import PropertyDetail from "./pages/PropertyDetail";
import { Buy, Rent } from "./pages/BuyRent";
import Sell from "./pages/Sell";
import { Favorites, Compare } from "./pages/Saved";
import { AgentDirectory, AgentProfile } from "./pages/Agents";
import Locations from "./pages/Locations";
import Developments from "./pages/Developments";
import Mortgage from "./pages/Mortgage";
import About from "./pages/About";
import { BlogList, BlogDetail } from "./pages/Blog";
import Contact from "./pages/Contact";
import { NotFound, Profile } from "./pages/Misc";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

function Shell() {
  const location = useLocation();
  const reduce = useReducedMotion();

  return (
    <div className="surface flex min-h-screen flex-col">
      <ScrollToTop />
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="top" className="flex-1">
        {!reduce && (
          <motion.div key={`curtain-${location.pathname}`} className="pointer-events-none fixed inset-0 z-[150]" aria-hidden="true">
            <motion.div
              className="absolute inset-0 bg-[var(--navy)]"
              initial={{ y: "100%" }}
              animate={{ y: ["100%", "0%", "0%", "-100%"] }}
              transition={{ duration: 0.65, times: [0, 0.38, 0.62, 1], ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="absolute inset-0 bg-[var(--gold)]"
              initial={{ y: "100%" }}
              animate={{ y: ["100%", "0%", "0%", "-100%"] }}
              transition={{ duration: 0.65, delay: 0.06, times: [0, 0.38, 0.62, 1], ease: [0.76, 0, 0.24, 1] }}
            />
          </motion.div>
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/properties" element={<Listings />} />
              <Route path="/property/:slug" element={<PropertyDetail />} />
              <Route path="/buy" element={<Buy />} />
              <Route path="/rent" element={<Rent />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/agents" element={<AgentDirectory />} />
              <Route path="/agents/:id" element={<AgentProfile />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/developments" element={<Developments />} />
              <Route path="/mortgage" element={<Mortgage />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <div className="h-[68px] lg:hidden" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <CompareBar />
      <BackToTop />
      <MobileNav />
      <ToastStack />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </AppProvider>
  );
}
