"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const introSteps = [
  { label: "RK", status: "Starting portfolio", kind: "logo" },
  { label: "Developer Terminal", status: "Opening developer workspace", kind: "terminal" },
  { label: "Raviranjan Kumar", status: "Loading profile", kind: "name" },
  { label: "Software Developer", detail: "Full Stack Developer", status: "Preparing experience", kind: "role" },
  { label: "Building reliable web products", status: "Ready to explore", kind: "product" },
] as const;

export default function PageIntro() {
  const [step, setStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const stepDuration = reducedMotion ? 120 : 560;
    const finishDelay = reducedMotion ? 220 : 850;
    const stepTimer = window.setInterval(() => {
      setStep((current) => {
        if (current >= introSteps.length - 1) {
          window.clearInterval(stepTimer);
          window.setTimeout(() => setIsVisible(false), finishDelay);
          return current;
        }
        return current + 1;
      });
    }, stepDuration);

    return () => window.clearInterval(stepTimer);
  }, [reducedMotion]);

  const currentStep = introSteps[step];
  const progress = ((step + 1) / introSteps.length) * 100;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[var(--background)] px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: "easeInOut" }}
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio: ${currentStep.label}`}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,var(--glow-primary),transparent_38%)]" />

          <motion.div
            key={currentStep.kind}
            className="relative flex min-h-52 w-full max-w-xl flex-col items-center justify-center text-center"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 1.02 }}
            transition={{ duration: reducedMotion ? 0 : 0.4, ease: "easeOut" }}
          >
            {currentStep.kind === "logo" && (
              <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-3xl font-bold tracking-[-0.08em] text-white shadow-2xl shadow-[var(--glow-primary)]">
                {currentStep.label}
              </div>
            )}

            {currentStep.kind === "terminal" && (
              <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left font-mono text-sm shadow-2xl shadow-[var(--glow-primary)]">
                <div className="mb-4 flex items-center gap-2 border-b border-[var(--border)] pb-3 text-xs text-[var(--text-muted)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--error)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--warning)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--success)]" />
                  <span className="ml-2">~/raviranjan/portfolio</span>
                </div>
                <p className="text-[var(--primary)]">❯ Developer Terminal</p>
              </div>
            )}

            {currentStep.kind === "name" && (
              <h1 className="text-4xl font-bold tracking-[-0.06em] text-[var(--text-primary)] sm:text-6xl">
                Raviranjan <span className="gradient-text">Kumar</span>
              </h1>
            )}

            {currentStep.kind === "role" && (
              <div>
                <p className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  {currentStep.label}
                </p>
                <p className="mt-3 text-base font-medium tracking-[0.08em] text-[var(--primary)] sm:text-lg">
                  {currentStep.detail}
                </p>
              </div>
            )}

            {currentStep.kind === "product" && (
              <div>
                <p className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  {currentStep.label}
                </p>
                <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]" />
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {["React", "Next.js", "Tailwind CSS", "TypeScript"].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text-muted)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <div className="absolute bottom-12 left-1/2 w-[min(100%-3rem,28rem)] -translate-x-1/2">
            <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>{currentStep.status}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div
              className="h-1.5 overflow-hidden rounded-full bg-[var(--surface)]"
              role="progressbar"
              aria-label="Portfolio loading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
