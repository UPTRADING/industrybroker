import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileUp, Sparkles } from "lucide-react";
import { ProgressSteps } from "./ProgressSteps";

const steps = ["Basics", "Details", "Outcome", "Upload"];

const inputStyles =
  "mt-2 w-full rounded-2xl border border-haze-200 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm focus:border-ink-900 focus:outline-none";

export type IntakeFormState = {
  assetType: string;
  category: string;
  manufacturer: string;
  model: string;
  condition: string;
  location: string;
  urgency: string;
  desiredOutcome: string;
};

export const AssetIntakeForm = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<IntakeFormState>({
    assetType: "",
    category: "",
    manufacturer: "",
    model: "",
    condition: "",
    location: "",
    urgency: "",
    desiredOutcome: ""
  });

  const completion = useMemo(() => {
    const required = Object.values(form).filter(Boolean).length;
    return Math.min(Math.round((required / 8) * 100), 100);
  }, [form]);

  const currentStep = useMemo(() => {
    if (completion < 35) return 0;
    if (completion < 65) return 1;
    if (completion < 90) return 2;
    return 3;
  }, [completion]);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        navigate("/results", { state: form });
      }}
      className="space-y-10"
    >
      <div className="surface-panel p-6">
        <ProgressSteps steps={steps} currentIndex={currentStep} />
        <div className="mt-6 flex items-center justify-between text-xs text-steel-500">
          <span>Completion</span>
          <span>{completion}%</span>
        </div>
        <div className="mt-2 h-2 w-full rounded-full bg-haze-100">
          <div
            className="h-2 rounded-full bg-ink-900 transition-all"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface-panel p-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-accent-500" />
            <p className="text-sm font-semibold">Asset basics</p>
          </div>
          <label className="block mt-5 text-xs font-semibold text-steel-600">
            Asset type
            <input
              className={inputStyles}
              placeholder="Used CNC machine"
              value={form.assetType}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, assetType: event.target.value }))
              }
            />
          </label>
          <label className="block mt-4 text-xs font-semibold text-steel-600">
            Category
            <input
              className={inputStyles}
              placeholder="Metalworking"
              value={form.category}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, category: event.target.value }))
              }
            />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block mt-4 text-xs font-semibold text-steel-600">
              Manufacturer
              <input
                className={inputStyles}
                placeholder="Mazak"
                value={form.manufacturer}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    manufacturer: event.target.value
                  }))
                }
              />
            </label>
            <label className="block mt-4 text-xs font-semibold text-steel-600">
              Model / part number
              <input
                className={inputStyles}
                placeholder="QT-200MY"
                value={form.model}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, model: event.target.value }))
                }
              />
            </label>
          </div>
        </div>

        <div className="surface-panel p-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-accent-500" />
            <p className="text-sm font-semibold">Condition and timing</p>
          </div>
          <label className="block mt-5 text-xs font-semibold text-steel-600">
            Condition
            <input
              className={inputStyles}
              placeholder="Operational, lightly used"
              value={form.condition}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, condition: event.target.value }))
              }
            />
          </label>
          <label className="block mt-4 text-xs font-semibold text-steel-600">
            Location
            <input
              className={inputStyles}
              placeholder="Cleveland, OH"
              value={form.location}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, location: event.target.value }))
              }
            />
          </label>
          <label className="block mt-4 text-xs font-semibold text-steel-600">
            Urgency
            <input
              className={inputStyles}
              placeholder="Sell within 60 days"
              value={form.urgency}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, urgency: event.target.value }))
              }
            />
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="surface-panel p-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-accent-500" />
            <p className="text-sm font-semibold">Desired outcome</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {[
              "Fastest sale",
              "Highest price",
              "Easiest process",
              "Best visibility"
            ].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, desiredOutcome: option }))
                }
                className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  form.desiredOutcome === option
                    ? "border-ink-900 bg-ink-900 text-white"
                    : "border-haze-200 bg-white text-ink-900 hover:border-ink-900"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="surface-panel p-6">
          <div className="flex items-center gap-3">
            <FileUp className="h-5 w-5 text-accent-500" />
            <p className="text-sm font-semibold">Optional uploads</p>
          </div>
          <div className="mt-4 rounded-2xl border-2 border-dashed border-haze-200 bg-haze-50 px-4 py-6 text-sm text-steel-600">
            Drop spreadsheets, PDFs, or images. We parse the inventory list and
            enrich your routing logic.
          </div>
          <div className="mt-4 text-xs text-steel-500">
            Supported: CSV, XLSX, PDF, JPG
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-steel-500">
          IndustryBroker only routes your asset. No inventory is listed without
          your approval.
        </p>
        <button type="submit" className="btn-primary">
          Generate recommendations
        </button>
      </div>
    </form>
  );
};
