import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Contact.css';

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const socialLinks = [
        {
            name: 'Email',
            icon: '📧',
            handle: 'your.email@example.com',
            link: 'mailto:your.email@example.com',
            gradient: 'linear-gradient(135deg, #00d4ff, #a855f7)'
        },
        {
            name: 'Twitter/X',
            icon: '𝕏',
            handle: '@yourhandle',
            link: 'https://twitter.com/yourhandle',
            gradient: 'linear-gradient(135deg, #a855f7, #06b6d4)'
        },
        {
            name: 'LinkedIn',
            icon: '💼',
            handle: 'Your Name',
            link: 'https://linkedin.com/in/yourprofile',
            gradient: 'linear-gradient(135deg, #06b6d4, #10b981)'
        },
        {
            name: 'Portfolio',
            icon: '🌐',
            handle: 'View Work',
            link: '#',
            gradient: 'linear-gradient(135deg, #10b981, #7c3aed)'
        }
    ];

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="contact-content"
                >
                    <h2 className="contact-title">
                        Let's Build <span className="gradient-text">Intelligent Systems</span>
                        <br />
                        That Matter
                    </h2>

                    <p className="contact-subtitle">
                        Open to collaborations with founders, researchers, and Web3 teams
                        building the future of technology.
                    </p>

                    <div className="social-links">
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-card glass glow-hover"
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                            >
                                <div
                                    className="social-icon"
                                    style={{ background: social.gradient }}
                                >
                                    <span>{social.icon}</span>
                                </div>
                                <div className="social-info">
                                    <div className="social-name">{social.name}</div>
                                    <div className="social-handle">{social.handle}</div>
                                </div>
                                <div className="social-arrow">→</div>
                            </motion.a>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="cta-box glass"
                    >
                        <h3>Ready to collaborate?</h3>
                        <p>
                            Whether you're building the next big AI platform, launching a Web3
                            product, or creating educational technology that scales — let's talk.
                        </p>
                        <button className="btn btn-primary">
                            Get in Touch
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <p className="footer-text">
                            Designed & Built with <span className="gradient-text">passion</span> in Nigeria 🇳🇬
                        </p>
                        <p className="footer-copyright">
                            © 2024 • Crafted at the intersection of UX, AI & Web3
                        </p>
                    </div>
                </div>
            </footer>
        </section>
    );
}
