"use client";

import { motion } from "framer-motion";
import "../home.css"; // or create services.css

export default function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "Build responsive, lightning-fast web applications with Next.js and React.",
      icon: "💻",
    },
    {
      title: "UI/UX Design",
      description:
        "Design modern, user-friendly interfaces that provide seamless user experiences.",
      icon: "🎨",
    },
    {
      title: "API Integration",
      description:
        "Easily connect your app with REST or GraphQL APIs to deliver dynamic content.",
      icon: "🔗",
    },
    {
      title: "Performance Optimization",
      description:
        "Enhance site speed, SEO, and user engagement with optimized code and assets.",
      icon: "⚡",
    },
    {
      title: "SEO & Marketing",
      description:
        "Improve visibility with best SEO practices and reach more users organically.",
      icon: "🚀",
    },
    {
      title: "Maintenance & Support",
      description:
        "Keep your web apps up-to-date, secure, and bug-free with regular maintenance.",
      icon: "🛠️",
    },
  ];

  return (
    <section className="services-section bg-gradient-to-b from-gray-50 to-gray-200 py-20 px-8">
      <motion.h1
        className="text-5xl font-bold text-center mb-12 text-gray-900"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Our <span className="text-blue-600">Services</span>
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h2 className="text-2xl font-semibold mb-3 text-gray-800">
              {service.title}
            </h2>
            <p className="text-gray-600">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
