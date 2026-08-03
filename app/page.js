'use client';

import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import FilterButtons from './components/FilterButtons';
import TaskStats from './components/TaskStats';
import TaskList from './components/TaskList';
import styles from './page.module.css';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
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

  // Add task with text & priority
  const handleAddTask = (text, priority) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
    };
    setTasks([...tasks, newTask]);
  };

  // Toggle completed status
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

  // Clear completed tasks
  const handleClearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  // Filter tasks based on current filter state
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <div className={styles.notebookContainer}>
      <div className={styles.notebookMargin}></div>
      <div className={styles.notebookContent}>
        <Header />
        
        <main style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {/* Form component to add new tasks */}
          <TaskForm onAddTask={handleAddTask} />
          
          {/* Filtering buttons */}
          <FilterButtons currentFilter={filter} onChangeFilter={setFilter} />
          
          {/* Left stats counter */}
          <TaskStats
            pendingCount={pendingCount}
            isLoaded={isLoaded}
            onClearCompleted={handleClearCompleted}
          />
          
          {/* Dynamic list rendering */}
          <TaskList
            tasks={filteredTasks}
            isLoaded={isLoaded}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        </main>
      </div>
    </div>
  );
}
