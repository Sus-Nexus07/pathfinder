"use client";

import { Sparkles } from "lucide-react";

export const interestOptions = [
  "Building software",
  "Working with data",
  "Artificial intelligence",
  "Cybersecurity",
  "Cloud & infrastructure",
  "Design & creativity",
];

interface InterestsStepProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export default function InterestsStep({
  value,
  onChange,
}: InterestsStepProps) {
  function toggleOption(option: string) {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
    } else {
      onChange([...value, option]);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
          <Sparkles size={17} strokeWidth={1.5} />
        </div>

        <span className="text-xs uppercase tracking-[0.2em] text-white/30">
          Your interests
        </span>
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
        What kind of work interests you?
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-6 text-white/40 sm:text-base">
        Choose the areas that sound exciting to you. You don't need to have
        experience in them yet.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {interestOptions.map((option) => {
          const selected = value.includes(option);

          return (
            <button
              key={option}
              type="button"
              onClick={() => toggleOption(option)}
              className={`min-h-20 rounded-2xl border p-5 text-left transition-all duration-200 ${
                selected
                  ? "border-white/30 bg-white/[0.08]"
                  : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`text-sm ${
                    selected ? "text-white" : "text-white/55"
                  }`}
                >
                  {option}
                </span>

                <span
                  className={`h-4 w-4 shrink-0 rounded-full border ${
                    selected
                      ? "border-white bg-white shadow-[inset_0_0_0_3px_#17171b]"
                      : "border-white/20"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}