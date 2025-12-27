import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Timeline.css';

interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    icon: string;
    gradient: string;
}

const events: TimelineEvent[] = [
    {
        year: '2020',
        title: 'Teaching Mathematics',
        description: 'Began teaching SS2 Mathematics, discovering passion for educational innovation and student-centered learning.',
        icon: '📚',
        gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)'
    },
    {
        year: '2021',
        title: 'Transition to UX Design',
        description: 'Pivoted into UX design, combining mathematical thinking with human-centered design principles.',
        icon: '🎨',
        gradient: 'linear-gradient(135deg, #a855f7, #06b6d4)'
    },
    {
        year: '2022',
        title: 'Research & AI Projects',
        description: 'Launched AI-enhanced mathematics education research and refugee support platform initiatives.',
        icon: '🤖',
        gradient: 'linear-gradient(135deg, #06b6d4, #10b981)'
    },
    {
        year: '2023',
        title: 'Web3 & Blockchain',
        description: 'Dove into Web3, focusing on Cardano ecosystem and blockchain education for African developers.',
        icon: '⛓️',
        gradient: 'linear-gradient(135deg, #10b981, #7c3aed)'
    },
    {
        year: '2024',
        title: 'Building the Future',
        description: 'Creating intelligent systems at the intersection of UX, AI, and Web3 for social impact.',
        icon: '🚀',
        gradient: 'linear-gradient(135deg, #7c3aed, #00d4ff)'
    }
];

export default function Timeline() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="timeline" className="timeline-section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="timeline-header"
                >
                    <h2 className="section-title">
                        My <span className="gradient-text">Journey</span>
                    </h2>
                    <p className="section-subtitle">
                        From mathematics education to the frontier of technology
                    </p>
                </motion.div>

                <div className="timeline">
                    <div className="timeline-line"></div>

                    {events.map((event, index) => (
                        <motion.div
                            key={index}
                            className="timeline-item"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className={`timeline-content ${index % 2 === 0 ? 'left' : 'right'}`}>
                                <div className="timeline-card glass glow-hover">
                                    <div
                                        className="timeline-icon"
                                        style={{ background: event.gradient }}
                                    >
                                        <span>{event.icon}</span>
                                    </div>

                                    <div className="timeline-year" style={{ color: '#00d4ff' }}>
                                        {event.year}
                                    </div>

                                    <h3 className="timeline-title">{event.title}</h3>
                                    <p className="timeline-description">{event.description}</p>
                                </div>
                            </div>

                            <motion.div
                                className="timeline-dot"
                                initial={{ scale: 0 }}
                                animate={isInView ? { scale: 1 } : {}}
                                transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                                style={{ background: event.gradient }}
                            >
                                <div className="dot-pulse" style={{ background: event.gradient }}></div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
