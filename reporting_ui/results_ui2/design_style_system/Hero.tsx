import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";
import styles from "./Hero.module.css";
import mockupImage from "@/app/Unravel-Mockup-Landingpage.png";

export default function Hero() {
    return (
        <section className={styles.section}>
            <div className={styles.content}>
                <FadeIn>
                    <span className={styles.pilotBadge}>Currently running full scale pilots</span>
                    <h1 className={styles.headline}>
                        Finally understand what people really need, at the speed your product team moves.
                    </h1>
                </FadeIn>

                <FadeIn delay={100}>
                    <div className={styles.subheadline}>
                        <p>AI-moderated interviews that go deep, adapt in real time, and give you evidence you can trust.
                            Everything is recorded, transcribed, analyzed, and linked back to the original quote, automatically.</p>
                    </div>
                </FadeIn>

                <FadeIn delay={200}>
                    <div className={styles.ctaGroup}>
                        <Link href="#about" className={styles.primaryButton}>
                            Contact Founders
                        </Link>
                        <Link href="#how-it-works" className={styles.secondaryButton}>
                            See How It Works
                        </Link>
                    </div>
                </FadeIn>
            </div>

            <FadeIn delay={300} className={styles.mockupWrapper}>
                <Image
                    src={mockupImage}
                    alt="Unravel platform mockup"
                    className={styles.mockup}
                    priority
                />
            </FadeIn>
        </section>
    );
}
