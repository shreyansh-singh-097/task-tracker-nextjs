import styles from '../page.module.css';

export default function FilterButtons({ currentFilter, onChangeFilter }) {
  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className={styles.filterContainer}>
      {filters.map((f) => (
        <button
          key={f.value}
          type="button"
          className={`${styles.filterBtn} ${currentFilter === f.value ? styles.activeFilter : ''}`}
          onClick={() => onChangeFilter(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
