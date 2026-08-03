import styles from '../page.module.css';

export default function TaskStats({ pendingCount, isLoaded, onClearCompleted }) {
  return (
    <div className={styles.todoStats}>
      <span>
        {isLoaded ? `${pendingCount} task${pendingCount === 1 ? '' : 's'} left` : 'Loading...'}
      </span>
      <button
        type="button"
        className={styles.textBtn}
        onClick={onClearCompleted}
      >
        Clear Completed
      </button>
    </div>
  );
}
