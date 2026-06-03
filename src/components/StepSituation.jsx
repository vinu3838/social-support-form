import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import { HiLightBulb, HiCheck, HiChevronLeft } from 'react-icons/hi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { useFormContext } from '../context/FormContext';
import { FormField } from './common/FormField';
import { AIAssistantModal } from './common/AIAssistantModal';

function buildSchema(t) {
  return yup.object({
    financialSituation: yup
      .string()
      .required(t('validation.required'))
      .min(30, t('validation.minLength', { min: 30 })),
    employmentCircumstances: yup
      .string()
      .required(t('validation.required'))
      .min(30, t('validation.minLength', { min: 30 })),
    reasonForApplying: yup
      .string()
      .required(t('validation.required'))
      .min(30, t('validation.minLength', { min: 30 })),
  });
}

function AITextarea({ fieldKey, label, placeholder, register, setValue, error }) {
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState(false);
  const [value, setValueState] = useState('');

  return (
    <FormField label={label} error={error} required>
      <div className="space-y-2">
        <textarea
          {...register(fieldKey, {
            onChange: (e) => setValueState(e.target.value),
          })}
          rows={5}
          className="form-input resize-y"
          placeholder={placeholder}
          aria-required="true"
          aria-invalid={!!error}
        />
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="btn-ai"
            aria-label={`${t('situation.helpMeWrite')} - ${label}`}
          >
            <HiLightBulb className="w-4 h-4" aria-hidden="true" />
            {t('situation.helpMeWrite')}
          </button>
          <span className="text-xs text-gray-400">
            {value.length} {t('situation.chars')}
          </span>
        </div>
      </div>

      {showModal && (
        <AIAssistantModal
          fieldKey={fieldKey}
          onAccept={(text) => {
            setValue(fieldKey, text, { shouldValidate: true });
            setValueState(text);
          }}
          onClose={() => setShowModal(false)}
        />
      )}
    </FormField>
  );
}

export function StepSituation({ onBack, onSubmit: onFormSubmit }) {
  const { t } = useTranslation();
  const { formData, updateStepData } = useFormContext();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(buildSchema(t)),
    defaultValues: formData.situation,
    mode: 'onChange',
  });

  async function onSubmit(data) {
    updateStepData('situation', data);
    await onFormSubmit({ ...formData, situation: data });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label={t('situation.title')}>
      <div className="space-y-6">
        <AITextarea
          fieldKey="financialSituation"
          label={t('situation.financialSituation')}
          placeholder={t('situation.financialPlaceholder')}
          register={register}
          setValue={setValue}
          error={errors.financialSituation?.message}
        />
        <AITextarea
          fieldKey="employmentCircumstances"
          label={t('situation.employmentCircumstances')}
          placeholder={t('situation.employmentPlaceholder')}
          register={register}
          setValue={setValue}
          error={errors.employmentCircumstances?.message}
        />
        <AITextarea
          fieldKey="reasonForApplying"
          label={t('situation.reasonForApplying')}
          placeholder={t('situation.reasonPlaceholder')}
          register={register}
          setValue={setValue}
          error={errors.reasonForApplying?.message}
        />
      </div>

      <div className="mt-8 flex justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-secondary" disabled={isSubmitting}>
          <HiChevronLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          {t('buttons.back')}
        </button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <AiOutlineLoading3Quarters className="w-4 h-4 animate-spin" aria-hidden="true" />
              {t('buttons.submitting')}
            </>
          ) : (
            <>
              {t('buttons.submit')}
              <HiCheck className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
