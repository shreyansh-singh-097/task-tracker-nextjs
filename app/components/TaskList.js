import TaskCard from './TaskCard';
import styles from '../page.module.css';

export default function TaskList({ tasks, isLoaded, onToggleTask, onDeleteTask }) {
  if (!isLoaded) {
    return (
      <ul className={styles.taskList}>
        <li className={styles.emptyMessage}>Loading tasks...</li>
      </ul>
    );
  }

  if (tasks.length === 0) {
    return (
      <ul className={styles.taskList}>
        <li className={styles.emptyMessage}>
          No tasks yet! Add one above to get started.
        </li>
      </ul>
    );
  }

  return (
    <ul className={styles.taskList}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}
