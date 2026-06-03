import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import { useFormContext } from '../context/FormContext';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { FormField } from './common/FormField';

function buildSchema(t) {
  return yup.object({
    maritalStatus: yup.string().required(t('validation.required')),
    dependents: yup
      .number()
      .typeError(t('validation.required'))
      .min(0, t('validation.minValue', { min: 0 }))
      .required(t('validation.required')),
    employmentStatus: yup.string().required(t('validation.required')),
    monthlyIncome: yup
      .number()
      .typeError(t('validation.required'))
      .min(0, t('validation.minValue', { min: 0 }))
      .required(t('validation.required')),
    housingStatus: yup.string().required(t('validation.required')),
  });
}

export function StepFamilyFinancial({ onNext, onBack }) {
  const { t } = useTranslation();
  const { formData, updateStepData } = useFormContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(buildSchema(t)),
    defaultValues: formData.family,
    mode: 'onChange',
  });

  function onSubmit(data) {
    updateStepData('family', data);
    onNext();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label={t('family.title')}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Marital Status */}
        <FormField label={t('family.maritalStatus')} error={errors.maritalStatus?.message} required>
          <select
            {...register('maritalStatus')}
            className="form-input"
            aria-required="true"
            aria-invalid={!!errors.maritalStatus}
          >
            <option value="">{t('family.maritalPlaceholder')}</option>
            <option value="single">{t('family.single')}</option>
            <option value="married">{t('family.married')}</option>
            <option value="divorced">{t('family.divorced')}</option>
            <option value="widowed">{t('family.widowed')}</option>
          </select>
        </FormField>

        {/* Dependents */}
        <FormField label={t('family.dependents')} error={errors.dependents?.message} required>
          <input
            {...register('dependents')}
            type="number"
            min="0"
            className="form-input"
            placeholder={t('family.dependentsPlaceholder')}
            aria-required="true"
            aria-invalid={!!errors.dependents}
          />
        </FormField>

        {/* Employment Status */}
        <FormField
          label={t('family.employmentStatus')}
          error={errors.employmentStatus?.message}
          required
        >
          <select
            {...register('employmentStatus')}
            className="form-input"
            aria-required="true"
            aria-invalid={!!errors.employmentStatus}
          >
            <option value="">{t('family.employmentPlaceholder')}</option>
            <option value="employed">{t('family.employed')}</option>
            <option value="partTime">{t('family.partTime')}</option>
            <option value="selfEmployed">{t('family.selfEmployed')}</option>
            <option value="unemployed">{t('family.unemployed')}</option>
            <option value="retired">{t('family.retired')}</option>
            <option value="student">{t('family.student')}</option>
          </select>
        </FormField>

        {/* Monthly Income */}
        <FormField
          label={t('family.monthlyIncome')}
          error={errors.monthlyIncome?.message}
          required
          hint="Enter 0 if you have no income"
        >
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3 text-gray-400 text-sm">
              $
            </span>
            <input
              {...register('monthlyIncome')}
              type="number"
              min="0"
              className="form-input ps-7"
              placeholder={t('family.monthlyIncomePlaceholder')}
              aria-required="true"
              aria-invalid={!!errors.monthlyIncome}
            />
          </div>
        </FormField>

        {/* Housing Status */}
        <FormField
          label={t('family.housingStatus')}
          error={errors.housingStatus?.message}
          required
          className="sm:col-span-2"
        >
          <select
            {...register('housingStatus')}
            className="form-input"
            aria-required="true"
            aria-invalid={!!errors.housingStatus}
          >
            <option value="">{t('family.housingPlaceholder')}</option>
            <option value="owned">{t('family.owned')}</option>
            <option value="rented">{t('family.rented')}</option>
            <option value="livingWithFamily">{t('family.livingWithFamily')}</option>
            <option value="homeless">{t('family.homeless')}</option>
          </select>
        </FormField>
      </div>

      <div className="mt-8 flex justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-secondary">
          <HiChevronLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          {t('buttons.back')}
        </button>
        <button type="submit" className="btn-primary">
          {t('buttons.next')}
          <HiChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
