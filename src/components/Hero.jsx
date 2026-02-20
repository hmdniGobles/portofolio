import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const floatVariants = {
    animate: {
        y: [-12, 12, -12],
        rotate: [-1, 1, -1],
        transition: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    },
}

const floatOrbit = {
    animate: (i) => ({
        y: [-8 - i * 3, 8 + i * 3, -8 - i * 3],
        x: [-4, 4, -4],
        transition: {
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
        },
    }),
}

const roles = [
    'Mahasiswa Matematika Semester 6',
    'AI & Machine Learning Enthusiast',
    'NLP & Data Science Developer',
    'Python Engineer',
]

const Hero = () => {
    const [roleIndex, setRoleIndex] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [charIndex, setCharIndex] = useState(0)
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        const currentRole = roles[roleIndex]
        let timeout

        if (!deleting && charIndex < currentRole.length) {
            timeout = setTimeout(() => setCharIndex(c => c + 1), 60)
        } else if (!deleting && charIndex === currentRole.length) {
            timeout = setTimeout(() => setDeleting(true), 2000)
        } else if (deleting && charIndex > 0) {
            timeout = setTimeout(() => setCharIndex(c => c - 1), 35)
        } else if (deleting && charIndex === 0) {
            setDeleting(false)
            setRoleIndex(i => (i + 1) % roles.length)
        }
        setDisplayed(currentRole.slice(0, charIndex))
        return () => clearTimeout(timeout)
    }, [charIndex, deleting, roleIndex])

    const orbits = [
        { icon: '🧠', label: 'AI / ML', color: '#00f5ff', size: 44, top: '8%', left: '5%' },
        { icon: '🐍', label: 'Python', color: '#00ff88', size: 40, top: '75%', left: '3%' },
        { icon: '📊', label: 'Data Science', color: '#b400ff', size: 42, top: '15%', right: '4%' },
        { icon: '💬', label: 'NLP', color: '#ff0080', size: 38, top: '70%', right: '5%' },
        { icon: '⚡', label: 'Fast', color: '#ffcc00', size: 36, top: '45%', left: '1%' },
        { icon: '🔬', label: 'Research', color: '#00f5ff', size: 38, top: '48%', right: '2%' },
    ]

    return (
        <section
            id="hero"
            className="grid-bg"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                zIndex: 1,
                padding: '100px 24px 40px',
            }}
        >
            {/* Radial glow blobs */}
            <div style={{
                position: 'absolute', width: '600px', height: '600px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)',
                top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', width: '400px', height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(180,0,255,0.06) 0%, transparent 70%)',
                top: '20%', right: '15%',
                pointerEvents: 'none',
            }} />

            {/* Floating orbit icons */}
            {orbits.map((orb, i) => (
                <motion.div
                    key={i}
                    custom={i}
                    variants={floatOrbit}
                    animate="animate"
                    style={{
                        position: 'absolute',
                        top: orb.top,
                        left: orb.left,
                        right: orb.right,
                        zIndex: 2,
                    }}
                >
                    <div style={{
                        width: `${orb.size}px`, height: `${orb.size}px`,
                        borderRadius: '50%',
                        background: `rgba(${orb.color === '#00f5ff' ? '0,245,255' : orb.color === '#00ff88' ? '0,255,136' : orb.color === '#b400ff' ? '180,0,255' : orb.color === '#ff0080' ? '255,0,128' : '255,204,0'},0.1)`,
                        border: `1px solid ${orb.color}40`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '20px',
                        boxShadow: `0 0 15px ${orb.color}30`,
                        backdropFilter: 'blur(8px)',
                    }}>
                        {orb.icon}
                    </div>
                </motion.div>
            ))}

            <div style={{ maxWidth: '1100px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', zIndex: 3, textAlign: 'center' }}>

                {/* Profile */}
                <motion.div variants={floatVariants} animate="animate" style={{ position: 'relative' }}>
                    {/* Glow rings */}
                    <div style={{
                        position: 'absolute', inset: '-20px',
                        borderRadius: '50%',
                        background: 'conic-gradient(from 0deg, #00f5ff, #b400ff, #00ff88, #00f5ff)',
                        animation: 'spin 6s linear infinite',
                        opacity: 0.4,
                        padding: '2px',
                    }} />
                    <div style={{
                        position: 'absolute', inset: '-8px',
                        borderRadius: '50%',
                        border: '2px solid rgba(0,245,255,0.3)',
                        boxShadow: '0 0 30px rgba(0,245,255,0.2)',
                    }} />
                    <div
                        className="profile-glow"
                        style={{
                            width: '180px', height: '180px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(180,0,255,0.15))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            position: 'relative',
                            border: '3px solid rgba(0,245,255,0.5)',
                        }}
                    >
                        {/* Avatar placeholder */}
                        <div style={{
                            width: '100%', height: '100%',
                            background: 'linear-gradient(135deg, #0a1628, #1a0a2e)',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        }}>
                            <div style={{
                                fontSize: '64px',
                                filter: 'drop-shadow(0 0 12px rgba(0,245,255,0.6))',
                            }}>👨‍💻</div>
                        </div>
                    </div>
                </motion.div>

                {/* Text content */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            background: 'rgba(0,245,255,0.08)',
                            border: '1px solid rgba(0,245,255,0.2)',
                            borderRadius: '999px',
                            padding: '6px 16px',
                            marginBottom: '20px',
                            fontFamily: 'Space Mono, monospace',
                            fontSize: '12px',
                            color: '#00f5ff',
                            letterSpacing: '2px',
                        }}>
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00f5ff', boxShadow: '0 0 8px #00f5ff', display: 'inline-block', animation: 'pulse 2s infinite' }} />
                            AVAILABLE FOR OPPORTUNITIES
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        style={{
                            fontFamily: 'Orbitron, sans-serif',
                            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
                            fontWeight: 800,
                            lineHeight: 1.1,
                            letterSpacing: '-1px',
                            marginBottom: '12px',
                        }}
                    >
                        <span className="gradient-text">IFAN HAMDANI</span>
                    </motion.h1>

                    {/* Typewriter */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        style={{
                            fontFamily: 'Space Mono, monospace',
                            fontSize: 'clamp(0.85rem, 2vw, 1.1rem)',
                            color: '#00f5ff',
                            marginBottom: '24px',
                            minHeight: '1.6em',
                        }}
                    >
                        <span>{'>'} </span>
                        <span>{displayed}</span>
                        <span style={{ borderRight: '2px solid #00f5ff', marginLeft: '2px', animation: 'blink 1s step-end infinite' }} />
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        style={{
                            maxWidth: '600px',
                            margin: '0 auto 36px',
                            color: 'rgba(226,232,240,0.65)',
                            lineHeight: 1.8,
                            fontSize: '1rem',
                        }}
                    >
                        Mahasiswa Matematika semester 6 di <span style={{ color: '#00f5ff' }}>UIN Sunan Gunung Djati Bandung</span> yang berfokus pada pengembangan solusi AI, NLP, dan Data Science berbasis Python. Mengintegrasikan sains eksakta dengan kecerdasan buatan untuk inovasi masa depan.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
                    >
                        <a href="#projects" className="btn-neon" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            Lihat Projects
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </a>
                        <a href="#contact" style={{
                            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '12px 32px',
                            border: '1px solid rgba(226,232,240,0.2)',
                            borderRadius: '4px',
                            color: 'rgba(226,232,240,0.7)',
                            fontFamily: 'Orbitron, sans-serif',
                            fontSize: '14px',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            transition: 'all 0.3s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(226,232,240,0.5)'; e.currentTarget.style.color = '#e2e8f0' }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(226,232,240,0.2)'; e.currentTarget.style.color = 'rgba(226,232,240,0.7)' }}
                        >
                            Hubungi Saya
                        </a>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.5 }}
                >
                    <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '3px', color: '#00f5ff' }}>SCROLL</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" strokeWidth="2">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                </motion.div>
            </div>

            <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes blink { 50% { border-color: transparent; } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
        </section>
    )
}

export default Hero
