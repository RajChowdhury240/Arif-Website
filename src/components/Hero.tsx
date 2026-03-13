"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

const roles = [
  "Full Stack Engineer",
  "Cloud Architect",
  "Startup Founder",
  "Linux Enthusiast",
];

export default function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!nameRef.current) return;

    const letters = nameRef.current.querySelectorAll(".letter");
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      letters,
      { y: 120, opacity: 0, rotateX: -90 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.05,
      }
    );

    if (lineRef.current) {
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power2.inOut" },
        "-=0.5"
      );
    }
  }, []);

  const nameText = "MD ARIF";

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background effects */}
      <div className="hero-gradient absolute inset-0" />
      <div className="grid-bg absolute inset-0" />

      {/* Floating accent shapes */}
      <motion.div
        className="absolute top-1/4 right-1/4 h-[300px] w-[300px] rounded-full opacity-[0.03]"
        style={{ background: "radial-gradient(circle, #CCFF00, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/4 h-[200px] w-[200px] rounded-full opacity-[0.02]"
        style={{ background: "radial-gradient(circle, #CCFF00, transparent 70%)" }}
        animate={{ scale: [1, 1.3, 1], x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-8 py-32 sm:px-12 lg:px-24">
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-[1px] w-8 bg-accent" />
          <span className="font-mono text-sm tracking-[0.3em] text-accent">
            HELLO, I&apos;M
          </span>
        </motion.div>

        {/* Main Name */}
        <h1
          ref={nameRef}
          className="font-display text-[clamp(3.5rem,13vw,12rem)] leading-[0.9] tracking-tight"
          style={{ perspective: "1000px" }}
        >
          {nameText.split("").map((char, i) => (
            <span
              key={i}
              className="letter inline-block"
              style={{
                transformOrigin: "bottom center",
                opacity: 0,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Animated line */}
        <div
          ref={lineRef}
          className="my-8 h-[2px] w-full max-w-2xl origin-left bg-gradient-to-r from-accent via-accent/50 to-transparent"
          style={{ transform: "scaleX(0)" }}
        />

        {/* Subtitle with role rotation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <RoleRotator roles={roles} />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
        >
          Building cloud-native platforms & scalable web applications.
          <br />
          <span className="text-text-dim">
            Architecting real-time data pipelines for enterprise clients.
          </span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            className="magnetic-btn group inline-flex items-center justify-center border border-accent bg-accent px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-background transition-all"
            data-cursor-hover
          >
            <span className="flex items-center gap-2">
              View My Work
              <svg
                className="h-3 w-3 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
          <a
            href="https://drive.google.com/file/d/1JVDdU5zly8mP9-l-3NKlkHbL1SqoZb1M/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn group inline-flex items-center justify-center border border-border px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-text-primary transition-all hover:border-accent hover:text-background"
            data-cursor-hover
          >
            <span className="flex items-center gap-2">
              Resume
              <svg
                className="h-3 w-3 transition-transform group-hover:-translate-y-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </span>
          </a>
          <a
            href="#contact"
            className="magnetic-btn group inline-flex items-center justify-center border border-border px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-text-primary transition-all hover:border-accent hover:text-background"
            data-cursor-hover
          >
            <span>Get In Touch</span>
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-16 flex flex-wrap gap-8 border-t border-border pt-8 sm:gap-16"
        >
          {[
            { value: "3+", label: "Years Experience" },
            { value: "Top 500", label: "Slingshot Singapore" },
            { value: "50%", label: "Latency Reduced" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl tracking-wider text-accent">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-dim">
          Scroll
        </span>
        <div className="flex h-10 w-5 items-start justify-center rounded-full border border-text-dim p-1">
          <div className="scroll-indicator h-2 w-1 rounded-full bg-accent" />
        </div>
      </motion.div>
    </section>
  );
}

/* Role rotation component */
function RoleRotator({ roles }: { roles: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % roles.length;
      if (containerRef.current) {
        const spans = containerRef.current.querySelectorAll("span");
        spans.forEach((span, i) => {
          if (i === indexRef.current) {
            gsap.fromTo(
              span,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
            );
            span.style.display = "block";
          } else {
            gsap.to(span, {
              y: -30,
              opacity: 0,
              duration: 0.3,
              ease: "power3.in",
              onComplete: () => {
                span.style.display = "none";
              },
            });
          }
        });
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [roles]);

  return (
    <div ref={containerRef} className="relative h-8 overflow-hidden">
      {roles.map((role, i) => (
        <span
          key={role}
          className="font-mono text-sm tracking-[0.15em] text-text-primary"
          style={{ display: i === 0 ? "block" : "none" }}
        >
          {"// "}
          <span className="text-accent">{role}</span>
        </span>
      ))}
    </div>
  );
}
