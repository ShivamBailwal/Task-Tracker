import React, { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedText = taskText.trim();
    if (trimmedText) {
      onAddTask(trimmedText);
      setTaskText('');
    }
  };

  return (
    <section className="add-task-section">
      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Enter a new task..."
          className="task-input"
          autoComplete="off"
        />
        <button type="submit" className="add-btn">
          Add Task
        </button>
      </form>
    </section>
  );
}

export default TaskForm;
