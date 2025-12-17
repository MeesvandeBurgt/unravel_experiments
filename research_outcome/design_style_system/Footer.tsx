import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.copyright}>
                © {new Date().getFullYear()} Unravel. All rights reserved.
            </div>

            <div className={styles.links}>
                <Link href="mailto:hello@unravel.so" className={styles.link}>Contact</Link>
            </div>
        </footer>
    );
}
