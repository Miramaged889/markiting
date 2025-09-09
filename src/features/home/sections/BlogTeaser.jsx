import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import Card from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";

const BlogTeaser = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const blogPosts = [
    {
      id: 1,
      title: "The Future of Digital Marketing in 2025",
      excerpt:
        "Explore the latest trends and technologies shaping the digital marketing landscape.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      author: "Marketing Team",
      date: "2024-01-15",
      readTime: "5 min read",
      tags: ["Digital Marketing", "Trends", "2025"],
    },
    {
      id: 2,
      title: "Building a Strong Brand Identity",
      excerpt:
        "Learn how to create a compelling brand identity that resonates with your target audience.",
      image:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      author: "Design Team",
      date: "2024-01-10",
      readTime: "7 min read",
      tags: ["Branding", "Design", "Identity"],
    },
    {
      id: 3,
      title: "Social Media Strategy for Companies",
      excerpt:
        "Practical tips and strategies for small businesses to succeed on social media platforms.",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      author: "Social Media Team",
      date: "2024-01-05",
      readTime: "6 min read",
      tags: ["Social Media", "Small Business", "Strategy"],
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
            {t("blog.title")}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-brand-neutral max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.01 }}
          >
            {t("blog.subtitle")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/blog">
              <Button variant="secondary">{t("common.viewAll")}</Button>
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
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
              <Card className="overflow-hidden group bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <motion.div
                  className="relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <motion.div
                    className="absolute top-4 left-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.8 }
                    }
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    <span className="px-3 py-1 bg-brand-primary text-white text-sm rounded-full">
                      {post.readTime}
                    </span>
                  </motion.div>
                </motion.div>

                <motion.div
                  className="p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <motion.div
                    className="flex flex-wrap gap-2 mb-4"
                    initial={{ opacity: 0, y: 15 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }
                    }
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  >
                    {post.tags.map((tag, idx) => (
                      <motion.span
                        key={idx}
                        className="px-2 py-1 bg-transparent border border-gray-300 dark:border-primary-500 text-gray-700 dark:text-primary-500 text-xs rounded"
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
                        {tag}
                      </motion.span>
                    ))}
                  </motion.div>

                  <motion.h3
                    className="text-xl font-semibold text-gray-900 dark:text-brand-bg mb-3 group-hover:text-brand-primary transition-colors duration-200"
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                    }
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {post.title}
                  </motion.h3>

                  <motion.p
                    className="text-gray-600 dark:text-brand-neutral mb-4 leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                    }
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  >
                    {post.excerpt}
                  </motion.p>

                  <motion.div
                    className="flex items-center justify-between text-sm text-gray-500 dark:text-brand-neutral mb-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                    }
                    transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                  >
                    <span>{post.author}</span>
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.9 }
                    }
                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link to={`/blog/${post.id}`}>
                      <Button variant="tertiary" size="sm" className="w-full">
                        {t("blog.readMore")}
                      </Button>
                    </Link>
                  </motion.div>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogTeaser;
