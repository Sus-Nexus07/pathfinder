"use client";

interface ProgressProps {
  currentStep: number;
  totalSteps: number;
}

export default function Progress({
  currentStep,
  totalSteps,
}: ProgressProps) {
  const percentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="text-white/35">
          Step {currentStep} of {totalSteps}
        </span>

        <span className="text-white/25">
          {Math.round(percentage)}%
        </span>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className="h-full rounded-full bg-white/70 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}