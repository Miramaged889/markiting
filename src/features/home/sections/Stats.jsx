import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Users, TrendingUp, Heart } from "lucide-react";

const Stats = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      number: 500,
      suffix: "+",
      label: t("stats.projects"),
      icon: <CheckCircle className="w-8 h-8" />,
    },
    {
      number: 200,
      suffix: "+",
      label: t("stats.clients"),
      icon: <Users className="w-8 h-8" />,
    },
    {
      number: 95,
      suffix: "%",
      label: t("stats.retention"),
      icon: <TrendingUp className="w-8 h-8" />,
    },
    {
      number: 92,
      suffix: "",
      label: t("stats.nps"),
      icon: <Heart className="w-8 h-8" />,
    },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (isInView) {
      const timers = stats.map((stat, index) => {
        const increment = stat.number / 50; // 50 steps
        const timer = setInterval(() => {
          setCounts((prev) => {
            const newCounts = [...prev];
            if (newCounts[index] < stat.number) {
              newCounts[index] = Math.min(
                newCounts[index] + increment,
                stat.number
              );
            }
            return newCounts;
          });
        }, 50);

        return timer;
      });

      return () => timers.forEach((timer) => clearInterval(timer));
    }
  }, [isInView, stats]);

  return (
    <section className="section-padding bg-brand-primary">
      <div className="container-custom">
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center text-white"
              initial={{ opacity: 0, y: 30, scale: 0.8, rotateX: -15 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: 1, rotateX: 0 }
                  : { opacity: 0, y: 30, scale: 0.8, rotateX: -15 }
              }
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.05, y: -5, rotateY: 5 }}
            >
              <motion.div
                className="flex justify-center mb-4"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.5 }
                }
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <motion.div
                  className="p-3 bg-white/20 rounded-xl"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  whileHover={{ scale: 1.1, rotate: 10 }}
                >
                  {stat.icon}
                </motion.div>
              </motion.div>

              <motion.div
                className="text-4xl md:text-5xl font-bold mb-2"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.5 }
                }
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                {Math.floor(counts[index])}
                {stat.suffix}
              </motion.div>

              <motion.div
                className="text-white/90 text-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {stat.label}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
