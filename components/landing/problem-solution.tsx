"use client";

import { motion } from "motion/react";
import {
  ArrowDown,
  BrainCircuit,
  Compass,
  GraduationCap,
  Target,
  Sparkles,
} from "lucide-react";

const problems = [
  "I don't know which tech career fits me.",
  "I don't know what skills I should learn.",
  "I have studied some things, but don't know what comes next.",
];

const outcomes = [
  {
    icon: Compass,
    title: "Find your direction",
    description:
      "Discover technology career paths that align with your background and interests.",
  },
  {
    icon: BrainCircuit,
    title: "Understand your gaps",
    description:
      "See the skills you already have and what you need to learn next.",
  },
  {
    icon: Target,
    title: "Follow a clear path",
    description:
      "Get a structured learning direction that moves you toward your career goal.",
  },
];

export default function ProblemSolution() {
  return (
    <section
      id="project"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#09090d] px-5 py-28 sm:px-8 lg:px-12 lg:py-36"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-500/[0.045] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section introduction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-violet-300/70">
            <Sparkles size={14} />
            The problem
          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            Too many possibilities.
            <br />
            <span className="text-white/35">Not enough direction.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/50 sm:text-lg sm:leading-8">
            Students can find thousands of courses and countless technology
            careers online. The difficult part is knowing which direction
            actually makes sense for them.
          </p>
        </motion.div>

        {/* Problem → solution visual */}
        <div className="mt-16 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Problem panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-9"
          >
            <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-white/[0.025] blur-3xl" />

            <div className="relative">
              <div className="mb-8 flex items-center justify-between">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/45">
                  Before PathFinder
                </span>

                <GraduationCap
                  size={22}
                  className="text-white/25"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                “What should I learn?”
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/40">
                A question many students face when trying to enter technology.
              </p>

              <div className="mt-8 space-y-3">
                {problems.map((problem, index) => (
                  <motion.div
                    key={problem}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-black/20 p-4"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/10 text-[10px] text-white/30">
                      ?
                    </span>

                    <span className="text-sm leading-5 text-white/55">
                      {problem}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Solution panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-violet-400/15 bg-violet-500/[0.055] p-7 sm:p-9"
          >
            <div className="absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-violet-500/[0.08] blur-[80px]" />

            <div className="relative">
              <div className="mb-8 flex items-center justify-between">
                <span className="rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3 py-1.5 text-xs text-violet-200/70">
                  With PathFinder
                </span>

                <Compass
                  size={22}
                  className="text-violet-300/60"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                “Here's your path.”
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/45">
                PathFinder connects where a student is today with where they
                want to go.
              </p>

              <div className="mt-8 space-y-3">
                {outcomes.map((outcome, index) => {
                  const Icon = outcome.icon;

                  return (
                    <motion.div
                      key={outcome.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + index * 0.1 }}
                      className="group flex gap-4 rounded-2xl border border-white/[0.06] bg-black/15 p-4 transition-colors duration-300 hover:border-violet-300/15 hover:bg-white/[0.035]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-300/10 bg-violet-300/[0.06] text-violet-200">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>

                      <div>
                        <h4 className="text-sm font-medium text-white">
                          {outcome.title}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-white/40">
                          {outcome.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Transition */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 flex flex-col items-center text-center"
        >
          <p className="text-sm text-white/35">
            Your background is the starting point.
          </p>

          <ArrowDown
            size={18}
            className="mt-4 animate-bounce text-violet-300/50"
          />

          <p className="mt-4 text-sm font-medium text-white/60">
            Your goal becomes the destination.
          </p>
        </motion.div>
      </div>
    </section>
  );
}