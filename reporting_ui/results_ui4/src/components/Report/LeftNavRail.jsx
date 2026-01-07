import { FiUsers, FiGrid, FiFileText, FiSettings } from 'react-icons/fi';
import styles from './LeftNavRail.module.css';

function LeftNavRail() {
  return (
    <nav className={styles.navRail}>
      <div className={styles.logo}>
        <span className={styles.logoText}>Unravel</span>
      </div>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <FiUsers className={styles.navIcon} />
          <span className={styles.navText}>Agents</span>
        </li>
        <li className={styles.navItem}>
          <FiGrid className={styles.navIcon} />
          <span className={styles.navText}>Studies</span>
        </li>
        <li className={styles.navItem}>
          <FiFileText className={styles.navIcon} />
          <span className={styles.navText}>Transcripts</span>
        </li>
        <li className={styles.navItem}>
          <FiSettings className={styles.navIcon} />
          <span className={styles.navText}>Settings</span>
        </li>
      </ul>
    </nav>
  );
}

export default LeftNavRail;

