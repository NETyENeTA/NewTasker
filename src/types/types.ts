export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  date: string;
  deadline: string | null;
  createdAt: string;
  completedDate: string | null;
}

export interface TaskManagerState {
  tasks: Task[];
  newTask: { title: string; description: string };
  searchTerm: string;
  filter: 'all' | 'active' | 'completed';
  sortBy: 'newest' | 'oldest' | 'alphabet' | 'reverse-alphabet';
  editingTask: Task | null;
  deletingTask: Task | null;
  autoSave: boolean;
  saveStatus: 'saved' | 'saving' | 'error';
  lastSaveTime: string | null;
  expandedTasks: Set<number>;
}

export interface TaskFormData {
  title: string;
  description: string;
}

export type SortBy = 'newest' | 'oldest' | 'alphabet' | 'reverse-alphabet';
export type Filter = 'all' | 'active' | 'completed';

export interface TaskManagerState {
  tasks: Task[];
  newTask: { title: string; description: string };
  searchTerm: string;
  filter: Filter;
  sortBy: SortBy; // Используем конкретный тип
  editingTask: Task | null;
  deletingTask: Task | null;
  autoSave: boolean;
  saveStatus: 'saved' | 'saving' | 'error';
  lastSaveTime: string | null;
  expandedTasks: Set<number>;
}