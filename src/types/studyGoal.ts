export enum StudyGoalStatus {
  PENDING = 'pendente',
  IN_PROGRESS = 'em_andamento',
  COMPLETED = 'concluido',
}

export interface StudyGoal {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: StudyGoalStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StudyGoalInput {
  title: string;
  description: string;
  deadline: string;
  status: StudyGoalStatus;
}

export type StudyGoalFilter = 'todos' | StudyGoalStatus;

export const STUDY_GOAL_STATUS_LABELS: Record<StudyGoalStatus, string> = {
  [StudyGoalStatus.PENDING]: 'Pendente',
  [StudyGoalStatus.IN_PROGRESS]: 'Em andamento',
  [StudyGoalStatus.COMPLETED]: 'Concluído',
};
