"use client";

import { Target } from "lucide-react";

export const goalOptions = [
  "Software Engineering",
  "Data Science",
  "AI / Machine Learning",
  "Cybersecurity",
  "Cloud / DevOps",
  "UI / UX Design",
];

interface GoalsStepProps {
  value: string;
  onChange: (value: string) => void;
}

export default function GoalsStep({
  value,
  onChange,
}: GoalsStepProps) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
          <Target size={17} strokeWidth={1.5} />
        </div>

        <span className="text-xs uppercase tracking-[0.2em] text-white/30">
          Your destination
        </span>
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
        Where would you like to go?
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-6 text-white/40 sm:text-base">
        Pick the career direction you're currently most interested in.
      </p>

      <div className="mt-10 grid gap-3">
        {goalOptions.map((option) => {
          const selected = value === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                selected
                  ? "border-white/30 bg-white/[0.08]"
                  : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
              }`}
            >
              <span
                className={`text-sm ${
                  selected ? "text-white" : "text-white/55"
                }`}
              >
                {option}
              </span>

              <span
                className={`h-4 w-4 rounded-full border transition-all ${
                  selected
                    ? "border-white bg-white shadow-[inset_0_0_0_3px_#17171b]"
                    : "border-white/20"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}