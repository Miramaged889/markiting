import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Carousel from "../../../components/ui/Carousel";

const Testimonials = () => {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isRTL = i18n.dir() === "rtl";

  const testimonials = [
    {
      id: 1,
      content:
        "Working with this team has been transformative for our business. Their creative approach and technical expertise helped us achieve 300% growth in just 6 months.",
      author: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      rating: 5,
    },
    {
      id: 2,
      content:
        "The digital marketing strategy they developed for us exceeded all expectations. Our online presence has never been stronger, and the ROI has been incredible.",
      author: "Ahmed Al-Rashid",
      role: "Marketing Director, RetailCo",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      rating: 5,
    },
    {
      id: 3,
      content:
        "Their attention to detail and understanding of our brand vision is unmatched. The rebrand they created has completely revitalized our company image.",
      author: "Maria Garcia",
      role: "Founder, DesignStudio",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&q=80",
      rating: 5,
    },
  ];

  const renderTestimonial = (testimonial) => (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-primary-500 transition-colors duration-300 text-center"
      initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02, y: -5, rotateY: 5 }}
    >
      <motion.div
        className={`flex items-center justify-center mb-6`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {[...Array(testimonial.rating)].map((_, i) => (
          <motion.svg
            key={i}
            className="w-5 h-5 text-brand-primary"
            fill="currentColor"
            viewBox="0 0 20 20"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
            whileHover={{ scale: 1.2, rotate: 10 }}
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </motion.svg>
        ))}
      </motion.div>

      <motion.blockquote
        className={`text-lg text-gray-700 dark:text-gray-200 mb-6 leading-relaxed transition-colors duration-300 text-center`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        whileHover={{ scale: 1.01 }}
      >
        "{testimonial.content}"
      </motion.blockquote>

      <motion.div
        className={`flex items-center justify-center`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <motion.img
          src={testimonial.avatar}
          alt={testimonial.author}
          className={`w-12 h-12 rounded-full ${isRTL ? "ml-4" : "mr-4"}`}
          whileHover={{ scale: 1.1, rotate: 5 }}
        />
        <motion.div
          className={`text-center`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <motion.div
            className="font-semibold text-gray-900 dark:text-gray-100 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
          >
            {testimonial.author}
          </motion.div>
          <motion.div
            className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
          >
            {testimonial.role}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );

  return (
    <section
      className={`section-padding bg-gray-50 dark:bg-gray-900 transition-colors duration-300 text-center`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="container-custom border-t border-primary-500 dark:border-gray-700">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6 transition-colors duration-300"
            initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, rotateX: 0 }
                : { opacity: 0, scale: 0.9, rotateX: -10 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            {t("testimonials.title")}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto transition-colors duration-300"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.01 }}
          >
            {t("testimonials.subtitle")}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            items={testimonials}
            renderItem={renderTestimonial}
            autoplay={true}
            autoplayInterval={5000}
            showDots={true}
            showArrows={true}
            rtl={isRTL}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
