import { HiExclamationCircle } from 'react-icons/hi';

export function FormField({ label, error, required, children, hint }) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="form-label">
          {label}
          {required && (
            <span className="text-red-500 ms-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {hint && !error && <p className="text-xs text-gray-500 mt-1">{hint}</p>}
      {error && (
        <p className="error-msg" role="alert" aria-live="polite">
          <HiExclamationCircle className="w-3.5 h-3.5" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
