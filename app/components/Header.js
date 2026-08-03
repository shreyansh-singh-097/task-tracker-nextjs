import styles from '../page.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>📝 My To-Do List</h1>
      <p className={styles.subtitle}>A clean space to keep track of my daily tasks.</p>
    </header>
  );
}
