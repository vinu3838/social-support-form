import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { HiLightBulb, HiX, HiXCircle, HiCheck } from 'react-icons/hi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { generateAISuggestion } from '../../utils/api';
import { useFormContext } from '../../context/FormContext';

export function AIAssistantModal({ fieldKey, onAccept, onClose }) {
  const { t } = useTranslation();
  const { formData } = useFormContext();
  const [editedText, setEditedText] = useState('');
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const abortRef = useRef(null);
  const textareaRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    modalRef.current?.focus();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    async function fetchSuggestion() {
      try {
        const text = await generateAISuggestion(fieldKey, formData, ctrl.signal);
        setEditedText(text);
        setStatus('success');
        setTimeout(() => textareaRef.current?.focus(), 50);
      } catch (err) {
        if (err.name === 'AbortError' || err.name === 'CanceledError') return;
        const isTimeout = err.code === 'ECONNABORTED' || err.message?.includes('timeout');
        setErrorMsg(
          isTimeout ? t('situation.aiErrorTimeout') : err.message || t('situation.aiError')
        );
        setStatus('error');
      }
    }

    fetchSuggestion();
    return () => ctrl.abort();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function handleAccept() {
    onAccept(editedText);
    onClose();
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-modal-title"
      onKeyDown={handleKeyDown}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-xl flex flex-col outline-none"
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center">
              <HiLightBulb className="w-5 h-5 text-primary-600" aria-hidden="true" />
            </div>
            <div>
              <h2 id="ai-modal-title" className="text-base font-semibold text-gray-900">
                {t('situation.aiAssistTitle')}
              </h2>
              <p className="text-xs text-gray-500">{t('situation.aiAssistSubtitle')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 focus:outline-none transition-colors"
            aria-label="Close"
          >
            <HiX className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 flex-1">
          {status === 'loading' && (
            <div className="flex flex-col items-center justify-center py-10 gap-3">
              <AiOutlineLoading3Quarters
                className="w-8 h-8 text-primary-600 animate-spin"
                aria-hidden="true"
              />
              <p className="text-sm text-gray-500">{t('situation.aiLoading')}</p>
            </div>
          )}

          {status === 'error' && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700 flex gap-2">
              <HiXCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              {errorMsg}
            </div>
          )}

          {status === 'success' && (
            <textarea
              ref={textareaRef}
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              rows={7}
              className="form-input resize-none text-sm leading-relaxed"
              aria-label="AI suggested text — edit as needed"
            />
          )}
        </div>

        <div className="flex justify-end gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="btn-secondary text-sm">
            {t('situation.discard')}
          </button>
          {status === 'success' && (
            <button onClick={handleAccept} className="btn-primary text-sm">
              <HiCheck className="w-4 h-4" aria-hidden="true" />
              {t('situation.accept')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
