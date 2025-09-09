import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";

const CTABand = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-gradient-to-br from-brand-primary via-orange-500 to-red-500 relative overflow-hidden">
      {/* Background Pattern - Enhanced with geometric shapes */}
      <div className="absolute inset-0">
        {/* Animated floating circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl animate-bounce"
          style={{ animationDuration: "3s" }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-64 h-64 bg-white/8 rounded-full blur-xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        {/* Geometric patterns */}
        <div
          className="absolute top-20 right-20 w-24 h-24 border-2 border-white/20 rotate-45 animate-spin"
          style={{ animationDuration: "20s" }}
        />
        <div className="absolute bottom-32 left-16 w-16 h-16 border border-white/30 rounded-lg rotate-12 animate-pulse" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          className="text-center text-white max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, rotate: 0 }
                : { opacity: 0, scale: 0.8, rotate: -180 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
            whileHover={{ scale: 1.1, rotate: 10 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </motion.svg>
            </motion.div>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.9 }
            }
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <motion.span
              className="block"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              {t("cta.title")}
            </motion.span>
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-95 leading-relaxed"
            initial={{ opacity: 0, y: 20, x: -20 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, x: 0 }
                : { opacity: 0, y: 20, x: -20 }
            }
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.01, x: 5 }}
          >
            {t("cta.subtitle")}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -50 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1, x: 0 }
                  : { opacity: 0, scale: 0.8, x: -50 }
              }
              transition={{ duration: 0.8, delay: 0.6 }}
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
                    {t("cta.button")}
                    <motion.svg
                      className="w-5 h-5 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </motion.svg>
                  </span>
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1, x: 0 }
                  : { opacity: 0, scale: 0.8, x: 50 }
              }
              transition={{ duration: 0.8, delay: 0.7 }}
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
                    {t("cta.portfolio")}
                    <motion.svg
                      className="w-5 h-5 transition-transform group-hover:scale-110"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </motion.svg>
                  </span>
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABand;
