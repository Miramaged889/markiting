import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Sparkles,
  Zap,
} from "lucide-react";

const Contact = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: t("contact.info.address.title"),
      details: t("contact.info.address.details"),
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: t("contact.info.phone.title"),
      details: t("contact.info.phone.details"),
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: t("contact.info.email.title"),
      details: t("contact.info.email.details"),
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: t("contact.info.hours.title"),
      details: t("contact.info.hours.details"),
    },
  ];

  return (
    <div className="min-h-screen" dir={isRTL ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section className="relative section-padding bg-gray-900 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1516387938699-a93567ec168e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-black/60 dark:bg-black/70"></div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 opacity-40 dark:opacity-30">
          <motion.div
            className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-brand-primary/30 to-orange-500/30 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-l from-brand-primary/30 to-orange-500/30 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            className="text-center max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center px-6 py-3 mb-8 bg-white/80 dark:bg-brand-primary/10 backdrop-blur-md border border-brand-primary/30 dark:border-brand-primary/20 rounded-full text-brand-primary dark:text-brand-primary text-sm font-medium shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={isRTL ? "ml-2" : "mr-2"}
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
              {t("contact.title")}
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white dark:text-white mb-8 leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.span
                className="block bg-gradient-to-r from-white via-brand-primary to-orange-600 dark:from-white dark:via-brand-primary dark:to-brand-primary bg-clip-text text-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5 }}
              >
                {t("nav.contact")}
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-white/90 dark:text-white/90 leading-relaxed max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.01 }}
            >
              {t("contact.hero.subtitle")}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding  dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-white dark:bg-gray-900 border border-brand-neutral dark:border-brand-primary/20 shadow-xl hover:shadow-2xl transition-all duration-300 rounded-2xl">
                <div
                  className={`flex items-center gap-4 mb-8 ${isRTL ? "flex-row" : ""}`}
                >
                  <motion.div
                    className="w-14 h-14 bg-gradient-to-r from-brand-primary to-orange-600 rounded-xl flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Send className="w-7 h-7 text-white" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-brand-ink dark:text-brand-bg">
                    {t("contact.form.title")}
                  </h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className={`block text-sm font-semibold text-brand-ink dark:text-brand-bg mb-3 ${isRTL ? "text-right" : "text-left"}`}
                      >
                        {t("contact.form.name")} *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className={`w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-brand-neutral dark:border-brand-primary/30 rounded-xl text-brand-ink dark:text-brand-bg placeholder-brand-neutral dark:placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-primary/20 dark:focus:ring-brand-primary/20 focus:border-brand-primary dark:focus:border-brand-primary transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg ${isRTL ? "text-right" : "text-left"}`}
                        placeholder={t("contact.form.namePlaceholder")}
                      />
                    </div>
                    <div>
                      <label
                        className={`block text-sm font-semibold text-brand-ink dark:text-brand-bg mb-3 ${isRTL ? "text-right" : "text-left"}`}
                      >
                        {t("contact.form.email")} *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className={`w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-brand-neutral dark:border-brand-primary/30 rounded-xl text-brand-ink dark:text-brand-bg placeholder-brand-neutral dark:placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-primary/20 dark:focus:ring-brand-primary/20 focus:border-brand-primary dark:focus:border-brand-primary transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg ${isRTL ? "text-right" : "text-left"}`}
                        placeholder={t("contact.form.emailPlaceholder")}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      className={`block text-sm font-semibold text-brand-ink dark:text-brand-bg mb-3 ${isRTL ? "text-right" : "text-left"}`}
                    >
                      {t("contact.form.company")}
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-brand-neutral dark:border-brand-primary/30 rounded-xl text-brand-ink dark:text-brand-bg placeholder-brand-neutral dark:placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-primary/20 dark:focus:ring-brand-primary/20 focus:border-brand-primary dark:focus:border-brand-primary transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg ${isRTL ? "text-right" : "text-left"}`}
                      placeholder={t("contact.form.companyPlaceholder")}
                    />
                  </div>
                  <div>
                    <label
                      className={`block text-sm font-semibold text-brand-ink dark:text-brand-bg mb-3 ${isRTL ? "text-right" : "text-left"}`}
                    >
                      {t("contact.form.message")} *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className={`w-full px-5 py-4 bg-white dark:bg-gray-800 border-2 border-brand-neutral dark:border-brand-primary/30 rounded-xl text-brand-ink dark:text-brand-bg placeholder-brand-neutral dark:placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-primary/20 dark:focus:ring-brand-primary/20 focus:border-brand-primary dark:focus:border-brand-primary transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg resize-none ${isRTL ? "text-right" : "text-left"}`}
                      placeholder={t("contact.form.messagePlaceholder")}
                    />
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full bg-gradient-to-r from-brand-primary to-orange-600 hover:from-orange-600 hover:to-brand-primary shadow-xl hover:shadow-2xl transition-all duration-300 py-4 text-lg font-semibold rounded-xl"
                    >
                      <span
                        className={`flex items-center justify-center gap-3 ${isRTL ? "flex-row" : ""}`}
                      >
                        <motion.div
                          animate={{ x: isRTL ? [-5, 0, -5] : [0, 5, 0] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <Send className="w-5 h-5" />
                        </motion.div>
                        {t("contact.form.send")}
                      </span>
                    </Button>
                  </motion.div>
                </form>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-8">
                <div className={isRTL ? "text-right" : "text-left"}>
                  <h2 className="text-3xl font-bold text-brand-ink dark:text-brand-bg mb-6">
                    {t("contact.info.title")}
                  </h2>
                  <p className="text-lg text-brand-ink dark:text-gray-300 leading-relaxed mb-8">
                    {t("contact.info.subtitle")}
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <Card className="p-6 bg-white dark:bg-gray-900 border border-brand-neutral dark:border-brand-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
                        <div
                          className={`flex items-start gap-5 ${isRTL ? "flex-row" : ""}`}
                        >
                          <motion.div
                            className="w-16 h-16 bg-gradient-to-r from-brand-primary/10 to-orange-500/10 dark:from-brand-primary/20 dark:to-orange-500/20 rounded-xl flex items-center justify-center text-brand-primary dark:text-brand-primary shadow-md"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            {info.icon}
                          </motion.div>
                          <div
                            className={`flex-1 ${isRTL ? "text-right" : "text-left"}`}
                          >
                            <h3 className="text-lg font-semibold text-brand-ink dark:text-brand-bg mb-2">
                              {info.title}
                            </h3>
                            <p className="text-brand-ink dark:text-gray-300 break-words">
                              {info.details}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Map Placeholder */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 bg-white dark:bg-gray-900 border border-brand-neutral dark:border-brand-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
                    <div
                      className={`flex items-center gap-4 mb-6 ${isRTL ? "flex-row" : ""}`}
                    >
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-r from-brand-primary/10 to-orange-500/10 dark:from-brand-primary/20 dark:to-orange-500/20 rounded-xl flex items-center justify-center text-brand-primary dark:text-brand-primary shadow-md"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <MapPin className="w-7 h-7" />
                      </motion.div>
                      <h3 className="text-lg font-semibold text-brand-ink dark:text-brand-bg">
                        {t("contact.map.title")}
                      </h3>
                    </div>
                    <div className="w-full h-48 bg-gradient-to-br from-brand-bg to-brand-neutral dark:from-gray-800 dark:to-gray-700 rounded-xl flex items-center justify-center border-2 border-brand-neutral dark:border-brand-primary/20 shadow-inner">
                      <div className="text-center">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <MapPin className="w-12 h-12 text-brand-primary/60 dark:text-brand-primary/40 mx-auto mb-2" />
                        </motion.div>
                        <p className="text-brand-neutral dark:text-gray-400 font-medium">
                          {t("contact.map.placeholder")}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
