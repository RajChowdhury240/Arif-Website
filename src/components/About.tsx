"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const interests = [
  { icon: "{ }", label: "Coding" },
  { icon: "AI", label: "Artificial Intelligence" },
  { icon: "Lx", label: "Linux" },
  { icon: "Rd", label: "Reading" },
  { icon: "Ca", label: "Calligraphy" },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="relative py-28 md:py-36" ref={ref}>
      <div className="section-gradient-top absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-7xl px-8 sm:px-12 lg:px-24">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0}
          className="mb-16 flex items-center gap-4"
        >
          <span className="font-mono text-sm text-accent">01.</span>
          <span className="font-display text-4xl tracking-wider md:text-5xl">ABOUT ME</span>
          <span className="hidden h-[1px] flex-1 bg-border md:block" />
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-5">
          {/* Left column: text */}
          <div className="lg:col-span-3">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              className="text-lg leading-relaxed text-text-muted"
            >
              I&apos;m a Full Stack Engineer with{" "}
              <span className="text-text-primary">3+ years</span> of experience
              designing, building, and shipping production-grade web applications
              and cloud-native data platforms. My core expertise spans{" "}
              <span className="text-accent">React</span>,{" "}
              <span className="text-accent">Next.js</span>,{" "}
              <span className="text-accent">Vue.js</span>,{" "}
              <span className="text-accent">Node.js</span>,{" "}
              <span className="text-accent">TypeScript</span>, and{" "}
              <span className="text-accent">Azure/AWS</span> serverless architectures.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              className="mt-6 text-lg leading-relaxed text-text-muted"
            >
              At <span className="text-text-primary">Capgemini Engineering</span>,
              I architect real-time data processing pipelines for enterprise clients
              like <span className="text-text-primary">Toyota Australia</span>,
              reducing end-to-end latency by{" "}
              <span className="text-accent">50%</span> and improving data ingestion
              throughput by <span className="text-accent">45%</span>.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={3}
              className="mt-6 text-lg leading-relaxed text-text-muted"
            >
              During college, I founded{" "}
              <span className="text-text-primary">PuStalk</span> — an e-commerce
              startup that was recognized among the{" "}
              <span className="text-accent">Top 500 startups</span> at Slingshot
              Singapore. In other words, a tech geek who spends free time coding,
              reading, and doing calligraphy.
            </motion.p>

            {/* Interests */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={4}
              className="mt-10 flex flex-wrap gap-3"
            >
              {interests.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center gap-2 rounded-lg border border-border/60 bg-surface/50 px-4 py-2.5 backdrop-blur-sm transition-all duration-300 hover:border-accent/30 hover:bg-accent-dim"
                >
                  <span className="font-mono text-xs text-accent">{item.icon}</span>
                  <span className="text-sm text-text-muted transition-colors group-hover:text-text-primary">
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column: info card */}
          <div className="lg:col-span-2">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              className="glass-card p-8"
            >
              {/* Terminal-style header */}
              <div className="mb-6 flex items-center gap-2 border-b border-border/40 pb-4">
                <div className="h-3 w-3 rounded-full bg-[#FF5F57] shadow-[0_0_6px_rgba(255,95,87,0.3)]" />
                <div className="h-3 w-3 rounded-full bg-[#FFBD2E] shadow-[0_0_6px_rgba(255,189,46,0.3)]" />
                <div className="h-3 w-3 rounded-full bg-[#28C840] shadow-[0_0_6px_rgba(40,200,64,0.3)]" />
                <span className="ml-3 font-mono text-xs text-text-dim">about.json</span>
              </div>

              <div className="font-mono text-sm leading-loose">
                <span className="text-text-dim">{"{"}</span>
                <br />
                <span className="ml-4 text-accent">&quot;name&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#A8DB80]">&quot;Md Arif&quot;</span>
                <span className="text-text-dim">,</span>
                <br />
                <span className="ml-4 text-accent">&quot;location&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#A8DB80]">&quot;Pune, India&quot;</span>
                <span className="text-text-dim">,</span>
                <br />
                <span className="ml-4 text-accent">&quot;role&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#A8DB80]">&quot;Full Stack Engineer&quot;</span>
                <span className="text-text-dim">,</span>
                <br />
                <span className="ml-4 text-accent">&quot;company&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#A8DB80]">&quot;Capgemini Engineering&quot;</span>
                <span className="text-text-dim">,</span>
                <br />
                <span className="ml-4 text-accent">&quot;education&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#A8DB80]">&quot;B.E. Electrical&quot;</span>
                <span className="text-text-dim">,</span>
                <br />
                <span className="ml-4 text-accent">&quot;cgpa&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#D19A66]">8.36</span>
                <span className="text-text-dim">,</span>
                <br />
                <span className="ml-4 text-accent">&quot;startup&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#A8DB80]">&quot;PuStalk&quot;</span>
                <span className="text-text-dim">,</span>
                <br />
                <span className="ml-4 text-accent">&quot;available&quot;</span>
                <span className="text-text-dim">: </span>
                <span className="text-[#56B6C2]">true</span>
                <br />
                <span className="text-text-dim">{"}"}</span>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={3}
              className="mt-4 glass-card p-6"
            >
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-text-dim">
                Certifications
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-accent" />
                  <div>
                    <p className="text-sm text-text-primary">Machine Learning Specialization</p>
                    <p className="font-mono text-xs text-text-dim">Stanford / Coursera</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-accent" />
                  <div>
                    <p className="text-sm text-text-primary">Azure Serverless Functions & Logic Apps</p>
                    <p className="font-mono text-xs text-text-dim">Microsoft</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
