import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "../../lib/store";
import Button from "../ui/Button";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();
  const { language } = useLanguageStore();
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const isRTL = language === "ar";

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.services"), href: "/services" },
    { name: t("nav.caseStudies"), href: "/case-studies" },
    { name: t("nav.about"), href: "/about" },
  ];

  const services = [
    { name: t("services.branding.title"), href: "/services/branding" },
    {
      name: t("services.digitalMarketing.title"),
      href: "/services/digital-marketing",
    },
    { name: t("services.production.title"), href: "/services/production" },
    { name: t("services.development.title"), href: "/services/development" },
  ];

  const socialLinks = [
    { name: "Facebook", href: "#", icon: "facebook" },
    { name: "Twitter", href: "#", icon: "twitter" },
    { name: "LinkedIn", href: "#", icon: "linkedin" },
    { name: "Instagram", href: "#", icon: "instagram" },
  ];

  const getSocialIcon = (iconName) => {
    const icons = {
      facebook: <Facebook className="w-5 h-5" />,
      twitter: <Twitter className="w-5 h-5" />,
      linkedin: <Linkedin className="w-5 h-5" />,
      instagram: <Instagram className="w-5 h-5" />,
    };
    return icons[iconName] || null;
  };

  return (
    <footer className="bg-brand-ink dark:bg-brand-ink text-brand-bg dark:text-brand-bg border-t-4 border-brand-primary">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className={`flex items-center mb-6 ${isRTL ? "space-x-reverse space-x-2" : "space-x-2"}`}
            >
              <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold">Marketing</span>
            </Link>
            <p className="text-brand-neutral dark:text-brand-neutral mb-6 leading-relaxed">
              {t("footer.description")}
            </p>
            <div
              className={`flex ${isRTL ? "space-x-reverse space-x-4" : "space-x-4"}`}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white transition-colors duration-200 rounded-lg"
                  aria-label={social.name}
                >
                  {getSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-brand-neutral dark:text-brand-neutral hover:text-brand-bg dark:hover:text-brand-bg transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              {t("footer.services")}
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-brand-neutral dark:text-brand-neutral hover:text-brand-bg dark:hover:text-brand-bg transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              {t("footer.newsletter.title")}
            </h3>
            <p className="text-brand-neutral dark:text-brand-neutral mb-4">
              {t(
                "footer.newsletter.subtitle",
                "Stay updated with our latest news and insights"
              )}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("footer.newsletter.placeholder")}
                className="w-full px-4 py-3 bg-transparent border border-brand-neutral dark:border-brand-neutral rounded-lg text-brand-ink dark:text-brand-ink placeholder-brand-neutral dark:placeholder-brand-neutral focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                required
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                className="w-full"
                disabled={isSubscribed}
              >
                {isSubscribed
                  ? t("footer.newsletter.success")
                  : t("footer.newsletter.button")}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-brand-neutral dark:border-brand-neutral">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-brand-neutral dark:text-brand-neutral text-sm">
              © {new Date().getFullYear()} Marketing. {t("footer.copyright")}
            </p>
            <div
              className={`flex ${isRTL ? "space-x-reverse space-x-6" : "space-x-6"}`}
            >
              <Link
                to="/privacy"
                className="text-brand-neutral dark:text-brand-neutral hover:text-brand-bg dark:hover:text-brand-bg text-sm transition-colors duration-200"
              >
                {t("footer.privacy")}
              </Link>
              <Link
                to="/terms"
                className="text-brand-neutral dark:text-brand-neutral hover:text-brand-bg dark:hover:text-brand-bg text-sm transition-colors duration-200"
              >
                {t("footer.terms")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
