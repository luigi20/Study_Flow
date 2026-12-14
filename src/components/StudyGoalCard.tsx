import {
  Calendar,
  CheckCircle2,
  CircleDashed,
  Clock,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  STUDY_GOAL_STATUS_LABELS,
  StudyGoal,
  StudyGoalStatus,
} from '../types/studyGoal';

interface StudyGoalCardProps {
  goal: StudyGoal;
  isEditing: boolean;
  onEdit: (goal: StudyGoal) => void;
  onRequestDelete: (goal: StudyGoal) => void;
}

function formatDeadline(dateString: string): string {
  if (!dateString) {
    return 'Sem prazo';
  }
  const parts = dateString.split('-');
  if (parts.length !== 3) {
    return dateString;
  }
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function isDeadlineOverdue(dateString: string, status: StudyGoalStatus): boolean {
  if (!dateString || status === StudyGoalStatus.COMPLETED) {
    return false;
  }
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(now.getDate()).padStart(2, '0')}`;
  return dateString < todayIso;
}

function StatusDisplay({ status }: { status: StudyGoalStatus }) {
  if (status === StudyGoalStatus.COMPLETED) {
    return (
      <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{STUDY_GOAL_STATUS_LABELS[status]}</span>
      </span>
    );
  }

  if (status === StudyGoalStatus.IN_PROGRESS) {
    return (
      <span className="inline-flex items-center gap-1.5 text-amber-700 font-medium">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{STUDY_GOAL_STATUS_LABELS[status]}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
      <CircleDashed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{STUDY_GOAL_STATUS_LABELS[status]}</span>
    </span>
  );
}

export function StudyGoalCard({
  goal,
  isEditing,
  onEdit,
  onRequestDelete,
}: StudyGoalCardProps) {
  const overdue = isDeadlineOverdue(goal.deadline, goal.status);

  return (
    <article
      className={`bg-white rounded-xl p-5 flex flex-col justify-between gap-4 border transition-colors duration-150 ${
        isEditing
          ? 'border-blue-600 ring-2 ring-blue-600/15'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div className="space-y-2.5">
        <h3 className="text-base font-semibold text-slate-900 leading-snug break-words">
          {goal.title}
        </h3>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
          <StatusDisplay status={goal.status} />
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span
            className={`inline-flex items-center gap-1.5 tabular-nums ${
              overdue ? 'text-rose-700 font-medium' : 'text-slate-600'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Prazo: {formatDeadline(goal.deadline)}
              {overdue ? ' (atrasado)' : ''}
            </span>
          </span>
        </div>

        <p
          className={`text-sm leading-relaxed break-words whitespace-pre-line pt-1 ${
            goal.description ? 'text-slate-600' : 'text-slate-400 italic'
          }`}
        >
          {goal.description || 'Sem descrição adicionada.'}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500">
          {isEditing ? 'Em edição no formulário' : ''}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(goal)}
            aria-label={`Editar objetivo ${goal.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Editar</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestDelete(goal)}
            aria-label={`Excluir objetivo ${goal.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-rose-700 bg-white border border-slate-200 rounded-lg hover:bg-rose-50 hover:border-rose-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Excluir</span>
          </button>
        </div>
      </div>
    </article>
  );
}
