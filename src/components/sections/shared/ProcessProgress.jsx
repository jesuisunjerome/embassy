import { Check } from "lucide-react";

const defaultSteps = ["Sélection", "Documents", "Rendez-vous", "Confirmation"];

export const ProcessProgress = ({ steps = defaultSteps, activeStep = 1 }) => {
  return (
    <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const active = stepNumber === activeStep;
          const completed = stepNumber < activeStep;

          return (
            <div key={step} className="flex min-w-fit items-center gap-2">
              <div
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                  completed
                    ? "bg-secondary text-white"
                    : active
                      ? "bg-primary text-white"
                      : "bg-slate-100 text-slate-400"
                }`}>
                {completed ? <Check size={14} strokeWidth={3} /> : stepNumber}
              </div>

              <span
                className={`min-w-[92px] truncate text-[10px] font-black uppercase tracking-[0.12em] ${
                  active
                    ? "text-primary"
                    : completed
                      ? "text-secondary"
                      : "text-slate-400"
                }`}>
                {step}
              </span>

              {index < steps.length - 1 && (
                <div
                  className={`hidden h-px w-10 sm:block ${
                    completed ? "bg-secondary/60" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
