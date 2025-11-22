import React from "react";
import type { Task } from "../types/types";
import { isDeadlinePassed, isDeadlineToday } from "../utils/utils";

interface DeleteTaskModalProps {
  task: Task;
  onConfirm: (id: number) => void;
  onCancel: () => void;
}

export const DeleteTaskModal: React.FC<DeleteTaskModalProps> = ({
  task,
  onConfirm,
  onCancel,
}) => {
  const deadlinePassed = task.deadline && isDeadlinePassed(task.deadline);
  const deadlineToday = task.deadline && isDeadlineToday(task.deadline);

  return (
    <div className="modal-overlay">
      <div className="modal delete-modal">
        <div className="modal-header">
          <h2>🗑️ Удалить задачу</h2>
          <button className="close-btn" onClick={onCancel}>
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="warning-icon">⚠️</div>
          <p>Вы уверены, что хотите удалить задачу?</p>
          <div className="task-preview">
            <strong>"{task.title}"</strong>
            {task.description && <p>{task.description}</p>}
            <p className="task-date-preview">📅 Дата создания: {task.date}</p>
            {task.deadline && (
              <p className="task-deadline-preview">
                ⏰ Дедлайн: {task.deadline}
                {deadlinePassed && " (Просрочено)"}
                {deadlineToday && " (Сегодня!)"}
              </p>
            )}
          </div>
          <div className="keyboard-shortcuts">
            <small>
              <kbd>Enter</kbd> - Удалить • <kbd>ESC</kbd> - Отмена
            </small>
          </div>
        </div>
        <div className="modal-actions">
          <button
            className="delete-confirm-btn"
            onClick={() => onConfirm(task.id)}
            autoFocus
          >
            🗑️ Удалить
          </button>
          <button className="cancel-btn" onClick={onCancel}>
            ❌ Отмена
          </button>
        </div>
      </div>
    </div>
  );
};
