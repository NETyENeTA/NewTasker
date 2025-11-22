import React from 'react';
import type { TaskFormData } from '../types/types';

interface AddTaskFormProps {
  newTask: TaskFormData;
  onNewTaskChange: (task: TaskFormData) => void;
  onAddTask: () => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({
  newTask,
  onNewTaskChange,
  onAddTask
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onAddTask();
    }
  };

  return (
    <div className="add-task">
      <input
        type="text"
        placeholder="Название задачи..."
        value={newTask.title}
        onChange={(e) => onNewTaskChange({...newTask, title: e.target.value})}
        onKeyPress={handleKeyPress}
      />
      <input
        type="text"
        placeholder="Описание (необязательно)..."
        value={newTask.description}
        onChange={(e) => onNewTaskChange({...newTask, description: e.target.value})}
        onKeyPress={handleKeyPress}
      />
      <button onClick={onAddTask}>➕ Добавить</button>
    </div>
  );
};