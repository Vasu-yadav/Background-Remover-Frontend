import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <h1>Background Remover</h1>
      </div>
    </header>
  );
};

export default Header;
