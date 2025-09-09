import React, { useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useParams, Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import {
  ArrowLeft,
  CheckCircle,
  Star,
  Users,
  Clock,
  Award,
  Sparkles,
  Zap,
  Target,
  TrendingUp,
  ExternalLink,
  BarChart3,
  Globe,
  Smartphone,
  ShoppingCart,
  Palette,
  Quote,
  Calendar,
  MapPin,
} from "lucide-react";

const CaseStudyDetail = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isRTL = i18n.dir() === "rtl";

  // Get case study data from translations
  const caseStudyData = t("caseStudies.data.caseStudyDetails", {
    returnObjects: true,
  });

  // Add image and gallery data to each case study
  const enhancedCaseStudyData = {
    1: {
      ...caseStudyData["1"],
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      ],
      testimonial: {
        ...caseStudyData["1"].testimonial,
        avatar:
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      },
    },
    2: {
      ...caseStudyData["2"],
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      ],
      testimonial: {
        ...caseStudyData["2"].testimonial,
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      },
    },
  };

  const caseStudy = enhancedCaseStudyData[id] || enhancedCaseStudyData[1];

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
              className="inline-flex items-center px-6 py-3 mb-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-medium shadow-lg"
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
              {caseStudy.category}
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
                {caseStudy.title}
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-white/90 dark:text-white/90 leading-relaxed max-w-4xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.01 }}
            >
              {caseStudy.description}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/contact">
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-gradient-to-r from-brand-primary to-orange-500 hover:from-orange-500 hover:to-brand-primary shadow-2xl hover:shadow-brand-primary/25 transition-all duration-300"
                  >
                    <span className="flex items-center gap-2">
                      {t("caseStudies.detail.startSimilarProject")}
                      <Zap className="w-5 h-5" />
                    </span>
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/case-studies">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-brand-ink dark:text-brand-bg hover:bg-white/20 hover:border-white/50 shadow-xl hover:shadow-white/10 transition-all duration-300"
                  >
                    <span className="flex items-center gap-2">
                      <ArrowLeft className="w-5 h-5" />
                      {t("caseStudies.detail.backToCaseStudies")}
                    </span>
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src={caseStudy.image}
                alt={caseStudy.title}
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6">
                {t("caseStudies.detail.overview")}
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-primary/10 rounded-full">
                    <Users className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Client
                    </span>
                    <p className="font-semibold text-gray-900 dark:text-brand-bg">
                      {caseStudy.client}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-primary/10 rounded-full">
                    <Clock className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Duration
                    </span>
                    <p className="font-semibold text-gray-900 dark:text-brand-bg">
                      {caseStudy.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-primary/10 rounded-full">
                    <MapPin className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Location
                    </span>
                    <p className="font-semibold text-gray-900 dark:text-brand-bg">
                      {caseStudy.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(caseStudy.results).map(
                  ([key, value], index) => (
                    <motion.div
                      key={key}
                      className="text-center p-4 bg-white dark:bg-gray-700 rounded-xl"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      <motion.div
                        className="text-2xl font-bold text-brand-primary mb-1"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                      >
                        {value}
                      </motion.div>
                      <div className="text-sm text-gray-600 dark:text-gray-300 capitalize">
                        {key}
                      </div>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="section-padding bg-gray-50 dark:bg-brand-ink">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6">
                {t("caseStudies.detail.challenge")}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {caseStudy.challenge}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6">
                {t("caseStudies.detail.solution")}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {caseStudy.solution}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results & Impact */}
      <section className="section-padding bg-brand-primary">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t("caseStudies.detail.results")}
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {caseStudy.outcome}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(caseStudy.results).map(([key, value], index) => (
              <motion.div
                key={key}
                className="text-center text-white"
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                >
                  {value}
                </motion.div>
                <div className="text-white/90 text-lg capitalize">{key}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6">
              {t("caseStudies.detail.technologies")}
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {caseStudy.technologies.map((tech, index) => (
              <motion.div
                key={tech}
                className="px-6 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-brand-bg rounded-full font-medium shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonial */}
      <section className="section-padding bg-gray-50 dark:bg-brand-ink">
        <div className="container-custom">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Quote className="w-16 h-16 text-brand-primary mx-auto mb-6" />
            </motion.div>

            <motion.blockquote
              className="text-2xl md:text-3xl font-light text-gray-900 dark:text-brand-bg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              "{caseStudy.testimonial.text}"
            </motion.blockquote>

            <motion.div
              className="flex items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.img
                src={caseStudy.testimonial.avatar}
                alt={caseStudy.testimonial.author}
                className="w-16 h-16 rounded-full"
                whileHover={{ scale: 1.1, rotate: 5 }}
              />
              <div className="text-left">
                <div className="font-semibold text-gray-900 dark:text-brand-bg text-lg">
                  {caseStudy.testimonial.author}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {caseStudy.testimonial.role}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6">
              {t("caseStudies.detail.gallery")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudy.gallery.map((image, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-2xl shadow-lg group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img
                  src={image}
                  alt={`Project gallery ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetail;
