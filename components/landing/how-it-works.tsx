"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Map,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell us about yourself",
    description:
      "Share your educational background, what you've studied, and the areas of technology that interest you.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Define your destination",
    description:
      "Tell PathFinder what kind of career you're working toward and what you hope to achieve.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Discover your direction",
    description:
      "Your background, interests, and goals are compared to relevant technology career paths.",
    icon: Map,
  },
  {
    number: "04",
    title: "Get your learning path",
    description:
      "See the skills you need to develop and a practical sequence for moving toward your chosen direction.",
    icon: BookOpen,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/[0.06] bg-[#07070a] px-5 py-28 sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/35">
            How it works
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            From uncertainty
            <br />
            <span className="text-white/35">to a clear next step.</span>
          </h2>

          <p className="mt-6 text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
            PathFinder turns information about a student into a practical
            direction for their technology career.
          </p>
        </motion.div>

        {/* Journey */}
        <div className="relative mt-20">
          {/* Connecting line */}
          <div className="absolute bottom-0 left-[20px] top-0 w-px bg-gradient-to-b from-violet-400/40 via-white/10 to-transparent sm:left-[31px]" />

          <div className="space-y-12 sm:space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="relative grid gap-6 pl-14 sm:grid-cols-[110px_1fr] sm:gap-10 sm:pl-0"
                >
                  {/* Number */}
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#07070a] text-xs font-medium text-white/40 sm:static sm:h-16 sm:w-16">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="max-w-2xl">
                    <div className="mb-3 flex items-center gap-3">
                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        className="text-violet-300/70"
                      />

                      <span className="text-xs uppercase tracking-[0.2em] text-white/30">
                        Step {index + 1}
                      </span>
                    </div>

                    <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-white/40 sm:text-base sm:leading-7">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden self-center sm:block">
                      <ArrowRight
                        size={18}
                        className="text-white/10"
                        strokeWidth={1.5}
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 border-t border-white/[0.06] pt-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-6 text-white/35">
              No two students start from exactly the same place. That's why
              the path should be personal.
            </p>

            <a
              href="/assessment"
              className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-white transition-colors hover:text-violet-200"
            >
              Try the assessment
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}