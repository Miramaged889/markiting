import React, { useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useParams, Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Tag,
  MessageCircle,
  Send,
  BookOpen,
  Sparkles,
} from "lucide-react";

const BlogPost = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isRTL = i18n.dir() === "rtl";

  // Get blog post data from translations
  const blogPostData = t(`blogPost.data.posts.${id}`, { returnObjects: true });

  // If post doesn't exist, show 404
  if (!blogPostData || !blogPostData.title) {
    return (
      <div
        className="min-h-screen pt-20 flex items-center justify-center"
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-ink dark:text-brand-bg mb-4">
            404
          </h1>
          <p className="text-brand-neutral dark:text-gray-300 mb-8">
            Blog post not found
          </p>
          <Link to="/blog">
            <Button variant="primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Add image to blog post data
  const enhancedBlogPost = {
    ...blogPostData,
    image: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    ][parseInt(id) - 1],
  };

  // Get related posts (exclude current post)
  const allPostsData = t("blogPost.data.posts", { returnObjects: true });
  const allPosts = Object.values(allPostsData).map((post, index) => ({
    ...post,
    id: index + 1,
  }));
  const relatedPosts = allPosts
    .filter((_, index) => index !== parseInt(id) - 1)
    .slice(0, 3)
    .map((post, index) => ({
      ...post,
      image: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      ][index],
    }));

  // Format content with proper line breaks
  const formatContent = (content) => {
    return content.split("\n").map((line, index) => {
      if (line.startsWith("## ")) {
        return (
          <motion.h2
            key={index}
            className="text-2xl font-bold text-brand-ink dark:text-brand-bg mt-8 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {line.replace("## ", "")}
          </motion.h2>
        );
      } else if (line.startsWith("### ")) {
        return (
          <motion.h3
            key={index}
            className="text-xl font-semibold text-brand-ink dark:text-brand-bg mt-6 mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {line.replace("### ", "")}
          </motion.h3>
        );
      } else if (line.trim() === "") {
        return <br key={index} />;
      } else if (
        line.startsWith("1. ") ||
        line.startsWith("2. ") ||
        line.startsWith("3. ") ||
        line.startsWith("4. ") ||
        line.startsWith("5. ")
      ) {
        return (
          <motion.li
            key={index}
            className="text-brand-neutral dark:text-gray-300 mb-2"
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {line}
          </motion.li>
        );
      } else {
        return (
          <motion.p
            key={index}
            className="text-brand-neutral dark:text-gray-300 mb-4 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {line}
          </motion.p>
        );
      }
    });
  };

  return (
    <div className="min-h-screen pt-20" dir={isRTL ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section className="relative section-padding bg-gradient-to-br from-brand-bg via-brand-bg to-brand-neutral dark:from-brand-ink dark:via-brand-ink dark:to-gray-800 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            className={`absolute top-20 ${isRTL ? "right-20" : "left-20"} w-72 h-72 bg-gradient-to-r from-brand-primary/20 to-purple-500/20 rounded-full blur-3xl`}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            ref={ref}
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Back Button */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
              animate={
                isInView
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: isRTL ? 20 : -20 }
              }
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link to="/blog">
                <Button variant="tertiary" size="sm" className="group">
                  <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                  {t("blogPost.hero.backToBlog")}
                </Button>
              </Link>
            </motion.div>

            {/* Category Badge */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="inline-flex items-center px-4 py-2 bg-brand-primary/10 backdrop-blur-sm border border-brand-primary/20 rounded-full text-brand-primary text-sm font-medium">
                <BookOpen className="w-4 h-4 mr-2" />
                {enhancedBlogPost.category}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-ink dark:text-brand-bg mb-6 leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
              }
              transition={{ duration: 1, delay: 0.4 }}
            >
              <motion.span
                className="block bg-gradient-to-r from-brand-ink via-brand-ink to-brand-primary dark:from-brand-bg dark:via-brand-bg dark:to-brand-primary bg-clip-text text-transparent"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.6 }}
              >
                {enhancedBlogPost.title}
              </motion.span>
            </motion.h1>

            {/* Excerpt */}
            <motion.p
              className="text-xl md:text-2xl text-brand-neutral dark:text-gray-300 leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {enhancedBlogPost.excerpt}
            </motion.p>

            {/* Meta Information */}
            <motion.div
              className="flex flex-wrap items-center gap-6 text-sm text-brand-neutral dark:text-gray-400"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>
                  {t("blogPost.hero.author")} {enhancedBlogPost.author}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>
                  {t("blogPost.hero.publishedOn")}{" "}
                  {new Date(enhancedBlogPost.date).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>
                  {enhancedBlogPost.readTime} {t("blogPost.hero.readTime")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="section-padding bg-brand-neutral dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={enhancedBlogPost.image}
              alt={enhancedBlogPost.title}
              className="w-full h-96 md:h-[500px] object-cover rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-brand-bg dark:bg-brand-ink">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <motion.article
                  className="prose prose-lg max-w-none"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  {formatContent(enhancedBlogPost.content)}
                </motion.article>

                {/* Tags */}
                <motion.div
                  className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold text-brand-ink dark:text-brand-bg mb-4 flex items-center gap-2">
                    <Tag className="w-5 h-5" />
                    {t("blogPost.content.tags")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {enhancedBlogPost.tags.map((tag, index) => (
                      <motion.span
                        key={index}
                        className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm rounded-full border border-brand-primary/20"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Share Section */}
                <motion.div
                  className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold text-brand-ink dark:text-brand-bg mb-4 flex items-center gap-2">
                    <Share2 className="w-5 h-5" />
                    {t("blogPost.content.share")}
                  </h3>
                  <div className="flex gap-4">
                    <Button variant="tertiary" size="sm">
                      Facebook
                    </Button>
                    <Button variant="tertiary" size="sm">
                      Twitter
                    </Button>
                    <Button variant="tertiary" size="sm">
                      LinkedIn
                    </Button>
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Author Bio */}
                <motion.div
                  initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 mb-8">
                    <h3 className="text-lg font-semibold text-brand-ink dark:text-brand-bg mb-4">
                      {t("blogPost.content.authorBio")}
                    </h3>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-brand-primary to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                        {enhancedBlogPost.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-brand-ink dark:text-brand-bg">
                          {enhancedBlogPost.author}
                        </h4>
                      </div>
                    </div>
                    <p className="text-brand-neutral dark:text-gray-300 text-sm">
                      {enhancedBlogPost.authorBio}
                    </p>
                  </Card>
                </motion.div>

                {/* Comments Section */}
                <motion.div
                  initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-brand-ink dark:text-brand-bg mb-4 flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      {t("blogPost.content.comments")}
                    </h3>
                    <div className="space-y-4">
                      <textarea
                        className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-brand-ink dark:text-brand-bg resize-none"
                        rows="4"
                        placeholder={t("blogPost.content.commentPlaceholder")}
                      />
                      <Button variant="primary" size="sm" className="w-full">
                        <Send className="w-4 h-4 mr-2" />
                        {t("blogPost.content.submitComment")}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="section-padding bg-brand-neutral dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-ink dark:text-brand-bg mb-4">
              {t("blogPost.content.relatedPosts")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Link to={`/blog/${post.id}`}>
                  <Card className="overflow-hidden h-full group hover:shadow-2xl transition-all duration-500">
                    <div className="relative overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className={`absolute top-4 ${isRTL ? "right-4" : "left-4"}`}
                      >
                        <span className="px-3 py-1 bg-brand-primary text-white text-sm rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-brand-ink dark:text-brand-bg mb-3 group-hover:text-brand-primary transition-colors duration-200">
                        {post.title}
                      </h3>

                      <p className="text-brand-neutral dark:text-gray-300 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-sm text-brand-neutral dark:text-gray-400">
                        <span>{post.author}</span>
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
