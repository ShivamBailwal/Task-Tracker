import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <section className="task-list-section">
        <div className="empty-message">
          <span className="empty-icon">🎯</span>
          <p>No tasks yet. Add one above!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="task-list-section">
      <ul className="task-list">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={() => onToggleTask(task.id)}
            onDelete={() => onDeleteTask(task.id)}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;
