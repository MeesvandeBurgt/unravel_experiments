import Link from "next/link";
import FadeIn from "./FadeIn";
import styles from "./ClosingCTA.module.css";

export default function ClosingCTA() {
    return (
        <div className={styles.sectionWrapper}>
            <section className={styles.section}>
                <FadeIn>
                    <h2 className={styles.headline}>
                        Ready to hear what your users really need?
                    </h2>
                </FadeIn>

                <FadeIn delay={100}>
                    <p className={styles.subheadline}>
                        Let’s start something meaningful together.
                    </p>
                </FadeIn>

                <FadeIn delay={200}>
                    <div className={styles.ctaGroup}>
                        <Link href="#about" className={styles.primaryButton}>
                            Contact Founders
                        </Link>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
