"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import "../home.css";

export default function About() {
  return (
    <section className="about-section">
      <motion.div
        className="about-text"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="hero-title">
          About <span className="hero-highlight">Next.js Journey</span>
        </h1>

        <p className="hero-text">
          Next.js is a powerful React framework that makes web apps faster and
          easier to build. It handles routing, optimization, and server-side
          rendering — all out of the box.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <Image
          src="/next.svg"
          alt="About Next.js"
          width={400}
          height={400}
          className="hero-image"
          priority
        />
      </motion.div>
    </section>
  );
}
