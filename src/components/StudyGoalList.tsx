import { BookOpen, Plus } from 'lucide-react';
import {
  STUDY_GOAL_STATUS_LABELS,
  StudyGoal,
  StudyGoalFilter,
  StudyGoalStatus,
} from '../types/studyGoal';
import { StudyGoalCard } from './StudyGoalCard';

interface StudyGoalListProps {
  goals: StudyGoal[];
  filteredGoals: StudyGoal[];
  activeFilter: StudyGoalFilter;
  editingGoalId: string | null;
  onFilterChange: (filter: StudyGoalFilter) => void;
  onEdit: (goal: StudyGoal) => void;
  onRequestDelete: (goal: StudyGoal) => void;
  onCreateFirstClick: () => void;
}

const FILTER_OPTIONS: { value: StudyGoalFilter; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  {
    value: StudyGoalStatus.PENDING,
    label: STUDY_GOAL_STATUS_LABELS[StudyGoalStatus.PENDING],
  },
  {
    value: StudyGoalStatus.IN_PROGRESS,
    label: STUDY_GOAL_STATUS_LABELS[StudyGoalStatus.IN_PROGRESS],
  },
  {
    value: StudyGoalStatus.COMPLETED,
    label: STUDY_GOAL_STATUS_LABELS[StudyGoalStatus.COMPLETED],
  },
];

function formatTotalLabel(count: number): string {
  if (count === 0) {
    return '0 objetivos cadastrados';
  }
  if (count === 1) {
    return '1 objetivo cadastrado';
  }
  return `${count} objetivos cadastrados`;
}

export function StudyGoalList({
  goals,
  filteredGoals,
  activeFilter,
  editingGoalId,
  onFilterChange,
  onEdit,
  onRequestDelete,
  onCreateFirstClick,
}: StudyGoalListProps) {
  const pendingCount = goals.filter(
    (g) => g.status === StudyGoalStatus.PENDING
  ).length;
  const inProgressCount = goals.filter(
    (g) => g.status === StudyGoalStatus.IN_PROGRESS
  ).length;
  const completedCount = goals.filter(
    (g) => g.status === StudyGoalStatus.COMPLETED
  ).length;

  return (
    <section aria-labelledby="goals-list-heading" className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2
            id="goals-list-heading"
            className="text-lg font-semibold text-slate-900"
          >
            Seus objetivos de estudo
          </h2>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            <span className="font-semibold text-slate-900">
              {formatTotalLabel(goals.length)}
            </span>
            {goals.length > 0 && (
              <>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>{pendingCount} pendentes</span>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>{inProgressCount} em andamento</span>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>{completedCount} concluídos</span>
              </>
            )}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrar objetivos por status"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onFilterChange(option.value)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {goals.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl px-6 py-12 text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Nenhum objetivo cadastrado ainda
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Que tal começar pelo seu próximo passo nos estudos? Preencha o
            formulário ao lado para registrar o que você quer aprender.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={onCreateFirstClick}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Criar meu primeiro objetivo</span>
            </button>
          </div>
        </div>
      ) : filteredGoals.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl px-6 py-10 text-center">
          <h3 className="text-base font-semibold text-slate-900">
            Nenhum objetivo com esse status
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Não há objetivos cadastrados no filtro selecionado no momento.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onFilterChange('todos')}
              className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Mostrar todos os objetivos
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGoals.map((goal) => (
            <StudyGoalCard
              key={goal.id}
              goal={goal}
              isEditing={editingGoalId === goal.id}
              onEdit={onEdit}
              onRequestDelete={onRequestDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
