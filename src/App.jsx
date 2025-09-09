import React, { Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useThemeStore, useLanguageStore } from "./lib/store";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import LoadingSpinner from "./components/ui/LoadingSpinner";

// Lazy load pages for code splitting
const Home = React.lazy(() => import("./features/home/Home"));
const Services = React.lazy(() => import("./features/services/Services"));
const ServiceDetail = React.lazy(
  () => import("./features/services/ServiceDetail")
);
const CaseStudies = React.lazy(
  () => import("./features/case-studies/CaseStudies")
);
const CaseStudyDetail = React.lazy(
  () => import("./features/case-studies/CaseStudyDetail")
);
const Blog = React.lazy(() => import("./features/blog/Blog"));
const BlogPost = React.lazy(() => import("./features/blog/BlogPost"));
const About = React.lazy(() => import("./features/about/About"));
const Events = React.lazy(() => import("./features/events/Events"));
const Contact = React.lazy(() => import("./features/contact/Contact"));
const Careers = React.lazy(() => import("./features/careers/Careers"));
const NotFound = React.lazy(() => import("./components/pages/NotFound"));

function App() {
  const { i18n } = useTranslation();
  const { theme } = useThemeStore();
  const { language } = useLanguageStore();

  // Apply theme to document
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Apply language and direction to document
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    i18n.changeLanguage(language);
  }, [language, i18n]);

  return (
    <Router>
      <div className="min-h-screen bg-brand-bg dark:bg-brand-ink transition-colors duration-300">
        <Header />

        <main className="pt-16 lg:pt-20">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/about" element={<About />} />
              <Route path="/events" element={<Events />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
