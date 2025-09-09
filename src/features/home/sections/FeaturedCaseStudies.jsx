import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useRef } from "react";
import { Link } from "react-router-dom";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";

const FeaturedCaseStudies = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Platform Redesign",
      category: "Web Development",
      description:
        "Complete redesign and development of a modern e-commerce platform resulting in 150% increase in conversions.",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      metrics: {
        conversion: "+150%",
        traffic: "+200%",
        revenue: "+180%",
      },
      tags: ["Web Development", "UI/UX", "E-commerce"],
    },
    {
      id: 2,
      title: "Brand Identity for Tech Startup",
      category: "Branding",
      description:
        "Comprehensive brand identity design for a fintech startup, including logo, guidelines, and marketing materials.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      metrics: {
        brand: "+300%",
        awareness: "+250%",
        engagement: "+400%",
      },
      tags: ["Branding", "Logo Design", "Identity"],
    },
    {
      id: 3,
      title: "Social Media Campaign",
      category: "Digital Marketing",
      description:
        "Multi-platform social media campaign that generated 2M+ impressions and 50K+ new followers.",
      image:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      metrics: {
        reach: "2M+",
        followers: "+50K",
        engagement: "+350%",
      },
      tags: ["Social Media", "Content", "Campaign"],
    },
    {
      id: 4,
      title: "Mobile App Development",
      category: "App Development",
      description:
        "Native mobile app development with 4.8-star rating and 100K+ downloads in first month of release.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      metrics: {
        rating: "4.8★",
        downloads: "100K+",
        retention: "85%",
      },
      tags: ["Mobile App", "iOS", "Android"],
    },
  ];

  return (
    <section className="section-padding bg-brand-bg dark:bg-black">
      <div className="container-custom">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink dark:text-brand-bg mb-6"
            initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, rotateX: 0 }
                : { opacity: 0, scale: 0.9, rotateX: -10 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            {t("caseStudies.title")}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-brand-ink dark:text-brand-neutral max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.01 }}
          >
            {t("caseStudies.subtitle")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/case-studies">
              <Button variant="primary">{t("caseStudies.viewAll")}</Button>
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40, scale: 0.9, rotateY: -15 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: 1, rotateY: 0 }
                  : { opacity: 0, y: 40, scale: 0.9, rotateY: -15 }
              }
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{ y: -10, scale: 1.02, rotateY: 5 }}
            >
              <Card className="overflow-hidden group">
                <motion.div
                  className="relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                  <motion.div
                    className="absolute top-4 left-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.8 }
                    }
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    <span className="px-3 py-1 bg-brand-primary text-white text-sm rounded-full">
                      {study.category}
                    </span>
                  </motion.div>
                </motion.div>

                <motion.div
                  className="p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <motion.h3
                    className="text-xl font-semibold text-brand-ink dark:text-brand-bg mb-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                    }
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {study.title}
                  </motion.h3>

                  <motion.p
                    className="text-gray-600 dark:text-brand-neutral mb-6 leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                    }
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  >
                    {study.description}
                  </motion.p>

                  {/* Metrics */}
                  <motion.div
                    className="grid grid-cols-3 gap-4 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  >
                    {Object.entries(study.metrics).map(([key, value], idx) => (
                      <motion.div
                        key={key}
                        className="text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={
                          isInView
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.8 }
                        }
                        transition={{
                          duration: 0.4,
                          delay: 0.8 + index * 0.1 + idx * 0.05,
                        }}
                        whileHover={{ scale: 1.1, y: -2 }}
                      >
                        <motion.div
                          className="text-2xl font-bold text-brand-primary"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: idx * 0.2,
                          }}
                        >
                          {value}
                        </motion.div>
                        <div className="text-sm text-brand-neutral dark:text-brand-neutral capitalize">
                          {key}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Tags */}
                  <motion.div
                    className="flex flex-wrap gap-2 mb-6"
                    initial={{ opacity: 0, y: 15 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }
                    }
                    transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  >
                    {study.tags.map((tag, idx) => (
                      <motion.span
                        key={idx}
                        className="px-2 py-1 bg-transparent border border-brand-neutral dark:border-primary-500 text-brand-ink dark:text-primary-500 text-xs rounded"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={
                          isInView
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.8 }
                        }
                        transition={{
                          duration: 0.3,
                          delay: 1 + index * 0.1 + idx * 0.05,
                        }}
                        whileHover={{ scale: 1.1, y: -2 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.9 }
                    }
                    transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link to={`/case-studies/${study.id}`}>
                      <Button variant="tertiary" size="sm" className="w-full">
                        {t("caseStudies.readMore")}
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
  );
};

export default FeaturedCaseStudies;
