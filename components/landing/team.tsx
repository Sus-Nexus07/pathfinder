"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Users } from "lucide-react";

const team = [
  {
    number: "01",
    name: "Maidah Dawood",
    role: "Project Lead",
  },
  {
    number: "02",
    name: "Umamah Ashraf",
    role: "Team Member",
  },
  {
    number: "03",
    name: "Zahra Muhammadi",
    role: "Team Member",
  },
  {
    number: "04",
    name: "Richard Obodo",
    role: "Team Member",
  },
];

export default function Team() {
  return (
    <section
      id="team"
      className="border-t border-white/[0.06] bg-[#07070a] px-5 py-28 sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-white/30">
              <Users size={14} />
              The team
            </div>

            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              Built by people
              <br />
              <span className="text-white/35">who understand the problem.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-white/45">
              PathFinder is a project focused on helping students make more
              informed decisions about the skills and careers they want to
              pursue.
            </p>

            <div className="mt-10 border-l border-violet-300/20 pl-5">
              <p className="text-sm leading-6 text-white/50">
                Our goal is simple: turn uncertainty into a direction students
                can actually follow.
              </p>
            </div>
          </motion.div>

          {/* Team list */}
          <div className="border-t border-white/[0.08]">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="group flex items-center justify-between border-b border-white/[0.08] py-7"
              >
                <div className="flex items-center gap-5 sm:gap-8">
                  <span className="font-mono text-xs text-white/20">
                    {member.number}
                  </span>

                  <div>
                    <h3 className="text-lg font-medium tracking-tight text-white sm:text-xl">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-sm text-white/30">
                      {member.role}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-white/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white/40"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}