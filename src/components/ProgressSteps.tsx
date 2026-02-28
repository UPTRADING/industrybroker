import { cx } from "../utils/cx";

export const ProgressSteps = ({
  steps,
  currentIndex
}: {
  steps: string[];
  currentIndex: number;
}) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between text-xs text-steel-500">
      <span>Assessment flow</span>
      <span>
        Step {currentIndex + 1} of {steps.length}
      </span>
    </div>
    <div className="flex gap-2">
      {steps.map((step, index) => (
        <div
          key={step}
          className={cx(
            "h-2 flex-1 rounded-full",
            index <= currentIndex ? "bg-ink-900" : "bg-haze-200"
          )}
        />
      ))}
    </div>
    <div className="flex flex-wrap gap-3 text-xs text-steel-500">
      {steps.map((step, index) => (
        <span
          key={step}
          className={cx(
            "rounded-full px-3 py-1",
            index === currentIndex
              ? "bg-ink-900 text-white"
              : "bg-haze-100"
          )}
        >
          {step}
        </span>
      ))}
    </div>
  </div>
);
