import {
  StudyGoal,
  StudyGoalInput,
  StudyGoalStatus,
} from '../types/studyGoal';

const STORAGE_KEY = 'studyflow.goals.v1';

const VALID_STATUSES = new Set<string>(Object.values(StudyGoalStatus));

function generateGoalId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `goal-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function isValidStudyGoal(value: unknown): value is StudyGoal {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    candidate.id.trim().length > 0 &&
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.deadline === 'string' &&
    typeof candidate.status === 'string' &&
    VALID_STATUSES.has(candidate.status) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

export function loadStudyGoals(): StudyGoal[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isValidStudyGoal);
  } catch {
    return [];
  }
}

export function saveStudyGoals(goals: StudyGoal[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  } catch {
    // Falha silenciosa caso o navegador restrinja o acesso ao localStorage
  }
}

export function createStudyGoal(
  currentGoals: StudyGoal[],
  input: StudyGoalInput
): StudyGoal[] {
  const now = new Date().toISOString();

  const newGoal: StudyGoal = {
    id: generateGoalId(),
    title: input.title.trim(),
    description: input.description.trim(),
    deadline: input.deadline,
    status: input.status,
    createdAt: now,
    updatedAt: now,
  };

  const nextGoals = [newGoal, ...currentGoals];
  saveStudyGoals(nextGoals);
  return nextGoals;
}

export function updateStudyGoal(
  currentGoals: StudyGoal[],
  id: string,
  input: StudyGoalInput
): StudyGoal[] {
  const now = new Date().toISOString();

  const nextGoals = currentGoals.map((goal) =>
    goal.id === id
      ? {
          ...goal,
          title: input.title.trim(),
          description: input.description.trim(),
          deadline: input.deadline,
          status: input.status,
          updatedAt: now,
        }
      : goal
  );

  saveStudyGoals(nextGoals);
  return nextGoals;
}

export function deleteStudyGoal(
  currentGoals: StudyGoal[],
  id: string
): StudyGoal[] {
  const nextGoals = currentGoals.filter((goal) => goal.id !== id);
  saveStudyGoals(nextGoals);
  return nextGoals;
}
