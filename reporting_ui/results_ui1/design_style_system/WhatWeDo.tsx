import FadeIn from "./FadeIn";
import styles from "./WhatWeDo.module.css";

const benefits = [
    {
        title: "Validate early",
        text: "Don't wait until the end to find out you were wrong.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        )
    },
    {
        title: "Zero overhead",
        text: "Hear from real users without the scheduling nightmare.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        )
    },
    {
        title: "Deep insights",
        text: "Go beyond surface level. Double‑click into any answer.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
            </svg>
        )
    },
    {
        title: "Continuous discovery",
        text: "Remove dependency on agencies. Build your own habit.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
        )
    }
];

export default function WhatWeDo() {
    return (
        <div className={styles.sectionWrapper}>
            <section id="what-we-do" className={styles.section}>
                <div className={styles.headerContent}>
                    <FadeIn>
                        <h2 className={styles.heading}>
                            Unravel helps product teams get to the truth quickly and confidently.
                        </h2>
                    </FadeIn>
                    <FadeIn delay={100}>
                        <p className={styles.intro}>
                            We run adaptive, AI‑moderated interviews that feel like talking to an experienced researcher.
                            Every conversation is recorded, transcribed, analysed, and linked back to the original evidence.
                        </p>
                    </FadeIn>
                </div>

                <div className={styles.grid}>
                    {benefits.map((benefit, index) => (
                        <FadeIn key={index} delay={200 + (index * 50)}>
                            <div className={styles.card}>
                                <div className={styles.iconWrapper}>
                                    {benefit.icon}
                                </div>
                                <h3 className={styles.cardTitle}>{benefit.title}</h3>
                                <p className={styles.cardText}>{benefit.text}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={400}>
                    <div className={styles.quoteWrapper}>
                        <blockquote className={styles.quote}>
                            "No magic, no guesses, no black boxes, just real user narratives you can trust."
                        </blockquote>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
