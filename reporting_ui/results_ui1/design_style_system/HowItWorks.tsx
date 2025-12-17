import FadeIn from "./FadeIn";
import styles from "./HowItWorks.module.css";

const steps = [
    {
        number: "1",
        title: "Define your question",
        description: "Tell us what you want to learn. We turn it into a structured research guide for the interview agent.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <path d="M12 17h.01" />
            </svg>
        )
    },
    {
        number: "2",
        title: "Invite participants with a link",
        description: "Share the link via email, in-product, or WhatsApp. People join whenever it suits them, no scheduling.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
        )
    },
    {
        number: "3",
        title: "Let the interviews run",
        description: "The agent conducts adaptive qualitative conversations, asking follow-ups that uncover motivations, not just answers.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <path d="M8 9h8" />
                <path d="M8 13h6" />
            </svg>
        )
    },
    {
        number: "4",
        title: "View results instantly",
        description: "Recordings and transcripts appear in your dashboard as soon as a conversation ends.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
            </svg>
        )
    },
    {
        number: "5",
        title: "Get evidence-backed insights",
        description: "Within days, themes and insights are synthesized, each one linked directly to the original quote or audio moment.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        )
    }
];

export default function HowItWorks() {
    return (
        <div className={styles.sectionWrapper}>
            <section id="how-it-works" className={styles.section}>
                <FadeIn>
                    <div className={styles.header}>
                        <h2 className={styles.heading}>How it works</h2>
                        <p className={styles.subheading}>
                            A clear, lightweight workflow that turns your product questions into real user conversations, and traceable insights.
                        </p>
                    </div>
                </FadeIn>

                <div className={styles.stepsContainer}>
                    {/* Connecting line background */}
                    <div className={styles.connectingLine} />

                    <div className={styles.steps}>
                        {steps.map((step, index) => (
                            <FadeIn key={index} delay={100 * (index + 1)} className={styles.stepWrapper}>
                                <div className={styles.step}>
                                    <div className={styles.iconContainer}>
                                        <div className={styles.iconCircle}>
                                            {step.icon}
                                        </div>
                                        <div className={styles.stepNumber}>{step.number}</div>
                                    </div>
                                    <div className={styles.content}>
                                        <h3 className={styles.title}>{step.title}</h3>
                                        <p className={styles.description}>{step.description}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>

            </section>
        </div>
    );
}
