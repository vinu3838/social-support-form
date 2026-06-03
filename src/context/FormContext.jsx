import { createContext, useContext, useState, useCallback } from 'react';

const STORAGE_KEY = 'social_support_form_data';
const STEP_KEY = 'social_support_form_step';

const FormContext = createContext(null);

const defaultData = {
  personal: {},
  family: {},
  situation: {},
};

export function FormProvider({ children }) {
  const [currentStep, setCurrentStep] = useState(() => {
    const saved = localStorage.getItem(STEP_KEY);
    return saved ? parseInt(saved, 10) : 1;
  });

  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultData;
    } catch {
      return defaultData;
    }
  });

  const [isSaving, setIsSaving] = useState(false);

  const saveToStorage = useCallback((data, step) => {
    setIsSaving(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      localStorage.setItem(STEP_KEY, String(step));
    } finally {
      setTimeout(() => setIsSaving(false), 300);
    }
  }, []);

  const updateStepData = useCallback(
    (step, data) => {
      setFormData((prev) => {
        const updated = { ...prev, [step]: { ...prev[step], ...data } };
        saveToStorage(updated, currentStep);
        return updated;
      });
    },
    [currentStep, saveToStorage]
  );

  const goToStep = useCallback((step) => {
    setCurrentStep(step);
    localStorage.setItem(STEP_KEY, String(step));
  }, []);

  const resetForm = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STEP_KEY);
    setFormData(defaultData);
    setCurrentStep(1);
  }, []);

  return (
    <FormContext.Provider
      value={{ currentStep, goToStep, formData, updateStepData, resetForm, isSaving }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormContext must be used within FormProvider');
  return ctx;
}
