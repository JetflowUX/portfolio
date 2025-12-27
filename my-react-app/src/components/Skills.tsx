import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Skills.css';

interface Skill {
    name: string;
    icon: string;
    category: string;
}

const skills: Skill[] = [
    { name: 'Figma', icon: '🎨', category: 'Design' },
    { name: 'User Research', icon: '🔍', category: 'Design' },
    { name: 'Prototyping', icon: '📱', category: 'Design' },
    { name: 'Three.js', icon: '🎲', category: 'Development' },
    { name: 'React', icon: '⚛️', category: 'Development' },
    { name: 'AI Systems', icon: '🤖', category: 'Technology' },
    { name: 'Web3', icon: '⛓️', category: 'Technology' },
    { name: 'Blockchain', icon: '🔐', category: 'Technology' },
];

export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="skills-header"
                >
                    <h2 className="section-title">
                        Skills & <span className="gradient-text">Tools</span>
                    </h2>
                    <p className="section-subtitle">
                        Multidisciplinary expertise across design, development, and emerging tech
                    </p>
                </motion.div>

                <div className="skills-orbit">
                    <motion.div
                        className="orbit-center glass"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="center-icon gradient-text">✨</div>
                        <p className="center-text">Core Skills</p>
                    </motion.div>

                    {skills.map((skill, index) => {
                        const angle = (index / skills.length) * 2 * Math.PI;
                        const radius = 250;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;

                        return (
                            <motion.div
                                key={index}
                                className="skill-node glass glow-hover"
                                initial={{
                                    opacity: 0,
                                    scale: 0,
                                    x: 0,
                                    y: 0
                                }}
                                animate={isInView ? {
                                    opacity: 1,
                                    scale: 1,
                                    x: x,
                                    y: y
                                } : {}}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.4 + index * 0.1,
                                    type: "spring",
                                    stiffness: 100
                                }}
                            >
                                <div className="skill-icon">{skill.icon}</div>
                                <div className="skill-name">{skill.name}</div>
                                <div className="skill-category">{skill.category}</div>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="skills-categories"
                >
                    <div className="category-card glass">
                        <h3>Design</h3>
                        <p>UX/UI Design, User Research, Prototyping, Design Systems</p>
                    </div>
                    <div className="category-card glass">
                        <h3>Development</h3>
                        <p>React, Three.js, Frontend Development, Web Technologies</p>
                    </div>
                    <div className="category-card glass">
                        <h3>Emerging Tech</h3>
                        <p>AI/ML Systems, Web3, Blockchain, Cardano Ecosystem</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
