import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon,
  iconPosition = "left",
  className = "",
  onClick,
  type = "button",
  ...props
}) => {
  const baseClasses =
    "btn inline-flex items-center justify-center font-medium rounded-xl transition-all duration-240 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-brand-primary text-white hover:bg-primary-600 focus:ring-brand-primary shadow-soft hover:shadow-medium dark:shadow-lg dark:hover:shadow-xl",
    secondary:
      "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white focus:ring-brand-primary dark:border-brand-primary dark:text-brand-primary dark:hover:bg-brand-primary dark:hover:text-white",
    tertiary:
      "text-brand-primary hover:bg-brand-primary/10 focus:ring-brand-primary dark:text-brand-primary dark:hover:bg-brand-primary/20",
    ghost:
      "text-brand-neutral hover:text-brand-primary hover:bg-brand-neutral focus:ring-brand-primary dark:text-gray-300 dark:hover:text-brand-primary dark:hover:bg-gray-700",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
    xl: "px-10 py-5 text-lg",
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const buttonContent = (
    <>
      {loading && <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />}

      {!loading && icon && iconPosition === "left" && (
        <span className="mr-2">{icon}</span>
      )}

      {children}

      {!loading && icon && iconPosition === "right" && (
        <span className="ml-2">{icon}</span>
      )}
    </>
  );

  return (
    <motion.button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
};

export default Button;
