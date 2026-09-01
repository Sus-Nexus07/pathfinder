import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Sparkles,
  Target,
  GraduationCap,
  BriefcaseBusiness,
  ChevronRight,
} from "lucide-react";

import { getRecommendation } from "@/lib/recommendations";
import ResourceSection from "@/components/results/resource-section";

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
    <main className="min-h-screen overflow-hidden bg-[#07070a] text-white">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-20rem] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-white/[0.025] blur-3xl" />
        <div className="absolute bottom-[-18rem] right-[-10rem] h-[28rem] w-[28rem] rounded-full bg-white/[0.015] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
        {/* NAVBAR */}
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors group-hover:bg-white/[0.07]">
              <Compass size={17} strokeWidth={1.5} />
            </span>

            <span className="text-sm font-medium tracking-tight">
              PathFinder
            </span>
          </Link>

          <Link
            href="/assessment"
            className="group inline-flex items-center gap-2 text-xs text-white/35 transition-colors hover:text-white"
          >
            Retake assessment
            <ChevronRight
              size={13}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </header>

        {/* HERO */}
        <section className="mx-auto max-w-4xl pb-20 pt-24 text-center sm:pb-28 sm:pt-32">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-white/40">
            <Sparkles size={13} strokeWidth={1.5} />
            Your personalized path
          </div>

          <p className="text-sm text-white/30">
            Based on your education, experience, interests and goals
          </p>

          <h1 className="mt-5 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">
            {career.shortTitle}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/40 sm:text-lg">
            {career.description}
          </p>

          {/* MATCH */}
          <div className="mx-auto mt-10 flex w-fit items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 text-left">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/25">
                Match
              </p>

              <p className="mt-1 text-3xl font-semibold tracking-[-0.04em]">
                {score}%
              </p>
            </div>

            <div className="h-10 w-px bg-white/10" />

            <div>
              <p className="text-sm font-medium text-white/70">
                Strong alignment
              </p>

              <p className="mt-1 text-xs text-white/30">
                Your answers point in this direction
              </p>
            </div>
          </div>
        </section>

        {/* WHY THIS PATH */}
        <section className="mx-auto max-w-5xl">
          <div className="mb-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/25">
              Why this path
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Your answers tell a story.
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/35">
              PathFinder connects your existing background with the direction
              you want to take next.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {/* Goal */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors hover:bg-white/[0.04]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035]">
                <Target size={16} strokeWidth={1.5} />
              </div>

              <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-white/25">
                Career goal
              </p>

              <p className="mt-2 text-sm font-medium text-white/75">
                {answers.goal || "Not provided"}
              </p>
            </div>

            {/* Interests */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors hover:bg-white/[0.04]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035]">
                <Sparkles size={16} strokeWidth={1.5} />
              </div>

              <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-white/25">
                Interests
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {answers.interests.length > 0 ? (
                  answers.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs text-white/55"
                    >
                      {interest}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-white/35">
                    Not provided
                  </span>
                )}
              </div>
            </div>

            {/* Experience */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors hover:bg-white/[0.04]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035]">
                <BriefcaseBusiness
                  size={16}
                  strokeWidth={1.5}
                />
              </div>

              <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-white/25">
                Experience
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {answers.experience.length > 0 ? (
                  answers.experience.map((experience) => (
                    <span
                      key={experience}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs text-white/55"
                    >
                      {experience}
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

          {/* Explanation */}
          {reasons.length > 0 && (
            <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-black">
                  <Check size={15} strokeWidth={2.5} />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-white/60">
                    Why PathFinder recommended this
                  </p>

                  {reasons.map((reason) => (
                    <p
                      key={reason}
                      className="text-sm leading-6 text-white/40"
                    >
                      {reason}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ROADMAP */}
        <section className="mx-auto mt-24 max-w-5xl">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/25">
                Your learning path
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Start where you are.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/35">
                A five-step direction designed to move you from your current
                foundation toward your chosen career.
              </p>
            </div>

            <span className="text-xs text-white/20">
              {career.roadmap.length} steps
            </span>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute bottom-8 left-[19px] top-8 w-px bg-white/[0.08] sm:left-[23px]" />

            <div className="space-y-3">
              {career.roadmap.map((step, index) => (
                <article
                  key={step.title}
                  className="group relative rounded-2xl border border-white/[0.08] bg-[#0a0a0d] p-5 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.025] sm:p-7"
                >
                  <div className="flex gap-5 sm:gap-7">
                    {/* Number */}
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0a0a0d] font-mono text-xs text-white/35 transition-colors group-hover:border-white/20 group-hover:text-white/60 sm:h-12 sm:w-12">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-base font-medium text-white/85 sm:text-lg">
                          {step.title}
                        </h3>

                        <span className="text-[10px] uppercase tracking-[0.16em] text-white/20">
                          Step {index + 1}
                        </span>
                      </div>

                      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/40">
                        {step.description}
                      </p>

                      {/* Skills */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {step.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[11px] text-white/40"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Outcome */}
                      <div className="mt-5 border-l border-white/10 pl-4">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-white/20">
                          What you'll be able to do
                        </p>

                        <p className="mt-1 text-sm leading-6 text-white/55">
                          {step.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CAREER DESTINATIONS */}
        <section className="mx-auto mt-24 max-w-5xl">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/25">
                  Where this can lead
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Your options don't end here.
                </h2>
              </div>

              <GraduationCap
                size={24}
                strokeWidth={1.3}
                className="text-white/25"
              />
            </div>

            <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {career.id === "software-engineering" && (
                <>
                  <Destination name="Frontend Developer" />
                  <Destination name="Backend Developer" />
                  <Destination name="Full-stack Developer" />
                </>
              )}

              {career.id === "data-science" && (
                <>
                  <Destination name="Data Scientist" />
                  <Destination name="Data Analyst" />
                  <Destination name="BI Analyst" />
                </>
              )}

              {career.id === "ai-machine-learning" && (
                <>
                  <Destination name="Machine Learning Engineer" />
                  <Destination name="AI Engineer" />
                  <Destination name="Data Scientist" />
                </>
              )}

              {career.id === "cybersecurity" && (
                <>
                  <Destination name="Security Analyst" />
                  <Destination name="SOC Analyst" />
                  <Destination name="Security Engineer" />
                </>
              )}

              {career.id === "cloud-devops" && (
                <>
                  <Destination name="Cloud Engineer" />
                  <Destination name="DevOps Engineer" />
                  <Destination name="Site Reliability Engineer" />
                </>
              )}

              {career.id === "ui-ux-design" && (
                <>
                  <Destination name="UI Designer" />
                  <Destination name="UX Designer" />
                  <Destination name="Product Designer" />
                </>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-3xl pb-16 pt-24 text-center sm:pb-24 sm:pt-32">
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/20">
            Your next step starts here
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            You know where you're going.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/35">
            PathFinder gives you a direction. The next step is yours to take.
          </p>
          <ResourceSection resources={recommendation.resources} />
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/assessment"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/55 transition-all hover:border-white/20 hover:bg-white/[0.03] hover:text-white"
            >
              Retake assessment
            </Link>

            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
            >
              Explore PathFinder

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/[0.06] py-6 text-center">
          <p className="text-[11px] text-white/20">
            PathFinder · Personalized learning directions for students
          </p>
        </footer>
      </div>
    </main>
  );
}

function Destination({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10">
        <ArrowRight size={12} strokeWidth={1.5} />
      </span>

      <span className="text-sm text-white/55">
        {name}
      </span>
    </div>
  );
}