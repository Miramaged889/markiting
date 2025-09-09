import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const Careers = () => {
  const { t } = useTranslation();

  const jobOpenings = [
    {
      id: 1,
      title: "Senior Digital Marketing Manager",
      department: "Marketing",
      type: "Full-time",
      location: "Remote",
      description:
        "Lead digital marketing campaigns and drive growth for our clients.",
      requirements: [
        "5+ years experience",
        "Google Ads certified",
        "Analytics expertise",
      ],
    },
    {
      id: 2,
      title: "UI/UX Designer",
      department: "Design",
      type: "Full-time",
      location: "Hybrid",
      description:
        "Create beautiful and intuitive user experiences for web and mobile applications.",
      requirements: [
        "3+ years experience",
        "Figma expertise",
        "Portfolio required",
      ],
    },
    {
      id: 3,
      title: "Frontend Developer",
      department: "Development",
      type: "Full-time",
      location: "Remote",
      description:
        "Build responsive and performant web applications using modern technologies.",
      requirements: [
        "React expertise",
        "TypeScript knowledge",
        "Git proficiency",
      ],
    },
  ];

  const benefits = [
    {
      icon: "🏠",
      title: "Remote Work",
      description: "Work from anywhere in the world",
    },
    {
      icon: "💰",
      title: "Competitive Salary",
      description: "Above-market compensation packages",
    },
    {
      icon: "📚",
      title: "Learning Budget",
      description: "Annual budget for courses and conferences",
    },
    {
      icon: "🏥",
      title: "Health Insurance",
      description: "Comprehensive health coverage",
    },
    {
      icon: "🎯",
      title: "Career Growth",
      description: "Clear paths for advancement",
    },
    {
      icon: "🎉",
      title: "Team Events",
      description: "Regular team building activities",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-brand-bg dark:bg-brand-ink">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-ink dark:text-brand-bg mb-6">
              {t("nav.careers")}
            </h1>
            <p className="text-lg md:text-xl text-brand-neutral dark:text-brand-neutral leading-relaxed">
              Join our team of creative professionals and help shape the future
              of digital marketing. We're always looking for talented
              individuals who share our passion for innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-brand-neutral dark:bg-brand-neutral">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-ink dark:text-brand-bg mb-6">
              Why Work With Us?
            </h2>
            <p className="text-lg text-brand-neutral dark:text-brand-neutral max-w-3xl mx-auto">
              We offer a supportive environment where creativity thrives and
              innovation is encouraged.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 text-center h-full">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold text-brand-ink dark:text-brand-bg mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-brand-neutral dark:text-brand-neutral">
                    {benefit.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section-padding bg-brand-bg dark:bg-brand-ink">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-ink dark:text-brand-bg mb-6">
              Open Positions
            </h2>
            <p className="text-lg text-brand-neutral dark:text-brand-neutral max-w-3xl mx-auto">
              Explore our current job openings and find the perfect role for
              your skills and interests.
            </p>
          </motion.div>

          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-brand-ink dark:text-brand-bg mb-2">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 mb-4">
                        <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm rounded-full">
                          {job.department}
                        </span>
                        <span className="px-3 py-1 bg-brand-neutral/20 text-brand-neutral text-sm rounded-full">
                          {job.type}
                        </span>
                        <span className="px-3 py-1 bg-brand-neutral/20 text-brand-neutral text-sm rounded-full">
                          {job.location}
                        </span>
                      </div>
                      <p className="text-brand-neutral dark:text-brand-neutral mb-4">
                        {job.description}
                      </p>
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-brand-neutral dark:text-brand-neutral uppercase tracking-wide">
                          Requirements:
                        </h4>
                        <ul className="flex flex-wrap gap-2">
                          {job.requirements.map((req, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-brand-neutral dark:text-brand-neutral"
                            >
                              • {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="lg:ml-8">
                      <Button variant="primary" size="lg">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
