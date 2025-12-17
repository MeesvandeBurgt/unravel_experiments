"use client";
import { useState, useRef, useEffect } from "react";
import FadeIn from "./FadeIn";
import styles from "./CaseStudies.module.css";

type Message = {
    speaker: "Unravel" | "Interviewee";
    text: string;
};

type CaseStudy = {
    id: string;
    title: string;
    context: string;
    logo: string;
    dialogue: Message[];
    audioSrc: string | null;
    analysis: {
        interpretation: string;
        themes: string[];
        stat?: string;
    };
};

const caseStudies: CaseStudy[] = [
    {
        id: "breeze",
        title: "Understanding Why the NYC Market Wasn't Converting",
        context: "Breeze is the fastest-growing dating app in the Netherlands, but its early push into New York City wasn't gaining traction. The team needed to understand why, what was different about dating culture, expectations, and habits in NYC compared to NL.",
        logo: "/BreezeLogo.png",
        dialogue: [
            { speaker: "Unravel", text: "Great. Were there any other topics we didn't cover today that you'd like Breeze to know about your experience?" },
            { speaker: "Interviewee", text: "Let me think about that for a second. This may be... I'm not sure if this goes against Breeze's policy, but I feel like you should be allowed to unmatch someone, I guess. Yes. Because, if someone changes their profile. So when you like them, it was one way and then when you looked at it the next day and it's a bit different and you feel like this wouldn't work, you know, to like X out of that situation." }
        ],
        audioSrc: "/audio/breeze.mp3",
        analysis: {
            interpretation: "The interviewee emphasizes the importance of user autonomy and adaptability. They want reassurance about their ability to manage matches as circumstances change, without being locked in.",
            themes: ["User Autonomy", "Adaptability", "Safety"]
        }
    },
    {
        id: "synergy",
        title: "Understanding What Students Actually Need",
        context: "Synergy Week is an educational program at TU Delft designed to prepare students for real-world collaboration. The team needed to understand what students actually needed, not just academically, but emotionally and professionally, to feel ready for the job market.",
        logo: "/TUDelftSynergyWeek.png",
        dialogue: [
            { speaker: "Unravel", text: "No problem at all. When you think about Synergy Week, what kind of activity around this theme of understanding yourself, your compass, your values, and preferences, would really appeal to you? What would you want to get out of it?" },
            { speaker: "Interviewee", text: "Um... Actually, I don't know." },
            { speaker: "Unravel", text: "That's perfectly okay. Sometimes it's hard to pinpoint exactly what kind of activity would be most beneficial. Could you perhaps describe what you wouldn't want to do? Sometimes knowing what you don't find appealing can help us understand what you might find valuable." },
            { speaker: "Interviewee", text: "Yeah, I guess many more reflections on what my values are, I guess would not be that helpful because I feel like for the, yeah, there are just some aspects about myself that I know." }
        ],
        audioSrc: "/audio/synergy.mp3",
        analysis: {
            interpretation: "The interviewee does not need more reflection about their values; instead, they struggle to understand what their values mean in terms of concrete career implications. Their uncertainty reveals a need to translate personal values into real-world opportunities.",
            themes: ["Translating Values", "Career Implications", "Beyond Reflection"]
        }
    }
];

export default function CaseStudies() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        setIsPlaying(false);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, [currentIndex]);

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? caseStudies.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev === caseStudies.length - 1 ? 0 : prev + 1));
    };

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const currentCase = caseStudies[currentIndex];

    return (
        <section id="past-projects" className={styles.section}>
            <FadeIn>
                {/* Section Header */}
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Past Projects</h2>
                    <div className={styles.projectTabs}>
                        {caseStudies.map((study, idx) => (
                            <button
                                key={study.id}
                                onClick={() => setCurrentIndex(idx)}
                                className={`${styles.projectTab} ${idx === currentIndex ? styles.projectTabActive : ''}`}
                            >
                                {study.id === 'breeze' ? 'Breeze' : 'Synergy Week'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.carouselContainer}>
                    <div className={styles.mainCard}>
                        {/* Logo */}
                        <img 
                            src={currentCase.logo} 
                            alt={`${currentCase.id} logo`}
                            className={`${styles.caseLogo} ${currentCase.id === 'breeze' ? styles.logoBreeze : styles.logoSynergy}`}
                        />
                        
                        {/* Header */}
                        <div className={styles.caseHeader}>
                            <h3 className={styles.caseTitle}>{currentCase.title}</h3>
                            <p className={styles.caseContext}>{currentCase.context}</p>
                        </div>

                        {/* Split Layout */}
                        <div className={styles.splitLayout}>
                            {/* Interview Column */}
                            <div className={styles.interviewColumn}>
                                <div className={styles.columnHeader}>
                                    <span className={styles.columnLabel}>Interview</span>
                                </div>

                                <div className={styles.chatArea}>
                                    {/* Scrollable Chat Messages */}
                                    <div className={styles.chatMessages}>
                                        {currentCase.dialogue.map((message, idx) => (
                                            <div 
                                                key={idx} 
                                                className={message.speaker === "Unravel" ? styles.unravelBubble : styles.intervieweeBubble}
                                            >
                                                <span className={message.speaker === "Unravel" ? styles.unravelLabel : styles.intervieweeLabel}>
                                                    {message.speaker}
                                                </span>
                                                <p className={styles.bubbleText}>{message.text}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Play Button - Filled Dark */}
                                    <div className={styles.playButtonContainer}>
                                        <button
                                            onClick={togglePlay}
                                            className={styles.playButton}
                                            aria-label={isPlaying ? "Pause" : "Play"}
                                        >
                                            {isPlaying ? (
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                    <rect x="6" y="4" width="4" height="16" />
                                                    <rect x="14" y="4" width="4" height="16" />
                                                </svg>
                                            ) : (
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            )}
                                        </button>
                                        {currentCase.audioSrc && (
                                            <audio
                                                ref={audioRef}
                                                src={currentCase.audioSrc}
                                                onEnded={() => setIsPlaying(false)}
                                            />
                                        )}
                                    </div>

                                    {/* Disclaimer */}
                                    <p className={styles.disclaimer}>
                                        Insights are based on real audio conversations; for privacy, audio playback is simulated.
                                    </p>
                                </div>
                            </div>

                            {/* Connection Arrow */}
                            <div className={styles.connectionArrow}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </div>

                            {/* Analysis Column */}
                            <div className={styles.analysisColumn}>
                                <div className={styles.columnHeader}>
                                    <span className={styles.columnLabel}>Analysis</span>
                                </div>
                                <div className={styles.analysisCard}>
                                    <div className={styles.analysisBlock}>
                                        <span className={styles.analysisLabel}>Interpretation</span>
                                        <p className={styles.analysisText}>{currentCase.analysis.interpretation}</p>
                                    </div>

                                    <div className={styles.analysisBlock}>
                                        <span className={styles.analysisLabel}>Themes</span>
                                        <div className={styles.tags}>
                                            {currentCase.analysis.themes.map((theme, idx) => (
                                                <span key={idx} className={styles.tag}>{theme}</span>
                                            ))}
                                        </div>
                                    </div>

                                    {currentCase.analysis.stat && (
                                        <div className={styles.analysisBlock}>
                                            <span className={styles.analysisLabel}>Impact</span>
                                            <p className={styles.statText}>{currentCase.analysis.stat}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className={styles.navigation}>
                        <button onClick={goToPrevious} className={styles.navButton} aria-label="Previous">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>
                        <span className={styles.indicator}>{currentIndex + 1} / {caseStudies.length}</span>
                        <button onClick={goToNext} className={styles.navButton} aria-label="Next">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}
