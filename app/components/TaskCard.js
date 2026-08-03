import styles from '../page.module.css';

export default function TaskCard({ task, onToggleTask, onDeleteTask }) {
  const getBadgeClass = (priority) => {
    switch (priority) {
      case 'high':
        return styles.badgeHigh;
      case 'medium':
        return styles.badgeMedium;
      case 'low':
        return styles.badgeLow;
      default:
        return '';
    }
  };

  return (
    <li className={`${styles.taskItem} ${task.completed ? styles.completed : ''}`}>
      <div className={styles.taskItemLeft}>
        <input
          type="checkbox"
          className={styles.taskCheckbox}
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <span className={styles.taskText}>{task.text}</span>
        <span className={`${styles.badge} ${getBadgeClass(task.priority)}`}>
          {task.priority}
        </span>
      </div>
      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDeleteTask(task.id)}
        aria-label="Delete task"
      >
        &times;
      </button>
    </li>
  );
}
