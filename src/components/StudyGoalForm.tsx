import { FormEvent, RefObject, useEffect, useState } from 'react';
import { Check, Save, X } from 'lucide-react';
import {
  STUDY_GOAL_STATUS_LABELS,
  StudyGoal,
  StudyGoalInput,
  StudyGoalStatus,
} from '../types/studyGoal';

interface StudyGoalFormProps {
  editingGoal: StudyGoal | null;
  titleInputRef: RefObject<HTMLInputElement | null>;
  onSubmit: (input: StudyGoalInput) => void;
  onCancelEdit: () => void;
}

interface FormErrors {
  title?: string;
  deadline?: string;
}

const INITIAL_FORM_STATE: StudyGoalInput = {
  title: '',
  description: '',
  deadline: '',
  status: StudyGoalStatus.PENDING,
};

export function StudyGoalForm({
  editingGoal,
  titleInputRef,
  onSubmit,
  onCancelEdit,
}: StudyGoalFormProps) {
  const [formData, setFormData] = useState<StudyGoalInput>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    if (editingGoal) {
      setFormData({
        title: editingGoal.title,
        description: editingGoal.description,
        deadline: editingGoal.deadline,
        status: editingGoal.status,
      });
      setErrors({});
      setFeedbackMessage(null);
    } else {
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
    }
  }, [editingGoal]);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (!formData.title.trim()) {
      nextErrors.title = 'Informe um título para o objetivo.';
    }

    if (!formData.deadline) {
      nextErrors.deadline = 'Escolha uma data de prazo.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedbackMessage(null);
      return;
    }

    const isEditing = Boolean(editingGoal);
    onSubmit(formData);

    if (!isEditing) {
      setFormData(INITIAL_FORM_STATE);
      setFeedbackMessage('Objetivo cadastrado com sucesso.');
    } else {
      setFeedbackMessage('Alterações salvas com sucesso.');
    }

    setErrors({});
  }

  function handleFieldChange<K extends keyof StudyGoalInput>(
    field: K,
    value: StudyGoalInput[K]
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (feedbackMessage) {
      setFeedbackMessage(null);
    }
  }

  const isEditing = Boolean(editingGoal);

  return (
    <section
      aria-labelledby="form-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="mb-5">
        <h2
          id="form-heading"
          className="text-lg font-semibold text-slate-900 leading-snug"
        >
          {isEditing ? 'Editar objetivo de estudo' : 'Cadastrar objetivo de estudo'}
        </h2>
        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
          {isEditing
            ? 'Atualize as informações abaixo e salve para manter seu plano em dia.'
            : 'Anote o que você deseja aprender, defina um prazo e acompanhe seu avanço.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="goal-title"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Título <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            ref={titleInputRef}
            id="goal-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            placeholder="Ex.: Aprender lógica de programação"
            aria-required="true"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'goal-title-error' : undefined}
            className={`w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border rounded-lg placeholder:text-slate-400 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              errors.title
                ? 'border-rose-500 focus-visible:border-rose-500'
                : 'border-slate-300 hover:border-slate-400 focus-visible:border-blue-600'
            }`}
          />
          {errors.title && (
            <p id="goal-title-error" className="mt-1.5 text-xs text-rose-600">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="goal-description"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Descrição <span className="text-slate-400 font-normal">(opcional)</span>
          </label>
          <textarea
            id="goal-description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={(e) => handleFieldChange('description', e.target.value)}
            placeholder="Ex.: Assistir às 3 primeiras aulas e fazer os exercícios básicos."
            className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 resize-y transition-colors duration-150 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-blue-600"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="goal-deadline"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Prazo <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
            <input
              id="goal-deadline"
              name="deadline"
              type="date"
              value={formData.deadline}
              onChange={(e) => handleFieldChange('deadline', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.deadline)}
              aria-describedby={errors.deadline ? 'goal-deadline-error' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border rounded-lg tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                errors.deadline
                  ? 'border-rose-500 focus-visible:border-rose-500'
                  : 'border-slate-300 hover:border-slate-400 focus-visible:border-blue-600'
              }`}
            />
            {errors.deadline && (
              <p id="goal-deadline-error" className="mt-1.5 text-xs text-rose-600">
                {errors.deadline}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="goal-status"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Status
            </label>
            <select
              id="goal-status"
              name="status"
              value={formData.status}
              onChange={(e) =>
                handleFieldChange('status', e.target.value as StudyGoalStatus)
              }
              className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg transition-colors duration-150 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-blue-600"
            >
              {Object.values(StudyGoalStatus).map((statusValue) => (
                <option key={statusValue} value={statusValue}>
                  {STUDY_GOAL_STATUS_LABELS[statusValue]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {feedbackMessage && (
          <p
            role="status"
            className="flex items-center gap-2 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5"
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{feedbackMessage}</span>
          </p>
        )}

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 flex-1 sm:flex-initial"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>{isEditing ? 'Salvar alterações' : 'Cadastrar objetivo'}</span>
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Cancelar</span>
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
