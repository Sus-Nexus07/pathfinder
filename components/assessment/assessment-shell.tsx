"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import Progress from "./progress";

const TOTAL_STEPS = 4;

export default function AssessmentShell() {
  const [currentStep, setCurrentStep] = useState(1);

  function nextStep() {
    setCurrentStep((step) => Math.min(step + 1, TOTAL_STEPS));
  }

  function previousStep() {
    setCurrentStep((step) => Math.max(step - 1, 1));
  }

  return (
    <main className="min-h-screen bg-[#07070a] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 py-6 sm:px-8 sm:py-10">
        {/* Header */}
        <header className="flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-medium tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
              <Compass size={16} strokeWidth={1.5} />
            </span>

            PathFinder
          </a>

          <span className="text-xs text-white/25">
            Career direction assessment
          </span>
        </header>

        {/* Main content */}
        <div className="flex flex-1 flex-col justify-center py-16">
          <div className="mb-10">
            <Progress
              currentStep={currentStep}
              totalSteps={TOTAL_STEPS}
            />
          </div>

          {/* Temporary step content */}
          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-white/30">
              Getting to know you
            </p>

            <h1 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Let's find your direction.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-white/40 sm:text-base sm:leading-7">
              Answer a few questions about your background, interests and
              goals. Your answers will help PathFinder suggest a direction
              that's relevant to you.
            </p>

            <div className="mt-10 rounded-2xl border border-white/[0.06] bg-black/20 p-5">
              <p className="text-sm leading-6 text-white/45">
                Assessment step {currentStep}
              </p>
            </div>
          </section>
        </div>

        {/* Navigation */}
        <footer className="flex items-center justify-between border-t border-white/[0.06] pt-6">
          <button
            type="button"
            onClick={previousStep}
            disabled={currentStep === 1}
            className="inline-flex items-center gap-2 text-sm text-white/35 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-20"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <button
            type="button"
            onClick={nextStep}
            disabled={currentStep === TOTAL_STEPS}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.02] disabled:pointer-events-none disabled:opacity-30"
          >
            Continue
            <ArrowRight size={16} />
          </button>
        </footer>
      </div>
    </main>
  );
}