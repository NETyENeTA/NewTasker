import React from 'react';

interface ProgressSectionProps {
  completedCount: number;
  totalCount: number;
}

export const ProgressSection: React.FC<ProgressSectionProps> = ({
  completedCount,
  totalCount
}) => {
  const progress = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="progress-section">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p>Завершено {progress}% ({completedCount}/{totalCount})</p>
    </div>
  );
};