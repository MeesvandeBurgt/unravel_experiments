import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";
import logo from "@/app/Unravel-Logo-Dark.svg";

export default function Header() {
    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                <Image
                    src={logo}
                    alt="Unravel"
                    height={24}
                    priority
                />
            </Link>

            <nav className={styles.nav}>
                <Link href="#what-we-do" className={styles.navLink}>What We Do</Link>
                <Link href="#past-projects" className={styles.navLink}>Past Projects</Link>
                <Link href="#how-it-works" className={styles.navLink}>How It Works</Link>
                <Link href="#about" className={styles.navLink}>About</Link>
            </nav>

            <Link href="#about" className={styles.ctaButton}>
                Contact Founders
            </Link>
        </header>
    );
}
