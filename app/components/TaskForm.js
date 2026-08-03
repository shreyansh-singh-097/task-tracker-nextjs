import { useState } from 'react';
import styles from '../page.module.css';

export default function TaskForm({ onAddTask }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTask(text.trim(), priority);
    setText('');
    setPriority('medium');
  };

  return (
    <form className={styles.todoForm} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.todoInput}
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        autoComplete="off"
      />
      <select
        className={styles.prioritySelect}
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        aria-label="Task priority"
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button type="submit" className={styles.addBtn}>
        Add Task
      </button>
    </form>
  );
}
