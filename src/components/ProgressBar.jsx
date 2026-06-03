import { useTranslation } from 'react-i18next';
import { HiCheck } from 'react-icons/hi';

const STEPS = ['steps.personal', 'steps.family', 'steps.situation'];

export function ProgressBar({ currentStep, totalSteps }) {
  const { t } = useTranslation();
  const pct = Math.round(((currentStep - 1) / (totalSteps - 1)) * 100);

  return (
    <div className="w-full" role="navigation" aria-label="Form progress">
      {/* Step labels */}
      <div className="flex justify-between mb-2">
        {STEPS.map((key, i) => {
          const step = i + 1;
          const isComplete = step < currentStep;
          const isActive = step === currentStep;
          return (
            <div key={key} className="flex flex-col items-center gap-1 flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300
                  ${isComplete ? 'bg-primary-600 text-white' : isActive ? 'bg-primary-600 text-white ring-4 ring-primary-100' : 'bg-gray-200 text-gray-500'}`}
                aria-current={isActive ? 'step' : undefined}
              >
                {isComplete ? (
                  <HiCheck className="w-4 h-4" strokeWidth={3} aria-hidden="true" />
                ) : (
                  step
                )}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block text-center leading-tight max-w-[80px]
                ${isActive ? 'text-primary-700' : isComplete ? 'text-primary-500' : 'text-gray-400'}`}
              >
                {t(key)}
              </span>
            </div>
          );
        })}
      </div>
      <div
        className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-[100%] bg-primary-600 rounded-full transition-all duration-500 ease-in-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="text-xs text-gray-500 mt-2 text-end">
        {t('app.step')} {currentStep} {t('app.of')} {totalSteps}
      </p>
    </div>
  );
}
