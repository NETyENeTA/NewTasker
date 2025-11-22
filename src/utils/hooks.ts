import { useState, useEffect, useCallback } from 'react';
import type { TaskManagerState } from '../types/types';

const STORAGE_KEY = 'taskManagerData';
const SETTINGS_KEY = 'taskManagerSettings';

export const useTaskManager = () => {
  const [state, setState] = useState<TaskManagerState>({
    tasks: [],
    newTask: { title: '', description: '' },
    searchTerm: '',
    filter: 'all',
    sortBy: 'newest',
    editingTask: null,
    deletingTask: null,
    autoSave: true,
    saveStatus: 'saved',
    lastSaveTime: null,
    expandedTasks: new Set(),
  });

  const saveTasksToStorage = useCallback(() => {
    setState(prev => ({ ...prev, saveStatus: 'saving' }));
    
    try {
      const dataToSave = {
        tasks: state.tasks.map(task => ({
          ...task,
          id: task.id || Date.now(),
          title: task.title || '',
          description: task.description || '',
          completed: task.completed || false,
          date: task.date || new Date().toLocaleDateString('ru-RU'),
          deadline: task.deadline || null,
          createdAt: task.createdAt || new Date().toISOString(),
          completedDate: task.completedDate || null
        })),
        lastSaved: new Date().toISOString(),
        version: '1.0'
      };
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
      
      setTimeout(() => {
        setState(prev => ({ 
          ...prev, 
          saveStatus: 'saved',
          lastSaveTime: new Date().toLocaleTimeString('ru-RU')
        }));
      }, 2000);
      
    } catch (error) {
      console.error('Ошибка сохранения задач:', error);
      setState(prev => ({ ...prev, saveStatus: 'error' }));
      
      setTimeout(() => {
        setState(prev => ({ ...prev, saveStatus: 'saved' }));
      }, 3000);
    }
  }, [state.tasks]);

  const saveSettings = useCallback(() => {
    try {
      const settings = {
        autoSave: state.autoSave,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Ошибка сохранения настроек:', error);
    }
  }, [state.autoSave]);

  useEffect(() => {
    const loadData = () => {
      try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
          const parsedData = JSON.parse(savedData);
          setState(prev => ({
            ...prev,
            tasks: parsedData.tasks || [],
            lastSaveTime: parsedData.lastSaved ? new Date(parsedData.lastSaved).toLocaleTimeString('ru-RU') : null
          }));
        }

        const savedSettings = localStorage.getItem(SETTINGS_KEY);
        if (savedSettings) {
          const settings = JSON.parse(savedSettings);
          setState(prev => ({
            ...prev,
            autoSave: settings.autoSave !== undefined ? settings.autoSave : true
          }));
        }

        setState(prev => ({ ...prev, saveStatus: 'saved' }));
      } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        setState(prev => ({ ...prev, saveStatus: 'error' }));
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    saveSettings();
  }, [state.autoSave, saveSettings]);

  useEffect(() => {
    if (state.autoSave && state.tasks.length > 0) {
      const saveTimeout = setTimeout(() => {
        saveTasksToStorage();
      }, 1500);
      
      return () => clearTimeout(saveTimeout);
    }
  }, [state.tasks, state.autoSave, saveTasksToStorage]);

  return { state, setState, saveTasksToStorage };
};