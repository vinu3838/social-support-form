import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HiXCircle } from 'react-icons/hi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { useFormContext } from '../context/FormContext';
import { ProgressBar } from '../components/ProgressBar';
import { StepPersonalInfo } from '../components/StepPersonalInfo';
import { StepFamilyFinancial } from '../components/StepFamilyFinancial';
import { StepSituation } from '../components/StepSituation';
import { SuccessPage } from './SuccessPage';
import { submitApplication } from '../utils/api';

const TOTAL_STEPS = 3;

export function FormPage() {
  const { t } = useTranslation();
  const { currentStep, goToStep, isSaving } = useFormContext();
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [submitError, setSubmitError] = useState('');

  const stepTitles = [t('steps.personal'), t('steps.family'), t('steps.situation')];

  async function handleSubmit(data) {
    setSubmitError('');
    try {
      const result = await submitApplication(data);
      setReferenceNumber(result.referenceNumber);
      setSubmitted(true);
    } catch {
      setSubmitError(t('errors.submitFailed'));
    }
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <SuccessPage referenceNumber={referenceNumber} />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 pt-6 pb-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">{stepTitles[currentStep - 1]}</h2>
          {isSaving && (
            <span className="text-xs text-gray-400 flex items-center gap-1.5">
              <AiOutlineLoading3Quarters className="w-3 h-3 animate-spin" aria-hidden="true" />
              {t('progress.saving')}
            </span>
          )}
        </div>
        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />
      </div>

      {/* Card body */}
      <div className="p-6">
        {submitError && (
          <div
            className="mb-5 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700 flex gap-2"
            role="alert"
          >
            <HiXCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            {submitError}
          </div>
        )}

        {currentStep === 1 && <StepPersonalInfo onNext={() => goToStep(2)} />}
        {currentStep === 2 && (
          <StepFamilyFinancial onNext={() => goToStep(3)} onBack={() => goToStep(1)} />
        )}
        {currentStep === 3 && <StepSituation onBack={() => goToStep(2)} onSubmit={handleSubmit} />}
      </div>
    </div>
  );
}
