import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Card from "../../../components/ui/Card";
import { Building2, Calendar, Video, Code } from "lucide-react";

const Subsidiaries = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const subsidiaries = [
    {
      title: t("subsidiaries.agency.title"),
      description: t("subsidiaries.agency.description"),
      icon: <Building2 className="w-12 h-12" />,
      color: "from-brand-primary to-brand-primary",
      accent: "bg-brand-primary",
    },
    {
      title: t("subsidiaries.events.title"),
      description: t("subsidiaries.events.description"),
      icon: <Calendar className="w-12 h-12" />,
      color: "from-brand-primary to-brand-primary",
      accent: "bg-brand-primary",
    },
    {
      title: t("subsidiaries.studio.title"),
      description: t("subsidiaries.studio.description"),
      icon: <Video className="w-12 h-12" />,
      color: "from-brand-primary to-brand-primary",
      accent: "bg-brand-primary",
    },
    {
      title: t("subsidiaries.tech.title"),
      description: t("subsidiaries.tech.description"),
      icon: <Code className="w-12 h-12" />,
      color: "from-brand-primary to-brand-primary",
      accent: "bg-brand-primary",
    },
  ];

  return (
    <section className="section-padding bg-gray-50 dark:bg-brand-ink">
      <div className="container-custom">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-brand-bg mb-6"
            initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, rotateX: 0 }
                : { opacity: 0, scale: 0.9, rotateX: -10 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            {t("subsidiaries.title")}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-brand-neutral max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.01 }}
          >
            {t("subsidiaries.subtitle")}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {subsidiaries.map((subsidiary, index) => (
            <motion.div
              key={index}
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
              <Card className="p-8 h-full group bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <motion.div
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${subsidiary.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                  initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                  animate={
                    isInView
                      ? { opacity: 1, scale: 1, rotate: 0 }
                      : { opacity: 0, scale: 0.5, rotate: -180 }
                  }
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  {subsidiary.icon}
                </motion.div>

                <motion.h3
                  className="text-xl font-semibold text-gray-900 dark:text-brand-bg mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={
                    isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                  }
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  {subsidiary.title}
                </motion.h3>

                <motion.p
                  className="text-gray-600 dark:text-brand-neutral leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }
                  }
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  {subsidiary.description}
                </motion.p>

                <motion.div
                  className="mt-6"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={
                    isInView
                      ? { opacity: 1, scaleX: 1 }
                      : { opacity: 0, scaleX: 0 }
                  }
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                >
                  <motion.div
                    className={`w-full h-1 rounded-full ${subsidiary.accent} opacity-20 group-hover:opacity-100 transition-opacity duration-300`}
                    whileHover={{ scaleX: 1.1 }}
                  />
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subsidiaries;
