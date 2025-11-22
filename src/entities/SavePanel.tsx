import React from 'react';

interface SavePanelProps {
  autoSave: boolean;
  saveStatus: string;
  lastSaveTime: string | null;
  tasksCount: number;
  onAutoSaveChange: (checked: boolean) => void;
  onManualSave: () => void;
  onClearAll: () => void;
}

export const SavePanel: React.FC<SavePanelProps> = ({
  autoSave,
  saveStatus,
  lastSaveTime,
  tasksCount,
  onAutoSaveChange,
  onManualSave,
  onClearAll
}) => {
  const handleAutoSaveChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onAutoSaveChange(e.target.checked);
  };

  return (
    <div className="save-panel">
      <div className="save-controls">
        <label className="auto-save-toggle">
          <input
            type="checkbox"
            checked={autoSave}
            onChange={handleAutoSaveChange}
          />
          <span className="toggle-slider"></span>
          Автосохранение
        </label>
        
        <button 
          className={`save-btn-manual ${saveStatus}`}
          onClick={onManualSave}
          disabled={saveStatus === 'saving' || tasksCount === 0}
          title="Сохранить вручную (Ctrl+S)"
        >
          {saveStatus === 'saving' ? '⏳ Сохранение...' : 
           saveStatus === 'error' ? '❌ Ошибка' : 
           tasksCount === 0 ? '💾 Нет задач' : '💾 Сохранить'}
        </button>
        
        <button 
          className="clear-btn"
          onClick={onClearAll}
          disabled={tasksCount === 0}
          title="Очистить все данные"
        >
          🗑️ Очистить всё
        </button>
      </div>
      
      <div className="save-status">
        {lastSaveTime && tasksCount > 0 && (
          <span className="last-save-time">
            Последнее сохранение: {lastSaveTime}
            {autoSave && ' (авто)'}
          </span>
        )}
        {saveStatus === 'error' && (
          <span className="save-error">⚠️ Ошибка сохранения</span>
        )}
        {tasksCount === 0 && (
          <span className="no-tasks-message">Нет задач для сохранения</span>
        )}
      </div>
    </div>
  );
};