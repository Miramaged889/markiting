import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Button from "../ui/Button";

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="container-custom text-center">
        <div className="max-w-md mx-auto">
          <h1 className="text-9xl font-bold text-brand-primary mb-4">404</h1>
          <h2 className="text-3xl font-bold text-brand-ink dark:text-brand-bg mb-4">
            Page Not Found
          </h2>
          <p className="text-brand-neutral dark:text-brand-neutral mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/">
            <Button variant="primary">Go Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
