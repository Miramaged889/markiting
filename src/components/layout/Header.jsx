import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useThemeStore, useLanguageStore, useUIStore } from "../../lib/store";
import Button from "../ui/Button";
import { Moon, Sun, Menu, X } from "lucide-react";

const Header = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { theme, toggleTheme } = useThemeStore();
  const { language, toggleLanguage } = useLanguageStore();
  const { setActiveSection } = useUIStore();

  const isRTL = language === "ar";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: t("nav.home"), href: "/", key: "home" },
    { name: t("nav.services"), href: "/services", key: "services" },
    { name: t("nav.caseStudies"), href: "/case-studies", key: "case-studies" },
    { name: t("nav.blog"), href: "/blog", key: "blog" },
    { name: t("nav.about"), href: "/about", key: "about" },
    { name: t("nav.events"), href: "/events", key: "events" },
    { name: t("nav.contact"), href: "/contact", key: "contact" },
  ];

  const handleNavClick = (key) => {
    setActiveSection(key);
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-ink/95 backdrop-blur-md shadow-soft"
          : "bg-brand-ink/90 backdrop-blur-sm"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className={`flex items-center ${isRTL ? "space-x-reverse space-x-2" : "space-x-2"}`}
            onClick={() => handleNavClick("home")}
          >
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold text-white">Marketing</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className={`hidden lg:flex items-center ${isRTL ? "space-x-reverse space-x-8" : "space-x-8"}`}
          >
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => handleNavClick(item.key)}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.href
                    ? "text-brand-primary"
                    : "text-white hover:text-brand-primary"
                }`}
              >
                {item.name}
                {location.pathname === item.href && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-primary"
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Controls */}
          <div
            className={`flex items-center ${isRTL ? "space-x-reverse space-x-4" : "space-x-4"}`}
          >
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 text-white hover:text-brand-primary transition-colors duration-200"
              aria-label="Toggle language"
            >
              <span className="text-sm font-medium">
                {language === "ar" ? "EN" : "عربي"}
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-white hover:text-brand-primary transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>

            {/* CTA Button */}
            <Button
              variant="primary"
              size="sm"
              className="hidden lg:inline-flex"
            >
              {t("nav.contact")}
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-brand-primary transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden bg-brand-ink border-t border-gray-600"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-custom py-4">
              <nav
                className={`flex flex-col ${isRTL ? "space-y-reverse space-y-4" : "space-y-4"}`}
              >
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => handleNavClick(item.key)}
                    className={`text-base font-medium transition-colors duration-200 ${
                      location.pathname === item.href
                        ? "text-brand-primary"
                        : "text-white hover:text-brand-primary"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-gray-600">
                  <Button variant="primary" size="sm" className="w-full">
                    {t("nav.contact")}
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
