import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const highlights = [
    {
        icon: '🎨',
        title: 'UX Designer',
        description: '3+ years crafting intuitive digital experiences',
        gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)'
    },
    {
        icon: '📐',
        title: 'Mathematics Education',
        description: 'Teaching SS2 Mathematics & educational innovation',
        gradient: 'linear-gradient(135deg, #a855f7, #06b6d4)'
    },
    {
        icon: '🤖',
        title: 'AI & EdTech',
        description: 'Building intelligent systems for social impact',
        gradient: 'linear-gradient(135deg, #06b6d4, #10b981)'
    },
    {
        icon: '⛓️',
        title: 'Web3 & Blockchain',
        description: 'Cardano education & decentralized products',
        gradient: 'linear-gradient(135deg, #10b981, #7c3aed)'
    }
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="about-header"
                >
                    <h2 className="section-title">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="section-subtitle">
                        Bridging mathematics, design, and emerging technologies
                    </p>
                </motion.div>

                <div className="highlights-grid">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50, rotateX: -15 }}
                            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="highlight-card glass glow-hover"
                            style={{
                                background: `linear-gradient(135deg, rgba(15, 15, 25, 0.8), rgba(15, 15, 25, 0.4))`
                            }}
                        >
                            <div className="card-glow" style={{ background: item.gradient }}></div>
                            <div className="icon-wrapper">
                                <span className="icon">{item.icon}</span>
                            </div>
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-description">{item.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="about-bio glass"
                >
                    <p>
                        I'm a <strong>final-year Mathematics Education student</strong> and{' '}
                        <strong>professional UX designer</strong> based in Nigeria, passionate about
                        creating intelligent digital experiences that solve real-world problems.
                    </p>
                    <p>
                        My work sits at the intersection of <span className="gradient-text">design thinking</span>,{' '}
                        <span className="gradient-text">artificial intelligence</span>, and{' '}
                        <span className="gradient-text">blockchain technology</span>. I believe in building
                        products that are not just functional, but transformative.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
