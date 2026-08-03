'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tasks on mount to prevent hydration mismatch errors
  useEffect(() => {
    const savedTasks = localStorage.getItem('todo_tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('Error parsing tasks from localStorage:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage when state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todo_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // Form submission handler
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmedInput = taskInput.trim();
    if (!trimmedInput) return;

    const newTask = {
      id: Date.now().toString(),
      text: trimmedInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput('');
  };

  // Toggle checkbox completed status
  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete a specific task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Clear all completed tasks at once
  const handleClearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const pendingTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div className={styles.notebookContainer}>
      <div className={styles.notebookMargin}></div>
      <div className={styles.notebookContent}>
        <header className={styles.header}>
          <h1 className={styles.title}>📝 My To-Do List</h1>
          <p className={styles.subtitle}>A clean space to keep track of my daily tasks.</p>
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {/* Add Task Input Form */}
          <form className={styles.todoForm} onSubmit={handleAddTask}>
            <input
              type="text"
              className={styles.todoInput}
              placeholder="What needs to be done?"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              required
              autoComplete="off"
            />
            <button type="submit" className={styles.addBtn}>
              Add Task
            </button>
          </form>

          {/* Stats Bar */}
          <div className={styles.todoStats}>
            <span>{isLoaded ? `${pendingTasks} task${pendingTasks === 1 ? '' : 's'} left` : 'Loading...'}</span>
            <button
              type="button"
              className={styles.textBtn}
              onClick={handleClearCompleted}
            >
              Clear Completed
            </button>
          </div>

          {/* Tasks Container */}
          <ul className={styles.taskList}>
            {!isLoaded ? (
              <li className={styles.emptyMessage}>Loading tasks...</li>
            ) : tasks.length === 0 ? (
              <li className={styles.emptyMessage}>
                No tasks yet! Add one above to get started.
              </li>
            ) : (
              tasks.map((task) => (
                <li
                  key={task.id}
                  className={`${styles.taskItem} ${task.completed ? styles.completed : ''}`}
                >
                  <div className={styles.taskItemLeft}>
                    <input
                      type="checkbox"
                      className={styles.taskCheckbox}
                      checked={task.completed}
                      onChange={() => handleToggleTask(task.id)}
                    />
                    <span className={styles.taskText}>{task.text}</span>
                  </div>
                  <button
                    type="button"
                    className={styles.deleteBtn}
                    onClick={() => handleDeleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    &times;
                  </button>
                </li>
              ))
            )}
          </ul>
        </main>
      </div>
    </div>
  );
}
