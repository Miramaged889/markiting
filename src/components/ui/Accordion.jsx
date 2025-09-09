import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useLanguageStore } from "../../lib/store";
import { ChevronDown } from "lucide-react";

const Accordion = ({ items, allowMultiple = false, className = "" }) => {
  const [openItems, setOpenItems] = useState([]);
  const { language } = useLanguageStore();
  const isRTL = language === "ar";

  const toggleItem = (index) => {
    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(index)
          ? prev.filter((item) => item !== index)
          : [...prev, index]
      );
    } else {
      setOpenItems((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openItems.includes(index);

        return (
          <div
            key={index}
            className="border border-brand-neutral dark:border-gray-600 rounded-xl overflow-hidden bg-brand-bg dark:bg-gray-800"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full px-6 py-4 text-left bg-brand-bg dark:bg-gray-800 hover:bg-brand-neutral dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-inset"
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${index}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-brand-ink dark:text-gray-100">
                  {item.title}
                </h3>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex-shrink-0 ${isRTL ? "mr-4" : "ml-4"}`}
                >
                  <ChevronDown className="w-5 h-5 text-brand-neutral dark:text-gray-400" />
                </motion.div>
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  id={`accordion-content-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 bg-brand-neutral dark:bg-gray-700 border-t border-brand-neutral dark:border-gray-600">
                    <div className="text-brand-ink dark:text-gray-200 leading-relaxed">
                      {item.content}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
