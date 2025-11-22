import React from 'react';

interface ControlsProps {
  searchTerm: string;
  filter: string;
  sortBy: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: 'all' | 'active' | 'completed') => void;
  onSortChange: (value: string) => void;
}

export const Controls: React.FC<ControlsProps> = ({
  searchTerm,
  filter,
  sortBy,
  onSearchChange,
  onFilterChange,
  onSortChange
}) => {
  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const firstTask = document.querySelector('.task-item');
      if (firstTask) {
        (firstTask as HTMLElement).focus();
      }
    }
  };

  return (
    <div className="controls">
      <input
        type="text"
        placeholder="🔍 Поиск задач..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        onKeyPress={handleSearchKeyPress}
      />
      
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          Все
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''}
          onClick={() => onFilterChange('active')}
        >
          Активные
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => onFilterChange('completed')}
        >
          Завершённые
        </button>
      </div>

      <div className="dropdown">
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="newest">Сначала новые</option>
          <option value="oldest">Сначала старые</option>
          <option value="alphabet">По алфавиту</option>
          <option value="reverse-alphabet">По обратному алфавиту</option>
        </select>
      </div>
    </div>
  );
};