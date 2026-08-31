"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  LockKeyhole,
  Sparkles,
  Target,
} from "lucide-react";

const destinations = [
  {
    label: "AI / ML",
    icon: BrainCircuit,
    position: "left-[8%] top-[14%]",
  },
  {
    label: "Data",
    icon: Database,
    position: "right-[8%] top-[22%]",
  },
  {
    label: "Software",
    icon: Code2,
    position: "left-[4%] bottom-[22%]",
  },
  {
    label: "Cloud",
    icon: Cloud,
    position: "right-[5%] bottom-[16%]",
  },
  {
    label: "Security",
    icon: LockKeyhole,
    position: "right-[29%] bottom-[3%]",
  },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute left-[10%] top-[25%] h-32 w-32 rounded-full bg-cyan-400/5 blur-3xl" />
        <div className="absolute bottom-[10%] right-[8%] h-40 w-40 rounded-full bg-violet-500/5 blur-3xl" />
      </div>

      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-8">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/15 bg-violet-400/5 px-3.5 py-2 text-xs font-medium text-violet-200">
            <Sparkles size={14} />
            <span>Personalized career discovery</span>
          </div>

          <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            Your future
            <br />
            has a{" "}
            <span className="bg-gradient-to-r from-violet-300 via-white to-cyan-300 bg-clip-text text-transparent">
              direction.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
            PathFinder helps students discover technology careers and build
            personalized learning paths based on where they are, what they
            know, and where they want to go.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="/assessment"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-all duration-300 hover:bg-violet-200"
            >
              Build My Path
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#project"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-6 text-sm font-medium text-white/75 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              Explore the project
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-xs text-white/35">
            <span className="h-px w-8 bg-white/15" />
            <span>Built for students navigating tomorrow</span>
          </div>
        </motion.div>

        {/* Career network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto h-[440px] w-full max-w-[600px] sm:h-[520px]"
        >
          {/* Connection lines */}
          <div className="absolute inset-[8%]">
            <div className="absolute left-[18%] top-[21%] h-px w-[28%] rotate-[25deg] bg-gradient-to-r from-violet-400/0 via-violet-400/40 to-violet-400/0" />
            <div className="absolute right-[15%] top-[31%] h-px w-[28%] -rotate-[18deg] bg-gradient-to-r from-cyan-400/0 via-cyan-400/40 to-cyan-400/0" />
            <div className="absolute left-[13%] bottom-[29%] h-px w-[35%] -rotate-[24deg] bg-gradient-to-r from-violet-400/0 via-violet-400/30 to-violet-400/0" />
            <div className="absolute right-[12%] bottom-[23%] h-px w-[32%] rotate-[28deg] bg-gradient-to-r from-cyan-400/0 via-cyan-400/30 to-cyan-400/0" />
          </div>

          {/* Orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] sm:h-[330px] sm:w-[330px]"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 50,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-violet-400/[0.08] sm:h-[460px] sm:w-[460px]"
          />

          {/* Destination nodes */}
          {destinations.map((destination, index) => {
            const Icon = destination.icon;

            return (
              <motion.div
                key={destination.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, index % 2 === 0 ? -7 : 7, 0],
                }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.4 + index * 0.1 },
                  scale: { duration: 0.5, delay: 0.4 + index * 0.1 },
                  y: {
                    duration: 4 + index * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className={`absolute ${destination.position} hidden sm:block`}
              >
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.035] px-3 py-2 backdrop-blur-xl">
                  <Icon size={14} className="text-violet-300" />
                  <span className="text-xs text-white/60">
                    {destination.label}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* Central node */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(139,92,246,0.15)",
                  "0 0 0 22px rgba(139,92,246,0)",
                  "0 0 0 0 rgba(139,92,246,0)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="relative flex h-32 w-32 items-center justify-center rounded-full border border-violet-300/30 bg-violet-500/10 backdrop-blur-xl sm:h-40 sm:w-40"
            >
              <div className="absolute inset-3 rounded-full border border-white/[0.08]" />

              <div className="text-center">
                <Target
                  className="mx-auto mb-2 text-violet-200"
                  size={24}
                  strokeWidth={1.5}
                />
                <span className="block text-[10px] font-medium uppercase tracking-[0.3em] text-white/40">
                  Starting point
                </span>
                <span className="mt-1 block text-xl font-semibold text-white">
                  YOU
                </span>
              </div>
            </motion.div>
          </div>

          {/* Mobile destination hint */}
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] text-white/40 backdrop-blur-xl sm:hidden">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
            Your destination is waiting
          </div>
        </motion.div>
      </div>
    </section>
  );
}