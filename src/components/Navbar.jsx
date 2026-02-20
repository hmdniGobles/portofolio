import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [active, setActive] = useState('')

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                background: scrolled ? 'rgba(3, 7, 18, 0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(0,245,255,0.10)' : 'none',
                boxShadow: scrolled ? '0 4px 30px rgba(0,245,255,0.05)' : 'none',
                transition: 'all 0.4s ease',
                padding: '16px 0',
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* Logo */}
                <motion.a
                    href="#"
                    whileHover={{ scale: 1.05 }}
                    style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <div style={{
                        width: '36px', height: '36px', borderRadius: '8px',
                        background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(180,0,255,0.2))',
                        border: '1px solid rgba(0,245,255,0.4)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 15px rgba(0,245,255,0.2)',
                    }}>
                        <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#00f5ff', fontWeight: 700, fontSize: '14px' }}>IF</span>
                    </div>
                    <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#00f5ff', fontWeight: 600, fontSize: '16px', letterSpacing: '2px' }}>
                        PORTOFOLIO
                    </span>
                </motion.a>

                {/* Desktop links */}
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="hidden-mobile">
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.href}
                            href={link.href}
                            whileHover={{ y: -2 }}
                            onClick={() => setActive(link.href)}
                            style={{
                                textDecoration: 'none',
                                fontFamily: 'Orbitron, sans-serif',
                                fontSize: '12px',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                color: active === link.href ? '#00f5ff' : 'rgba(226,232,240,0.7)',
                                transition: 'color 0.3s',
                                position: 'relative',
                            }}
                        >
                            {link.label}
                            {active === link.href && (
                                <motion.div
                                    layoutId="nav-indicator"
                                    style={{
                                        position: 'absolute', bottom: '-4px', left: 0, right: 0,
                                        height: '2px', background: '#00f5ff',
                                        boxShadow: '0 0 8px #00f5ff',
                                        borderRadius: '1px',
                                    }}
                                />
                            )}
                        </motion.a>
                    ))}
                </div>

                {/* Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="show-mobile"
                    style={{
                        background: 'none', border: '1px solid rgba(0,245,255,0.3)',
                        borderRadius: '6px', padding: '8px', cursor: 'pointer',
                        color: '#00f5ff', display: 'none',
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {menuOpen ? (
                            <path d="M18 6L6 18M6 6l12 12" />
                        ) : (
                            <path d="M3 12h18M3 6h18M3 18h18" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            background: 'rgba(3,7,18,0.95)',
                            borderTop: '1px solid rgba(0,245,255,0.1)',
                            padding: '16px 24px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                        }}
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                style={{
                                    textDecoration: 'none',
                                    fontFamily: 'Orbitron, sans-serif',
                                    fontSize: '12px',
                                    letterSpacing: '2px',
                                    textTransform: 'uppercase',
                                    color: '#00f5ff',
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
        </motion.nav>
    )
}

export default Navbar
