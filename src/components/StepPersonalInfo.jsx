import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTranslation } from 'react-i18next';
import { useFormContext } from '../context/FormContext';
import { HiChevronRight } from 'react-icons/hi';
import { FormField } from './common/FormField';

function buildSchema(t) {
  return yup.object({
    name: yup
      .string()
      .required(t('validation.required'))
      .min(3, t('validation.minLength', { min: 3 })),
    nationalId: yup
      .string()
      .required(t('validation.required'))
      .matches(/^[a-zA-Z0-9]{6,20}$/, t('validation.nationalIdFormat')),
    dob: yup.string().required(t('validation.required')),
    gender: yup.string().required(t('validation.required')),
    address: yup
      .string()
      .required(t('validation.required'))
      .min(5, t('validation.minLength', { min: 5 })),
    city: yup.string().required(t('validation.required')),
    state: yup.string().required(t('validation.required')),
    country: yup.string().required(t('validation.required')),
    phone: yup
      .string()
      .required(t('validation.required'))
      .matches(/^[+]?[\d\s\-().]{7,20}$/, t('validation.phoneInvalid')),
    email: yup.string().required(t('validation.required')).email(t('validation.emailInvalid')),
  });
}

export function StepPersonalInfo({ onNext }) {
  const { t } = useTranslation();
  const { formData, updateStepData } = useFormContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(buildSchema(t)),
    defaultValues: formData.personal,
    mode: 'onChange',
  });

  function onSubmit(data) {
    updateStepData('personal', data);
    onNext();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label={t('personal.title')}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <FormField label={t('personal.name')} error={errors.name?.message} required>
          <input
            {...register('name')}
            type="text"
            className="form-input"
            placeholder={t('personal.namePlaceholder')}
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
          />
        </FormField>

        {/* National ID */}
        <FormField label={t('personal.nationalId')} error={errors.nationalId?.message} required>
          <input
            {...register('nationalId')}
            type="text"
            className="form-input"
            placeholder={t('personal.nationalIdPlaceholder')}
            aria-required="true"
            aria-invalid={!!errors.nationalId}
          />
        </FormField>

        {/* Date of Birth */}
        <FormField label={t('personal.dob')} error={errors.dob?.message} required>
          <input
            {...register('dob')}
            type="date"
            className="form-input"
            max={new Date().toISOString().split('T')[0]}
            aria-required="true"
            aria-invalid={!!errors.dob}
          />
        </FormField>

        {/* Gender */}
        <FormField label={t('personal.gender')} error={errors.gender?.message} required>
          <select
            {...register('gender')}
            className="form-input"
            aria-required="true"
            aria-invalid={!!errors.gender}
          >
            <option value="">{t('personal.genderPlaceholder')}</option>
            <option value="male">{t('personal.genderMale')}</option>
            <option value="female">{t('personal.genderFemale')}</option>
            <option value="other">{t('personal.genderOther')}</option>
          </select>
        </FormField>

        {/* Address */}
        <FormField
          label={t('personal.address')}
          error={errors.address?.message}
          required
          className="sm:col-span-2"
        >
          <input
            {...register('address')}
            type="text"
            className="form-input"
            placeholder={t('personal.addressPlaceholder')}
            autoComplete="street-address"
            aria-required="true"
            aria-invalid={!!errors.address}
          />
        </FormField>

        {/* City */}
        <FormField label={t('personal.city')} error={errors.city?.message} required>
          <input
            {...register('city')}
            type="text"
            className="form-input"
            placeholder={t('personal.cityPlaceholder')}
            autoComplete="address-level2"
            aria-required="true"
            aria-invalid={!!errors.city}
          />
        </FormField>

        {/* State */}
        <FormField label={t('personal.state')} error={errors.state?.message} required>
          <input
            {...register('state')}
            type="text"
            className="form-input"
            placeholder={t('personal.statePlaceholder')}
            autoComplete="address-level1"
            aria-required="true"
            aria-invalid={!!errors.state}
          />
        </FormField>

        {/* Country */}
        <FormField label={t('personal.country')} error={errors.country?.message} required>
          <input
            {...register('country')}
            type="text"
            className="form-input"
            placeholder={t('personal.countryPlaceholder')}
            autoComplete="country-name"
            aria-required="true"
            aria-invalid={!!errors.country}
          />
        </FormField>

        {/* Phone */}
        <FormField label={t('personal.phone')} error={errors.phone?.message} required>
          <input
            {...register('phone')}
            type="tel"
            className="form-input"
            placeholder={t('personal.phonePlaceholder')}
            autoComplete="tel"
            aria-required="true"
            aria-invalid={!!errors.phone}
          />
        </FormField>

        {/* Email */}
        <FormField
          label={t('personal.email')}
          error={errors.email?.message}
          required
          className="sm:col-span-2"
        >
          <input
            {...register('email')}
            type="email"
            className="form-input"
            placeholder={t('personal.emailPlaceholder')}
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
          />
        </FormField>
      </div>

      <div className="mt-8 flex justify-end">
        <button type="submit" className="btn-primary">
          {t('buttons.next')}
          <HiChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
