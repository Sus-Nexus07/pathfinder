import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Sparkles,
} from "lucide-react";

import { getRecommendation } from "@/lib/recommendations";

interface ResultsPageProps {
  searchParams: Promise<{
    education?: string;
    experience?: string;
    interests?: string;
    goal?: string;
  }>;
}

function parseList(value?: string) {
  if (!value) return [];

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default async function ResultsPage({
  searchParams,
}: ResultsPageProps) {
  const params = await searchParams;

  const answers = {
    education: params.education ?? "",
    experience: parseList(params.experience),
    interests: parseList(params.interests),
    goal: params.goal ?? "",
  };

  const recommendation = getRecommendation(answers);

  const { career, score, reasons } = recommendation;

  return (
    <main className="min-h-screen bg-[#07070a] text-white">
      <div className="mx-auto w-full max-w-5xl px-5 py-6 sm:px-8 sm:py-10">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
              <Compass size={16} strokeWidth={1.5} />
            </span>

            PathFinder
          </Link>

          <Link
            href="/assessment"
            className="text-xs text-white/35 transition-colors hover:text-white"
          >
            Retake assessment
          </Link>
        </header>

        <div className="mx-auto max-w-3xl py-16 sm:py-24">
          <div className="mb-10">
            <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/30">
              <Sparkles size={14} strokeWidth={1.5} />
              Your personalized path
            </div>

            <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
              We think you should explore
              <span className="mt-2 block text-white/45">
                {career.shortTitle}.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/40">
              Your recommendation is based on what you've studied,
              what interests you, and the career direction you selected.
            </p>
          </div>

          <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025]">
            <div className="border-b border-white/[0.07] p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/25">
                    Recommended direction
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {career.title}
                  </h2>
                </div>

                <div className="sm:text-right">
                  <p className="text-4xl font-semibold tracking-[-0.04em]">
                    {score}%
                  </p>

                  <p className="mt-1 text-xs text-white/30">
                    match
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-6 text-white/40">
                {career.description}
              </p>
            </div>

            <div className="grid gap-px bg-white/[0.07] sm:grid-cols-2">
              <div className="bg-[#0a0a0d] p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-white/25">
                  Why this path?
                </p>

                <div className="mt-6 space-y-4">
                  {reasons.map((reason) => (
                    <div
                      key={reason}
                      className="flex gap-3"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-black">
                        <Check size={12} strokeWidth={2.5} />
                      </span>

                      <p className="text-sm leading-6 text-white/55">
                        {reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0a0a0d] p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-white/25">
                  Your starting point
                </p>

                <div className="mt-6">
                  <p className="text-sm text-white/35">
                    Education
                  </p>

                  <p className="mt-1 text-sm text-white/75">
                    {answers.education || "Not provided"}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="text-sm text-white/35">
                    Experience
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {answers.experience.length > 0 ? (
                      answers.experience.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/50"
                        >
                          {item}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-white/35">
                        Nothing selected
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/25">
                  Suggested roadmap
                </p>

                <h2 className="mt-2 text-xl font-semibold tracking-tight">
                  Your next five steps
                </h2>
              </div>

              <span className="text-xs text-white/25">
                Start where you are
              </span>
            </div>

            <div className="mt-8">
              {career.roadmap.map((step, index) => (
                <div
                  key={step}
                  className="flex gap-5 border-t border-white/[0.07] py-5"
                >
                  <span className="font-mono text-xs text-white/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm text-white/65">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/assessment"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 transition-colors hover:border-white/20 hover:text-white"
            >
              Retake assessment
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
            >
              Explore PathFinder
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}