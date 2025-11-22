import type { Task, SortBy, Filter } from '../types/types';

export const formatDateForInput = (dateString: string | null): string => {
  if (!dateString) return '';
  const [day, month, year] = dateString.split('.');
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

export const isDeadlinePassed = (deadline: string | null): boolean => {
  if (!deadline) return false;
  const deadlineDate = new Date(deadline.split('.').reverse().join('-'));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return deadlineDate < today;
};

export const isDeadlineToday = (deadline: string | null): boolean => {
  if (!deadline) return false;
  const deadlineDate = new Date(deadline.split('.').reverse().join('-'));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return deadlineDate.getTime() === today.getTime();
};

export const filterAndSortTasks = (
  tasks: Task[], 
  searchTerm: string, 
  filter: Filter, 
  sortBy: SortBy
): Task[] => {
  return tasks
    .filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = 
        filter === 'all' ? true :
        filter === 'active' ? !task.completed :
        task.completed;
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest': return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'alphabet': return a.title.localeCompare(b.title);
        case 'reverse-alphabet': return b.title.localeCompare(a.title);
        default: return 0;
      }
    });
};