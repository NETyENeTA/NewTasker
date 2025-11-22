import React, { useCallback, useEffect } from 'react';
import { useTaskManager } from './utils/hooks';
import { filterAndSortTasks } from './utils/utils';
import { AddTaskForm }  from './entities/AddTaskForm';
import { Controls } from './entities/Controls';
import { ProgressSection } from './entities/ProgressSection';
import { TaskItem } from './entities/TaskItem';
import { SavePanel } from './entities/SavePanel';
import { EditTaskModal } from './entities/EditTaskModal';
import { DeleteTaskModal } from './entities/DeleteTaskModal';
import type { Task, TaskFormData } from './types/types';
import './styles/TaskManager.css';

export const TaskManager: React.FC = () => {
  const { state, setState, saveTasksToStorage } = useTaskManager();

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      handleManualSave();
    }
    
    if (e.key === 'Escape') {
      if (state.editingTask) {
        setState(prev => ({ ...prev, editingTask: null }));
      } else if (state.deletingTask) {
        setState(prev => ({ ...prev, deletingTask: null }));
      }
    }
    
    if (e.key === 'Enter' && state.editingTask) {
      if (e.ctrlKey || e.metaKey) {
        updateTask();
      }
    }
    
    if (e.key === 'Enter' && state.deletingTask) {
      deleteTask(state.deletingTask.id);
    }
  }, [state.editingTask, state.deletingTask]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const toggleDescription = (taskId: number) => {
    setState(prev => {
      const newSet = new Set(prev.expandedTasks);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return { ...prev, expandedTasks: newSet };
    });
  };

  const addTask = () => {
    if (state.newTask.title.trim()) {
      const task: Task = {
        id: Date.now(),
        title: state.newTask.title.trim(),
        description: state.newTask.description.trim(),
        completed: false,
        date: new Date().toLocaleDateString('ru-RU'),
        deadline: null,
        createdAt: new Date().toISOString(),
        completedDate: null
      };
      setState(prev => ({
        ...prev,
        tasks: [...prev.tasks, task],
        newTask: { title: '', description: '' }
      }));
    }
  };

  const deleteTask = (id: number) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.filter(task => task.id !== id),
      deletingTask: null
    }));
  };

  const updateTask = () => {
    if (state.editingTask && state.editingTask.title.trim()) {
      const updatedTask = {
        ...state.editingTask,
        title: state.editingTask.title.trim(),
        description: state.editingTask.description.trim()
      };
      setState(prev => ({
        ...prev,
        tasks: prev.tasks.map(task => 
          task.id === updatedTask.id ? updatedTask : task
        ),
        editingTask: null
      }));
    }
  };

  const toggleComplete = (id: number) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === id ? { 
          ...task, 
          completed: !task.completed,
          completedDate: !task.completed ? new Date().toLocaleDateString('ru-RU') : null
        } : task
      )
    }));
  };

  const handleManualSave = () => {
    if (state.tasks.length === 0) {
      setState(prev => ({ ...prev, saveStatus: 'saved' }));
      return;
    }
    
    setState(prev => ({ ...prev, saveStatus: 'saving' }));
    saveTasksToStorage();
  };

  const clearAllData = () => {
    if (window.confirm('Вы уверены, что хотите удалить все задачи? Это действие нельзя отменить!')) {
      setState(prev => ({
        ...prev,
        tasks: [],
        saveStatus: 'saved',
        lastSaveTime: null,
        expandedTasks: new Set()
      }));
      localStorage.removeItem('taskManagerData');
    }
  };

  const handleDeadlineChange = (dateString: string) => {
    if (!dateString) {
      setState(prev => ({
        ...prev,
        editingTask: prev.editingTask ? { ...prev.editingTask, deadline: null } : null
      }));
      return;
    }
    
    const date = new Date(dateString);
    const formattedDate = date.toLocaleDateString('ru-RU');
    setState(prev => ({
      ...prev,
      editingTask: prev.editingTask ? { ...prev.editingTask, deadline: formattedDate } : null
    }));
  };

  const clearDeadline = () => {
    setState(prev => ({
      ...prev,
      editingTask: prev.editingTask ? { ...prev.editingTask, deadline: null } : null
    }));
  };

  const filteredTasks = filterAndSortTasks(
    state.tasks, 
    state.searchTerm, 
    state.filter, 
    state.sortBy
  );

  const completedCount = state.tasks.filter(task => task.completed).length;

  return (
    <div className="task-manager">
      <h1>📝 Мой задачник</h1>
      
      <AddTaskForm
        newTask={state.newTask}
        onNewTaskChange={(newTask: TaskFormData) => setState(prev => ({ ...prev, newTask }))}
        onAddTask={addTask}
      />

      <Controls
        searchTerm={state.searchTerm}
        filter={state.filter}
        sortBy={state.sortBy}
        onSearchChange={(searchTerm: string) => setState(prev => ({ ...prev, searchTerm }))}
        onFilterChange={(filter: 'all' | 'active' | 'completed') => setState(prev => ({ ...prev, filter }))}
        onSortChange={(sortBy: string) => setState(prev => ({ ...prev, sortBy }))}
      />

      <ProgressSection
        completedCount={completedCount}
        totalCount={state.tasks.length}
      />

      <div className="tasks-list">
        {filteredTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            isExpanded={state.expandedTasks.has(task.id)}
            onToggleComplete={toggleComplete}
            onToggleDescription={toggleDescription}
            onEdit={(task: Task) => setState(prev => ({ ...prev, editingTask: task }))}
            onDelete={(task: Task) => setState(prev => ({ ...prev, deletingTask: task }))}
          />
        ))}
      </div>

      <SavePanel
        autoSave={state.autoSave}
        saveStatus={state.saveStatus}
        lastSaveTime={state.lastSaveTime}
        tasksCount={state.tasks.length}
        onAutoSaveChange={(autoSave: boolean) => setState(prev => ({ ...prev, autoSave }))}
        onManualSave={handleManualSave}
        onClearAll={clearAllData}
      />

      {state.editingTask && (
        <EditTaskModal
          task={state.editingTask}
          onSave={updateTask}
          onCancel={() => setState(prev => ({ ...prev, editingTask: null }))}
          onTaskChange={(task: Task) => setState(prev => ({ ...prev, editingTask: task }))}
          onDeadlineChange={handleDeadlineChange}
          onClearDeadline={clearDeadline}
        />
      )}

      {state.deletingTask && (
        <DeleteTaskModal
          task={state.deletingTask}
          onConfirm={deleteTask}
          onCancel={() => setState(prev => ({ ...prev, deletingTask: null }))}
        />
      )}
    </div>
  );
};