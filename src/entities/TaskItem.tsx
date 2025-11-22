import React from 'react';
import type { Task } from '../types/types';
import { isDeadlinePassed, isDeadlineToday } from '../utils/utils';

interface TaskItemProps {
  task: Task;
  isExpanded: boolean;
  onToggleComplete: (id: number) => void;
  onToggleDescription: (id: number) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  isExpanded,
  onToggleComplete,
  onToggleDescription,
  onEdit,
  onDelete
}) => {
  const hasDescription = task.description && task.description.trim() !== '';
  const deadlinePassed = task.deadline && isDeadlinePassed(task.deadline);
  const deadlineToday = task.deadline && isDeadlineToday(task.deadline);

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <div className="task-title-wrapper">
            <h3 onClick={() => onToggleComplete(task.id)}>{task.title}</h3>
            {hasDescription && (
              <button 
                className={`description-toggle ${isExpanded ? 'expanded' : ''}`}
                onClick={() => onToggleDescription(task.id)}
                title={isExpanded ? 'Скрыть описание' : 'Показать описание'}
              >
                ⋯
              </button>
            )}
          </div>
          <div className="completion-buttons">
            {!task.completed ? (
              <button 
                className="complete-btn"
                onClick={() => onToggleComplete(task.id)}
                title="Завершить задачу"
              >
                ✅ Завершить
              </button>
            ) : (
              <button 
                className="uncomplete-btn"
                onClick={() => onToggleComplete(task.id)}
                title="Вернуть в активные"
              >
                ↩️ Вернуть
              </button>
            )}
          </div>
        </div>
        
        {hasDescription && isExpanded && (
          <div className="task-description">
            <p>{task.description}</p>
          </div>
        )}
        
        <div className="task-dates">
          <span className="task-date">📅 Создано: {task.date}</span>
          {task.deadline && (
            <span className={`task-deadline ${deadlinePassed ? 'deadline-passed' : ''} ${deadlineToday ? 'deadline-today' : ''}`}>
              {deadlinePassed ? '⏰ Просрочено: ' : deadlineToday ? '⏰ Сегодня: ' : '⏰ Дедлайн: '}
              {task.deadline}
            </span>
          )}
          {task.completed && task.completedDate && (
            <span className="task-completed-date">
              ✅ Завершено: {task.completedDate}
            </span>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button 
          className="edit-btn"
          onClick={() => onEdit(task)}
          title="Редактировать"
        >
          ✏️
        </button>
        <button 
          className="delete-btn"
          onClick={() => onDelete(task)}
          title="Удалить"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};