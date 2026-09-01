"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

import Progress from "./progress";
import EducationStep from "./education-step";
import ExperienceStep from "./experience-step";
import InterestsStep from "./interests-step";
import GoalsStep from "./goals-step";

const TOTAL_STEPS = 4;

export interface AssessmentAnswers {
  education: string;
  experience: string[];
  interests: string[];
  goal: string;
}

const initialAnswers: AssessmentAnswers = {
  education: "",
  experience: [],
  interests: [],
  goal: "",
};

export default function AssessmentShell() {
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] =
    useState<AssessmentAnswers>(initialAnswers);

  const canContinue =
    currentStep === 1
      ? answers.education !== ""
      : currentStep === 2
        ? answers.experience.length > 0
        : currentStep === 3
          ? answers.interests.length > 0
          : answers.goal !== "";

  function nextStep() {
  if (!canContinue) return;

  if (currentStep < TOTAL_STEPS) {
    setCurrentStep((step) => step + 1);
    return;
  }

  const params = new URLSearchParams();

  params.set("education", answers.education);
  params.set("experience", answers.experience.join(","));
  params.set("interests", answers.interests.join(","));
  params.set("goal", answers.goal);

  router.push(`/results?${params.toString()}`);
}

  function previousStep() {
    setCurrentStep((step) => Math.max(step - 1, 1));
  }

  function updateAnswers(
    updates: Partial<AssessmentAnswers>,
  ) {
    setAnswers((current) => ({
      ...current,
      ...updates,
    }));
  }

  function renderStep() {
    switch (currentStep) {
      case 1:
        return (
          <EducationStep
            value={answers.education}
            onChange={(education) => updateAnswers({ education })}
          />
        );

      case 2:
        return (
          <ExperienceStep
            value={answers.experience}
            onChange={(experience) => updateAnswers({ experience })}
          />
        );

      case 3:
        return (
          <InterestsStep
            value={answers.interests}
            onChange={(interests) => updateAnswers({ interests })}
          />
        );

      case 4:
        return (
          <GoalsStep
            value={answers.goal}
            onChange={(goal) => updateAnswers({ goal })}
          />
        );

      default:
        return null;
    }
  }

  return (
    <main className="min-h-screen bg-[#07070a] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 py-6 sm:px-8 sm:py-10">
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

          <span className="hidden text-xs text-white/25 sm:block">
            Career direction assessment
          </span>
        </header>

        <div className="flex flex-1 flex-col justify-center py-12 sm:py-16">
          <div className="mb-10">
            <Progress
              currentStep={currentStep}
              totalSteps={TOTAL_STEPS}
            />
          </div>

          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-10">
            {renderStep()}
          </section>
        </div>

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
            disabled={!canContinue}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all hover:scale-[1.02] disabled:pointer-events-none disabled:opacity-20"
          >
            {currentStep === TOTAL_STEPS
              ? "See my path"
              : "Continue"}

            <ArrowRight size={16} />
          </button>
        </footer>
      </div>
    </main>
  );
}