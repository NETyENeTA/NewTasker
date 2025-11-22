import React from 'react';
import type { Task } from '../types/types';
import { formatDateForInput, isDeadlinePassed, isDeadlineToday } from '../utils/utils';

interface EditTaskModalProps {
  task: Task;
  onSave: () => void;
  onCancel: () => void;
  onTaskChange: (task: Task) => void;
  onDeadlineChange: (dateString: string) => void;
  onClearDeadline: () => void;
}

export const EditTaskModal: React.FC<EditTaskModalProps> = ({
  task,
  onSave,
  onCancel,
  onTaskChange,
  onDeadlineChange,
  onClearDeadline
}) => {
  const deadlinePassed = task.deadline && isDeadlinePassed(task.deadline);
  const deadlineToday = task.deadline && isDeadlineToday(task.deadline);

  return (
    <div className="modal-overlay">
      <div className="modal edit-modal">
        <div className="modal-header">
          <h2>✏️ Редактировать задачу</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label>Название задачи:</label>
            <input
              type="text"
              value={task.title}
              onChange={(e) => onTaskChange({...task, title: e.target.value})}
              placeholder="Введите название задачи"
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Описание:</label>
            <textarea
              value={task.description}
              onChange={(e) => onTaskChange({...task, description: e.target.value})}
              placeholder="Введите описание задачи"
              rows={3}
            />
          </div>
          <div className="form-group">
            <label>Информация о задаче:</label>
            <div className="task-info">
              <div className="info-item">
                <strong>Дата создания:</strong> {task.date}
              </div>
              {task.completedDate && (
                <div className="info-item">
                  <strong>Дата завершения:</strong> {task.completedDate}
                </div>
              )}
            </div>
          </div>
          <div className="form-group">
            <label>Дедлайн:</label>
            <div className="deadline-input-container">
              <input
                type="date"
                value={formatDateForInput(task.deadline)}
                onChange={(e) => onDeadlineChange(e.target.value)}
                className="date-input"
              />
              {task.deadline && (
                <button 
                  type="button"
                  className="clear-deadline-btn"
                  onClick={onClearDeadline}
                  title="Удалить дедлайн"
                >
                  ❌
                </button>
              )}
            </div>
            <div className="deadline-help">
              <small>Оставьте пустым, если дедлайн не нужен</small>
            </div>
            {task.deadline && (
              <div className="current-deadline">
                <span>Текущий дедлайн: {task.deadline}</span>
                {deadlinePassed && (
                  <span className="deadline-warning">⚠️ Просрочено!</span>
                )}
                {deadlineToday && (
                  <span className="deadline-today-warning">⏰ Сегодня последний день!</span>
                )}
              </div>
            )}
          </div>
          <div className="keyboard-shortcuts">
            <small>
              <kbd>Ctrl + Enter</kbd> - Сохранить • <kbd>ESC</kbd> - Отмена
            </small>
          </div>
        </div>
        <div className="modal-actions">
          <button className="save-btn" onClick={onSave}>💾 Сохранить</button>
          <button className="cancel-btn" onClick={onCancel}>❌ Отмена</button>
        </div>
      </div>
    </div>
  );
};