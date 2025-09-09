import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useParams, Link } from "react-router-dom";
import { useRef } from "react";
import Button from "../../components/ui/Button";
import {
  ArrowLeft,
  CheckCircle,
  Sparkles,
  Zap,
  TrendingUp,
  Target,
} from "lucide-react";

const ServiceDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Mock service data - in real app, this would come from API
  const serviceData = {
    1: {
      title: t("services.branding.title"),
      description: t("services.branding.description"),
      icon: <Sparkles className="w-12 h-12" />,
      color: "from-purple-500 to-pink-500",
      features: t("services.detailData.branding.features", {
        returnObjects: true,
      }),
      process: t("services.detailData.branding.process", {
        returnObjects: true,
      }),
      stats: { projects: "150+", satisfaction: "98%", clients: "120+" },
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    2: {
      title: t("services.digitalMarketing.title"),
      description: t("services.digitalMarketing.description"),
      icon: <TrendingUp className="w-12 h-12" />,
      color: "from-blue-500 to-cyan-500",
      features: t("services.detailData.digitalMarketing.features", {
        returnObjects: true,
      }),
      process: t("services.detailData.digitalMarketing.process", {
        returnObjects: true,
      }),
      stats: { projects: "200+", satisfaction: "95%", clients: "180+" },
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    3: {
      title: t("services.webDevelopment.title"),
      description: t("services.webDevelopment.description"),
      icon: <Target className="w-12 h-12" />,
      color: "from-green-500 to-teal-500",
      features: t("services.detailData.webDevelopment.features", {
        returnObjects: true,
      }),
      process: t("services.detailData.webDevelopment.process", {
        returnObjects: true,
      }),
      stats: { projects: "180+", satisfaction: "97%", clients: "150+" },
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    4: {
      title: t("services.mobileApp.title"),
      description: t("services.mobileApp.description"),
      icon: <Target className="w-12 h-12" />,
      color: "from-indigo-500 to-purple-500",
      features: t("services.detailData.mobileApp.features", {
        returnObjects: true,
      }),
      process: t("services.detailData.mobileApp.process", {
        returnObjects: true,
      }),
      stats: { projects: "120+", satisfaction: "96%", clients: "100+" },
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    5: {
      title: t("services.ecommerce.title"),
      description: t("services.ecommerce.description"),
      icon: <Target className="w-12 h-12" />,
      color: "from-orange-500 to-red-500",
      features: t("services.detailData.ecommerce.features", {
        returnObjects: true,
      }),
      process: t("services.detailData.ecommerce.process", {
        returnObjects: true,
      }),
      stats: { projects: "90+", satisfaction: "99%", clients: "80+" },
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    6: {
      title: t("services.seo.title"),
      description: t("services.seo.description"),
      icon: <Target className="w-12 h-12" />,
      color: "from-yellow-500 to-orange-500",
      features: t("services.detailData.seo.features", { returnObjects: true }),
      process: t("services.detailData.seo.process", { returnObjects: true }),
      stats: { projects: "250+", satisfaction: "94%", clients: "200+" },
      image:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
  };

  const service = serviceData[id] || serviceData[1];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative section-padding bg-gray-900 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-black/60 dark:bg-black/70"></div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-brand-primary/20 to-orange-500/20 rounded-full blur-3xl"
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
              className="inline-flex items-center px-6 py-3 mb-8 bg-brand-primary/10 backdrop-blur-md border border-brand-primary/30 rounded-full text-brand-primary  text-sm font-medium shadow-lg"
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
                className="mr-2"
              >
                {service.icon}
              </motion.div>
              <span>{t("services.detail.badge")}</span>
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
                {service.title}
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-white/90 dark:text-white/90 leading-relaxed max-w-4xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.01 }}
            >
              {service.description}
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
                      {t("services.detail.getStarted")}
                      <Zap className="w-5 h-5" />
                    </span>
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/services">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-brand-ink dark:text-brand-bg hover:bg-white/20 hover:border-white/50 shadow-xl hover:shadow-white/10 transition-all duration-300"
                  >
                    <span className="flex items-center gap-2">
                      <ArrowLeft className="w-5 h-5" />
                      {t("services.detail.backToServices")}
                    </span>
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Details */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6">
                {t("services.detail.whatWeDeliver")}
              </h2>
              <div className="space-y-4">
                {service.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="p-2 bg-brand-primary/10 rounded-full">
                      <CheckCircle className="w-5 h-5 text-brand-primary" />
                    </div>
                    <span className="text-gray-600 dark:text-gray-300">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50 dark:bg-brand-ink">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-brand-bg mb-6">
              {t("services.detail.ourProcess")}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t("services.detail.processSubtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {service.process.map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-primary to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                >
                  {index + 1}
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-brand-bg mb-2">
                  {step.step}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-brand-primary">
        <div className="container-custom">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {Object.entries(service.stats).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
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
                    delay: index * 0.5,
                  }}
                >
                  {value}
                </motion.div>
                <div className="text-white/90 text-lg capitalize">{key}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
