import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Journey', href: '#timeline' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
    };

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="container">
                <div className="navbar-content">
                    <a href="#" className="logo gradient-text">
                        Portfolio
                    </a>

                    {/* Desktop Menu */}
                    <ul className="nav-menu desktop-menu">
                        {navItems.map((item, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                            >
                                <a
                                    href={item.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(item.href);
                                    }}
                                    className="nav-link"
                                >
                                    {item.name}
                                </a>
                            </motion.li>
                        ))}
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={mobileMenuOpen ? 'open' : ''}></span>
                        <span className={mobileMenuOpen ? 'open' : ''}></span>
                        <span className={mobileMenuOpen ? 'open' : ''}></span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <motion.div
                className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}
                initial={false}
                animate={{ height: mobileMenuOpen ? 'auto' : 0 }}
                transition={{ duration: 0.3 }}
            >
                <ul className="mobile-nav-list">
                    {navItems.map((item, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={mobileMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                        >
                            <a
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className="mobile-nav-link"
                            >
                                {item.name}
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </motion.nav>
    );
}
