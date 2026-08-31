"use client";

import { Code2 } from "lucide-react";

export const experienceOptions = [
  "Programming",
  "Python",
  "JavaScript",
  "HTML / CSS",
  "Data & analytics",
  "Networking",
  "Cybersecurity",
  "AI / Machine Learning",
  "UI / UX design",
  "Nothing yet",
];

interface ExperienceStepProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export default function ExperienceStep({
  value,
  onChange,
}: ExperienceStepProps) {
  function toggleOption(option: string) {
    if (option === "Nothing yet") {
      onChange(value.includes(option) ? [] : [option]);
      return;
    }

    const withoutNothing = value.filter((item) => item !== "Nothing yet");

    if (withoutNothing.includes(option)) {
      onChange(withoutNothing.filter((item) => item !== option));
    } else {
      onChange([...withoutNothing, option]);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
          <Code2 size={17} strokeWidth={1.5} />
        </div>

        <span className="text-xs uppercase tracking-[0.2em] text-white/30">
          Your experience
        </span>
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
        What have you already explored?
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-6 text-white/40 sm:text-base">
        Select everything you've studied, practiced, or experimented with.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {experienceOptions.map((option) => {
          const selected = value.includes(option);

          return (
            <button
              key={option}
              type="button"
              onClick={() => toggleOption(option)}
              className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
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
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                    selected
                      ? "border-white bg-white text-black"
                      : "border-white/20"
                  }`}
                >
                  {selected ? "✓" : ""}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-white/25">
        You can select more than one.
      </p>
    </div>
  );
}