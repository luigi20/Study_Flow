import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { StudyGoal } from '../types/studyGoal';

interface ConfirmDeleteModalProps {
  goal: StudyGoal | null;
  onCancel: () => void;
  onConfirm: (goalId: string) => void;
}

export function ConfirmDeleteModal({
  goal,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  const cancelButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!goal) {
      return;
    }

    cancelButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCancel();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goal, onCancel]);

  if (!goal) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              id="delete-modal-title"
              className="text-base font-semibold text-slate-900"
            >
              Excluir objetivo de estudo?
            </h2>
            <p
              id="delete-modal-description"
              className="mt-1.5 text-sm text-slate-600 leading-relaxed break-words"
            >
              Você está prestes a excluir o objetivo{' '}
              <span className="font-semibold text-slate-900">
                “{goal.title}”
              </span>
              . Essa ação não pode ser desfeita.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => onConfirm(goal.id)}
            className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
          >
            Confirmar exclusão
          </button>
        </div>
      </div>
    </div>
  );
}
