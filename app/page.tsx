"use client";

import { motion } from "framer-motion";
import "./home.css";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/about"); // 👈 navigate to About page
  };

  return (
    <section className="hero-section">
      {/* Left side text with animation */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="hero-title">
          Level Up with <span className="hero-highlight">Next.js</span>
        </h1>

        <motion.p
          className="hero-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Build lightning-fast, modern web apps using React and Next.js!
        </motion.p>

        <motion.button
          className="hero-btn"
          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 20px rgba(37, 99, 235, 0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
        >
          🚀 Get Started
        </motion.button>
      </motion.div>

      {/* Right side image with fade-in and zoom effect */}
      <motion.img
        src="https://illustrations.popsy.co/gray/work-from-home.svg"
        alt="Next.js illustration"
        className="hero-image"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      />
    </section>
  );
}
