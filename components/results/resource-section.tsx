import {
  ArrowUpRight,
  BookOpen,
  CircleDollarSign,
  PlayCircle,
  Wrench,
} from "lucide-react";

import type { LearningResource } from "@/lib/resources";

interface ResourceSectionProps {
  resources: LearningResource[];
}

const typeIcons = {
  Course: PlayCircle,
  Documentation: BookOpen,
  Practice: Wrench,
  Guide: BookOpen,
};

export default function ResourceSection({
  resources,
}: ResourceSectionProps) {
  if (resources.length === 0) {
    return null;
  }

  return (
    <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/25">
            Where to start
          </p>

          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            Resources matched to your path
          </h2>
        </div>

        <span className="text-xs text-white/25">
          Beginner-friendly picks
        </span>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-6 text-white/40">
        You don't need to figure everything out alone. These resources
        match the skills recommended for your career direction.
      </p>

      <div className="mt-8 space-y-3">
        {resources.map((resource) => {
          const Icon = typeIcons[resource.type];

          return (
            <article
              key={resource.id}
              className="group rounded-2xl border border-white/[0.07] bg-black/10 p-5 transition-colors hover:border-white/[0.14] hover:bg-white/[0.035]"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/50">
                    <Icon size={17} strokeWidth={1.5} />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-medium text-white/85">
                        {resource.title}
                      </h3>

                      <span className="rounded-full border border-white/[0.08] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-white/30">
                        {resource.cost}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/30">
                      <span>{resource.provider}</span>
                      <span className="h-1 w-1 rounded-full bg-white/20" />
                      <span>{resource.type}</span>
                      <span className="h-1 w-1 rounded-full bg-white/20" />
                      <span>{resource.level}</span>
                    </div>

                    <p className="mt-3 max-w-xl text-xs leading-5 text-white/40">
                      {resource.description}
                    </p>
                  </div>
                </div>

                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/[0.1] px-4 py-2 text-xs font-medium text-white/60 transition-all hover:border-white/20 hover:bg-white hover:text-black"
                >
                  Start learning
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.7}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
        <CircleDollarSign
          size={16}
          strokeWidth={1.5}
          className="mt-0.5 shrink-0 text-white/30"
        />

        <p className="text-xs leading-5 text-white/35">
          We've prioritized free resources here so you can start
          building skills without needing a large budget.
        </p>
      </div>
    </section>
  );
}