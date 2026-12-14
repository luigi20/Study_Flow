/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useRef, useState } from 'react';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { Header } from './components/Header';
import { StudyGoalForm } from './components/StudyGoalForm';
import { StudyGoalList } from './components/StudyGoalList';
import {
  createStudyGoal,
  deleteStudyGoal,
  loadStudyGoals,
  updateStudyGoal,
} from './services/studyGoalStorage';
import {
  StudyGoal,
  StudyGoalFilter,
  StudyGoalInput,
} from './types/studyGoal';

export default function App() {
  const [goals, setGoals] = useState<StudyGoal[]>(() => loadStudyGoals());
  const [editingGoal, setEditingGoal] = useState<StudyGoal | null>(null);
  const [goalToDelete, setGoalToDelete] = useState<StudyGoal | null>(null);
  const [activeFilter, setActiveFilter] = useState<StudyGoalFilter>('todos');

  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const formContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredGoals = useMemo(() => {
    if (activeFilter === 'todos') {
      return goals;
    }
    return goals.filter((goal) => goal.status === activeFilter);
  }, [goals, activeFilter]);

  function focusForm() {
    formContainerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
    window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 120);
  }

  function handleNewGoalClick() {
    setEditingGoal(null);
    focusForm();
  }

  function handleFormSubmit(input: StudyGoalInput) {
    if (editingGoal) {
      setGoals((prev) => updateStudyGoal(prev, editingGoal.id, input));
      setEditingGoal(null);
    } else {
      setGoals((prev) => createStudyGoal(prev, input));
    }
  }

  function handleEditGoal(goal: StudyGoal) {
    setEditingGoal(goal);
    focusForm();
  }

  function handleCancelEdit() {
    setEditingGoal(null);
  }

  function handleRequestDelete(goal: StudyGoal) {
    setGoalToDelete(goal);
  }

  function handleCancelDelete() {
    setGoalToDelete(null);
  }

  function handleConfirmDelete(goalId: string) {
    setGoals((prev) => deleteStudyGoal(prev, goalId));
    if (editingGoal?.id === goalId) {
      setEditingGoal(null);
    }
    setGoalToDelete(null);
  }

  return (
    <div id="topo" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onNewGoalClick={handleNewGoalClick} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
            Organize seus objetivos de estudo
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Planeje o que você deseja aprender, acompanhe seus prazos com
            tranquilidade e mantenha tudo salvo automaticamente no navegador.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div ref={formContainerRef} className="lg:col-span-4 lg:sticky lg:top-6">
            <StudyGoalForm
              editingGoal={editingGoal}
              titleInputRef={titleInputRef}
              onSubmit={handleFormSubmit}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <div className="lg:col-span-8">
            <StudyGoalList
              goals={goals}
              filteredGoals={filteredGoals}
              activeFilter={activeFilter}
              editingGoalId={editingGoal?.id ?? null}
              onFilterChange={setActiveFilter}
              onEdit={handleEditGoal}
              onRequestDelete={handleRequestDelete}
              onCreateFirstClick={handleNewGoalClick}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>StudyFlow</span>
          <span>Seus objetivos são salvos localmente neste navegador.</span>
        </div>
      </footer>

      <ConfirmDeleteModal
        goal={goalToDelete}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
