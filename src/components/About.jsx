import React from 'react'
import { motion } from 'framer-motion'

const stats = [
    { value: '6th', label: 'Semester' },
    { value: '3+', label: 'Tahun Coding' },
    { value: '10+', label: 'Projects' },
    { value: '3', label: 'Org. Roles' },
]

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' }
    }),
}

const About = () => {
    return (
        <section id="about" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                {/* Section header */}
                <motion.div
                    initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={fadeUp}
                    style={{ textAlign: 'center', marginBottom: '64px' }}
                >
                    <p style={{ fontFamily: 'Space Mono, monospace', color: '#00f5ff', fontSize: '12px', letterSpacing: '4px', marginBottom: '12px' }}>
            // 001
                    </p>
                    <h2 className="section-title gradient-text">About Me</h2>
                    <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, #00f5ff, #b400ff)', margin: '16px auto 0', boxShadow: '0 0 10px rgba(0,245,255,0.5)' }} />
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center' }}>
                    {/* Left block */}
                    <motion.div custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <motion.div
                            animate={{ y: [-8, 8, -8] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="glass-card"
                            style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}
                        >
                            {/* Corner accent */}
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '60px', height: '60px', borderTop: '2px solid #00f5ff', borderLeft: '2px solid #00f5ff', borderRadius: '16px 0 0 0' }} />
                            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '60px', height: '60px', borderBottom: '2px solid #b400ff', borderRight: '2px solid #b400ff', borderRadius: '0 0 16px 0' }} />

                            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎓</div>
                            <h3 style={{ fontFamily: 'Orbitron, sans-serif', color: '#00f5ff', fontSize: '1rem', letterSpacing: '2px', marginBottom: '12px' }}>PENDIDIKAN</h3>
                            <p style={{ fontWeight: 600, color: '#e2e8f0', fontSize: '1.1rem', marginBottom: '8px' }}>Matematika – Sains</p>
                            <p style={{ color: 'rgba(226,232,240,0.6)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '12px' }}>
                                UIN Sunan Gunung Djati Bandung<br />
                                Semester 6 · Tahun 2024/2025
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                                {['Kalkulus', 'Aljabar Linear', 'Statistika', 'Riset Operasi'].map(t => (
                                    <span key={t} className="tag-pill">{t}</span>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right text */}
                    <div>
                        <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                            <p style={{ color: 'rgba(226,232,240,0.75)', lineHeight: 2, fontSize: '1rem', marginBottom: '24px' }}>
                                Saya adalah mahasiswa Matematika semester 6 yang bersemangat menjelajahi persimpangan antara <span style={{ color: '#00f5ff' }}>Matematika murni</span> dan <span style={{ color: '#b400ff' }}>Kecerdasan Buatan</span>. Fokus saya pada AI, NLP, dan Data Science memberi saya kemampuan analitis yang kuat untuk memecahkan masalah kompleks.
                            </p>
                            <p style={{ color: 'rgba(226,232,240,0.75)', lineHeight: 2, fontSize: '1rem', marginBottom: '32px' }}>
                                Selain bidang akademik, saya aktif berkontribusi dalam keorganisasian sebagai <span style={{ color: '#00ff88' }}>Sekretaris HIMATIKA SAINS</span> dan <span style={{ color: '#00ff88' }}>PIC GenBI Goes To School</span>, sekaligus memiliki pengalaman nyata dalam manajemen bisnis.
                            </p>
                        </motion.div>

                        {/* Stats */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    custom={i + 2}
                                    initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                                    whileHover={{ scale: 1.05, y: -4 }}
                                    className="glass-card"
                                    style={{ padding: '20px', textAlign: 'center' }}
                                >
                                    <div style={{
                                        fontFamily: 'Orbitron, sans-serif',
                                        fontSize: '2rem',
                                        fontWeight: 800,
                                        background: 'linear-gradient(135deg, #00f5ff, #b400ff)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}>{stat.value}</div>
                                    <div style={{ color: 'rgba(226,232,240,0.5)', fontSize: '0.75rem', letterSpacing: '2px', fontFamily: 'Orbitron, sans-serif', marginTop: '4px' }}>{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
