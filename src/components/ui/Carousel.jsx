import React, { useState, useEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useLanguageStore } from "../../lib/store";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Carousel = ({
  items,
  renderItem,
  autoplay = false,
  autoplayInterval = 5000,
  showDots = true,
  showArrows = true,
  className = "",
  itemClassName = "",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const { language } = useLanguageStore();
  const intervalRef = useRef(null);
  const isRTL = language === "ar";

  useEffect(() => {
    if (isPlaying && autoplay) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) =>
          prevIndex === items.length - 1 ? 0 : prevIndex + 1
        );
      }, autoplayInterval);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, autoplay, autoplayInterval, items.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === items.length - 1 ? 0 : currentIndex + 1);
  };

  const handleMouseEnter = () => {
    if (autoplay) {
      setIsPlaying(false);
    }
  };

  const handleMouseLeave = () => {
    if (autoplay) {
      setIsPlaying(true);
    }
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Carousel Container */}
      <div className="relative overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRTL ? 50 : -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={itemClassName}
          >
            {renderItem(items[currentIndex], currentIndex)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      {showArrows && items.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-brand-bg/80 hover:bg-brand-bg dark:bg-gray-800/80 dark:hover:bg-gray-800 rounded-full shadow-medium dark:shadow-lg transition-all duration-200"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-brand-bg/80 hover:bg-brand-bg dark:bg-gray-800/80 dark:hover:bg-gray-800 rounded-full shadow-medium dark:shadow-lg transition-all duration-200"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && items.length > 1 && (
        <div className={`flex justify-center mt-6 ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 border ${
                index === currentIndex
                  ? "bg-brand-primary w-8 border-brand-primary"
                  : "bg-brand-neutral dark:bg-gray-600 border-transparent dark:border-brand-primary hover:bg-brand-primary dark:hover:bg-brand-primary hover:border-brand-primary"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
