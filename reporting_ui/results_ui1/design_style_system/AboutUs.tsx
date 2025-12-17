import Link from "next/link";
import FadeIn from "./FadeIn";
import styles from "./AboutUs.module.css";

interface FounderProps {
    name: string;
    initials: string;
    linkedinUrl: string;
    imageSrc?: string;
    imageStyle?: React.CSSProperties;
}

function FounderCard({ name, initials, linkedinUrl, imageSrc, imageStyle }: FounderProps) {
    return (
        <div className={styles.founder}>
            {imageSrc ? (
                <div className={styles.avatarWrapper}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={imageSrc}
                        alt={name}
                        className={styles.avatar}
                        style={imageStyle}
                    />
                </div>
            ) : (
                <div className={styles.avatarPlaceholder}>
                    {initials}
                </div>
            )}
            <div className={styles.founderInfo}>
                <span className={styles.name}>{name}</span>
                <span className={styles.role}>Co-founder</span>
                <Link
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkedin}
                >
                    LinkedIn ↗
                </Link>
            </div>
        </div>
    );
}

export default function AboutUs() {
    return (
        <section id="about" className={styles.section}>
            <FadeIn>
                <div className={styles.header}>
                    <h2 className={styles.heading}>About Us</h2>
                    
                    <div className={styles.content}>
                        <p className={styles.paragraph}>
                            We're designers, researchers, and builders who spent years doing qualitative work the slow way.
                        </p>
                        <p className={styles.paragraph}>
                            We loved the depth, but not the bottlenecks. Scheduling. Moderating. Transcribing. Synthesis. Decks that nobody read.
                        </p>
                        <p className={styles.highlightParagraph}>
                            Unravel exists to remove those bottlenecks and bring teams closer to their users again.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <FadeIn delay={100}>
                <div className={styles.founders}>
                    <FounderCard
                        name="Olivier Lasonder"
                        initials="OL"
                        linkedinUrl="https://www.linkedin.com/in/olivierlasonder/"
                        imageSrc="/Olivier_Lasonder.jpeg"
                        imageStyle={{ transform: 'scale(5)', transformOrigin: '64% 68%' }}
                    />
                    <FounderCard
                        name="Mees van de Burgt"
                        initials="MB"
                        linkedinUrl="https://www.linkedin.com/in/mees-van-de-burgt-998989240/"
                        imageSrc="/mees_vande_burgt.avif"
                        imageStyle={{ objectPosition: 'center 35%', transform: 'scale(1.0)' }}
                    />
                </div>
            </FadeIn>

            <FadeIn delay={200}>
                <div className={styles.contact}>
                    <p className={styles.contactText}>
                        We're currently working closely with a select group of product teams. Want to learn with us?
                    </p>
                <Link href="mailto:info@olivierlasonder.com" className={styles.emailLink}>
                    info@olivierlasonder.com
                </Link>
                </div>
            </FadeIn>
        </section>
    );
}
