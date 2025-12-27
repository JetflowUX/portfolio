import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import './Projects.css';

interface Project {
    id: number;
    title: string;
    category: string;
    description: string;
    tags: string[];
    gradient: string;
    icon: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: 'AI-Powered Refugee Support Platform',
        category: 'AI • Social Impact',
        description: 'Intelligent platform connecting refugees with resources, services, and support networks using AI-driven matching algorithms.',
        tags: ['UX Design', 'AI/ML', 'Social Good'],
        gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)',
        icon: '🤝'
    },
    {
        id: 2,
        title: 'AI-Enhanced Mathematics Education',
        category: 'EdTech • Research',
        description: 'Research project exploring AI-powered adaptive learning systems for mathematics education in Nigerian secondary schools.',
        tags: ['Research', 'EdTech', 'AI'],
        gradient: 'linear-gradient(135deg, #a855f7, #06b6d4)',
        icon: '📊'
    },
    {
        id: 3,
        title: 'GigsGig Campus Exchange',
        category: 'Mobile • Marketplace',
        description: 'Campus service exchange application enabling students to offer and request services within their university community.',
        tags: ['Mobile Design', 'UX/UI', 'Marketplace'],
        gradient: 'linear-gradient(135deg, #06b6d4, #10b981)',
        icon: '🎓'
    },
    {
        id: 4,
        title: 'Speed Math Battle',
        category: 'Gaming • Education',
        description: 'Competitive mobile game making mathematics fun through real-time multiplayer battles and adaptive difficulty.',
        tags: ['Game Design', 'Mobile', 'EdTech'],
        gradient: 'linear-gradient(135deg, #10b981, #7c3aed)',
        icon: '⚡'
    },
    {
        id: 5,
        title: 'Cardano Education Initiative',
        category: 'Web3 • Blockchain',
        description: 'Educational platform and resources for teaching blockchain concepts and Cardano ecosystem to African developers.',
        tags: ['Web3', 'Education', 'Blockchain'],
        gradient: 'linear-gradient(135deg, #7c3aed, #00d4ff)',
        icon: '⛓️'
    }
];

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="projects-header"
                >
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        Building intelligent systems at the frontier of technology
                    </p>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="project-card glass"
                            onMouseEnter={() => setHoveredId(project.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            style={{
                                transform: hoveredId === project.id ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
                            }}
                        >
                            <div
                                className="project-glow"
                                style={{
                                    background: project.gradient,
                                    opacity: hoveredId === project.id ? 0.2 : 0
                                }}
                            ></div>

                            <div className="project-icon" style={{ background: project.gradient }}>
                                <span>{project.icon}</span>
                            </div>

                            <div className="project-content">
                                <span className="project-category">{project.category}</span>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-tags">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <motion.div
                                className="project-arrow"
                                animate={{ x: hoveredId === project.id ? 5 : 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                →
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
