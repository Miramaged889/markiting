import React, { useState, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import {
  ArrowRight,
  CheckCircle,
  Sparkles,
  Zap,
  Target,
  TrendingUp,
  Users,
  Clock,
  Award,
  Filter,
  Search,
  ExternalLink,
  Star,
  BarChart3,
  Globe,
  Smartphone,
  ShoppingCart,
  Palette,
} from "lucide-react";

const CaseStudies = () => {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isRTL = i18n.dir() === "rtl";

  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    {
      key: "all",
      label: t("caseStudies.page.filters.all"),
      icon: <Filter className="w-4 h-4" />,
    },
    {
      key: "branding",
      label: t("caseStudies.page.filters.branding"),
      icon: <Palette className="w-4 h-4" />,
    },
    {
      key: "digitalMarketing",
      label: t("caseStudies.page.filters.digitalMarketing"),
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      key: "webDevelopment",
      label: t("caseStudies.page.filters.webDevelopment"),
      icon: <Globe className="w-4 h-4" />,
    },
    {
      key: "mobileApp",
      label: t("caseStudies.page.filters.mobileApp"),
      icon: <Smartphone className="w-4 h-4" />,
    },
    {
      key: "ecommerce",
      label: t("caseStudies.page.filters.ecommerce"),
      icon: <ShoppingCart className="w-4 h-4" />,
    },
  ];

  const caseStudies = t("caseStudies.data.caseStudies", {
    returnObjects: true,
  }).map((study, index) => ({
    ...study,
    image: [
      "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    ][index],
  }));

  const filteredCaseStudies =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((study) => study.category === activeFilter);

  const featuredCaseStudies = caseStudies.filter((study) => study.featured);

  return (
    <div className="min-h-screen" dir={isRTL ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section className="relative section-padding bg-gray-900 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-black/60 dark:bg-black/70"></div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            className={`absolute top-20 ${isRTL ? "right-20" : "left-20"} w-72 h-72 bg-gradient-to-r from-brand-primary/20 to-orange-500/20 rounded-full blur-3xl`}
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
            className={`absolute bottom-20 ${isRTL ? "left-20" : "right-20"} w-96 h-96 bg-gradient-to-l from-brand-primary/20 to-orange-500/20 rounded-full blur-3xl`}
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
            ref={ref}
            className="text-center max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center px-6 py-3 mb-8 bg-brand-primary/10 backdrop-blur-md border border-brand-primary/30  rounded-full text-brand-primary  text-sm font-medium shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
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
              {t("caseStudies.page.hero.badge")}
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white dark:text-white mb-8 leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
              }
              transition={{ duration: 1, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.span
                className="block bg-gradient-to-r from-white via-brand-primary to-orange-600 dark:from-white dark:via-brand-primary dark:to-brand-primary bg-clip-text text-transparent"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.5 }}
              >
                {t("caseStudies.page.hero.title")}
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-white/90 dark:text-white/90 leading-relaxed max-w-4xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.01 }}
            >
              {t("caseStudies.page.hero.subtitle")}
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {[
                {
                  number: "50+",
                  label: t("caseStudies.page.hero.stats.projects"),
                },
                {
                  number: "30+",
                  label: t("caseStudies.page.hero.stats.clients"),
                },
                {
                  number: "98%",
                  label: t("caseStudies.page.hero.stats.success"),
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={
                    isInView
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.8, y: 20 }
                  }
                  transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <motion.div
                    className="text-3xl md:text-4xl font-bold text-brand-primary mb-2"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-white/80 dark:text-white/80 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-brand-bg mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              {t("caseStudies.page.section.title")}
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {t("caseStudies.page.section.subtitle")}
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCaseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40, scale: 0.9, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02, rotateY: 5 }}
              >
                <Card className="overflow-hidden h-full group hover:shadow-2xl transition-all duration-500 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
                  <motion.div
                    className="relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                    <motion.div
                      className={`absolute top-4 ${isRTL ? "right-4" : "left-4"}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="px-3 py-1 bg-brand-primary text-white text-sm rounded-full">
                        {filters.find((f) => f.key === study.category)?.label}
                      </span>
                    </motion.div>
                    <motion.div
                      className={`absolute top-4 ${isRTL ? "left-4" : "right-4"}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                        {study.duration}
                      </div>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.h3
                      className="text-xl font-semibold text-gray-900 dark:text-brand-bg mb-3 group-hover:text-brand-primary transition-colors duration-200"
                      initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02 }}
                    >
                      {study.title}
                    </motion.h3>

                    <motion.p
                      className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {study.description}
                    </motion.p>

                    {/* Results */}
                    <motion.div
                      className="grid grid-cols-3 gap-4 mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {Object.entries(study.results).map(
                        ([key, value], idx) => (
                          <motion.div
                            key={key}
                            className="text-center"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.4,
                              delay: 0.9 + index * 0.1 + idx * 0.05,
                            }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.1, y: -2 }}
                          >
                            <motion.div
                              className="text-lg font-bold text-brand-primary"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: idx * 0.2,
                              }}
                            >
                              {value}
                            </motion.div>
                            <div className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                              {key}
                            </div>
                          </motion.div>
                        )
                      )}
                    </motion.div>

                    {/* Tags */}
                    <motion.div
                      className="flex flex-wrap gap-2 mb-6"
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {study.tags.map((tag, idx) => (
                        <motion.span
                          key={idx}
                          className="px-2 py-1 bg-transparent border border-gray-300 dark:border-primary-500 text-gray-700 dark:text-primary-500 text-xs rounded"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 1.1 + index * 0.1 + idx * 0.05,
                          }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1, y: -2 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link to={`/case-studies/${study.id}`}>
                        <Button
                          variant="primary"
                          size="sm"
                          className="w-full group/btn bg-gradient-to-r from-brand-primary to-orange-600 hover:from-orange-600 hover:to-brand-primary"
                        >
                          <span className="flex items-center justify-center gap-2">
                            {t("caseStudies.page.caseStudy.readMore")}
                            <motion.div
                              animate={{ x: [0, 5, 0] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            >
                              <ArrowRight className="w-4 h-4" />
                            </motion.div>
                          </span>
                        </Button>
                      </Link>
                    </motion.div>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Case Studies with Filters */}
      <section className="section-padding bg-gray-50 dark:bg-brand-ink">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              All Case Studies
            </motion.h2>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {filters.map((filter, index) => (
              <motion.button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.key
                    ? "bg-brand-primary text-white shadow-lg"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-brand-bg border border-gray-300 dark:border-gray-600 hover:border-brand-primary hover:text-brand-primary"
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter.icon}
                {filter.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Case Studies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="overflow-hidden h-full group hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
                  <motion.div
                    className="relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <motion.div
                      className={`absolute top-3 ${isRTL ? "right-3" : "left-3"}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="px-2 py-1 bg-brand-primary text-white text-xs rounded-full">
                        {filters.find((f) => f.key === study.category)?.label}
                      </span>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="p-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.h3
                      className="text-lg font-semibold text-gray-900 dark:text-brand-bg mb-2 group-hover:text-brand-primary transition-colors duration-200"
                      initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {study.title}
                    </motion.h3>

                    <motion.p
                      className="text-sm text-gray-600 dark:text-gray-300 mb-3 leading-relaxed"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {study.description}
                    </motion.p>

                    <motion.div
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {study.client} • {study.duration}
                      </span>
                      <Link to={`/case-studies/${study.id}`}>
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ExternalLink className="w-4 h-4 text-brand-primary" />
                        </motion.div>
                      </Link>
                    </motion.div>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative section-padding bg-gradient-to-br from-brand-primary via-brand-primary to-orange-600 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            className={`absolute top-10 ${isRTL ? "right-10" : "left-10"} w-64 h-64 bg-white/20 rounded-full blur-3xl`}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className={`absolute bottom-10 ${isRTL ? "left-10" : "right-10"} w-80 h-80 bg-white/15 rounded-full blur-3xl`}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1],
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
            className="text-center text-white max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 mb-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Zap className="w-4 h-4 mr-2" />
              </motion.div>
              {t("caseStudies.page.cta.title")}
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              {t("caseStudies.page.cta.title")}
            </motion.h2>

            <motion.p
              className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-95 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.01 }}
            >
              {t("caseStudies.page.cta.subtitle")}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: isRTL ? 50 : -50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/contact">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white text-brand-primary hover:bg-gray-50 hover:text-brand-primary 
                               transition-all duration-300 font-semibold shadow-2xl hover:shadow-3xl 
                               transform hover:scale-105 hover:-translate-y-1 px-8 py-4 text-lg
                               border-2 border-transparent hover:border-white/20 backdrop-blur-sm"
                  >
                    <span className="flex items-center gap-2">
                      {t("caseStudies.page.cta.startProject")}
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </span>
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: isRTL ? -50 : 50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/portfolio" className="group">
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-transparent text-white border-2 border-white/30 hover:bg-white/10 
                               hover:border-white/50 transition-all duration-300 font-semibold 
                               transform hover:scale-105 px-8 py-4 text-lg backdrop-blur-sm"
                  >
                    <span className="flex items-center gap-2">
                      {t("caseStudies.page.cta.viewPortfolio")}
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <CheckCircle className="w-5 h-5" />
                      </motion.div>
                    </span>
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
