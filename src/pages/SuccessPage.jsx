import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { HiCheckCircle } from 'react-icons/hi';
import { useFormContext } from '../context/FormContext';

export function SuccessPage({ referenceNumber }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { resetForm } = useFormContext();

  function handleStartNew() {
    resetForm();
    navigate('/');
    window.location.reload();
  }

  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4">
      <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mb-6 ring-8 ring-primary-50">
        <HiCheckCircle className="w-10 h-10 text-primary-600" aria-hidden="true" />
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('success.title')}</h1>
      <p className="text-gray-600 mb-6 max-w-md">{t('success.message')}</p>

      {referenceNumber && (
        <div className="mb-8 rounded-xl bg-primary-50 border border-primary-100 px-6 py-4">
          <p className="text-xs uppercase font-semibold tracking-wide text-primary-500 mb-1">
            {t('success.refNumber')}
          </p>
          <p className="text-xl font-bold font-mono text-primary-700 tracking-wider">
            {referenceNumber}
          </p>
        </div>
      )}

      <button onClick={handleStartNew} className="btn-primary">
        {t('success.startNew')}
      </button>
    </div>
  );
}
