import { BookOpen, Plus } from 'lucide-react';

interface HeaderProps {
  onNewGoalClick: () => void;
}

export function Header({ onNewGoalClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight font-display">
            StudyFlow
          </span>
        </a>

        <button
          type="button"
          onClick={onNewGoalClick}
          className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Novo objetivo</span>
        </button>
      </div>
    </header>
  );
}
