import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Card from "../../../components/ui/Card";
import {
  Palette,
  TrendingUp,
  Video,
  Code,
  MessageSquare,
  BookOpen,
} from "lucide-react";

const ServicesOverview = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: t("services.branding.title"),
      description: t("services.branding.description"),
      deliverables: [
        "Logo Design",
        "Brand Guidelines",
        "Visual Identity",
        "Brand Strategy",
      ],
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: t("services.digitalMarketing.title"),
      description: t("services.digitalMarketing.description"),
      deliverables: [
        "Social Media",
        "SEO/SEM",
        "Content Marketing",
        "Analytics",
      ],
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: t("services.production.title"),
      description: t("services.production.description"),
      deliverables: [
        "Video Production",
        "Photography",
        "Motion Graphics",
        "Audio Production",
      ],
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: t("services.development.title"),
      description: t("services.development.description"),
      deliverables: [
        "Web Development",
        "Mobile Apps",
        "E-commerce",
        "API Integration",
      ],
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: t("services.pr.title"),
      description: t("services.pr.description"),
      deliverables: [
        "Media Relations",
        "Crisis Management",
        "Event PR",
        "Influencer Outreach",
      ],
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: t("services.training.title"),
      description: t("services.training.description"),
      deliverables: [
        "Digital Marketing",
        "Leadership",
        "Technical Skills",
        "Soft Skills",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="services"
      className="section-padding bg-brand-bg dark:bg-brand-ink"
    >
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
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            {t("services.title")}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-brand-neutral dark:text-brand-neutral max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.01 }}
          >
            {t("services.subtitle")}
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Card
                className="p-8 h-full group hover:shadow-large transition-all duration-300"
                interactive
              >
                <motion.div
                  className="text-brand-primary mb-6 group-hover:scale-110 transition-transform duration-300"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                >
                  {service.icon}
                </motion.div>

                <motion.h3
                  className="text-xl font-semibold text-brand-ink dark:text-brand-bg mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={
                    isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                  }
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                >
                  {service.title}
                </motion.h3>

                <motion.p
                  className="text-brand-neutral dark:text-brand-neutral mb-6 leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  {service.description}
                </motion.p>

                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <h4 className="text-sm font-medium text-brand-neutral dark:text-brand-neutral uppercase tracking-wide">
                    Key Deliverables:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.deliverables.map((deliverable, idx) => (
                      <motion.span
                        key={idx}
                        className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm rounded-full"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={
                          isInView
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.8 }
                        }
                        transition={{
                          duration: 0.4,
                          delay: 0.6 + index * 0.1 + idx * 0.05,
                        }}
                        whileHover={{ scale: 1.1, y: -2 }}
                      >
                        {deliverable}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesOverview;
