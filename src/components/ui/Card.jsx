import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Card = ({
  children,
  variant = "default",
  interactive = false,
  hover = false,
  className = "",
  onClick,
  ...props
}) => {
  const baseClasses =
    "bg-brand-bg dark:bg-brand-ink rounded-2xl shadow-soft dark:shadow-lg transition-all duration-300 border border-transparent dark:border-primary-500";

  const variants = {
    default: "",
    elevated:
      "shadow-medium hover:shadow-large dark:shadow-xl dark:hover:shadow-2xl",
    glass:
      "bg-brand-bg/80 dark:bg-gray-800/80 backdrop-blur-sm border border-brand-bg/20 dark:border-gray-700/50",
    outlined: "border border-brand-neutral dark:border-gray-600",
  };

  const interactiveClasses = interactive
    ? "cursor-pointer hover:scale-105 hover:-translate-y-1 dark:hover:bg-gray-750"
    : "";
  const hoverClasses = hover ? "hover:shadow-medium dark:hover:shadow-lg" : "";

  const classes = `${baseClasses} ${variants[variant]} ${interactiveClasses} ${hoverClasses} ${className}`;

  const cardContent = (
    <div className={classes} {...props}>
      {children}
    </div>
  );

  if (interactive) {
    return (
      <motion.div
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="cursor-pointer"
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
};

export default Card;
