import React from 'react'
import { motion } from 'framer-motion'

const skillCategories = [
    {
        title: 'Languages & Core',
        icon: '🐍',
        color: '#00f5ff',
        skills: [
            { name: 'Python', level: 90 },
            { name: 'SQL', level: 78 },
            { name: 'R', level: 65 },
            { name: 'JavaScript', level: 60 },
        ],
    },
    {
        title: 'AI / Machine Learning',
        icon: '🧠',
        color: '#b400ff',
        skills: [
            { name: 'Scikit-Learn', level: 85 },
            { name: 'TensorFlow / Keras', level: 80 },
            { name: 'PyTorch', level: 72 },
            { name: 'Hugging Face', level: 75 },
        ],
    },
    {
        title: 'NLP & Data Science',
        icon: '💬',
        color: '#00ff88',
        skills: [
            { name: 'NLTK / SpaCy', level: 80 },
            { name: 'Transformers / BERT', level: 74 },
            { name: 'Pandas / NumPy', level: 92 },
            { name: 'Matplotlib / Seaborn', level: 85 },
        ],
    },
    {
        title: 'Tools & Platforms',
        icon: '⚙️',
        color: '#ff0080',
        skills: [
            { name: 'Jupyter Notebook', level: 93 },
            { name: 'Git / GitHub', level: 80 },
            { name: 'Google Colab', level: 88 },
            { name: 'VS Code', level: 85 },
        ],
    },
]

const techBadges = [
    'Python', 'TensorFlow', 'PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy',
    'NLTK', 'SpaCy', 'Hugging Face', 'Matplotlib', 'Seaborn', 'SQL',
    'Jupyter', 'Git', 'Google Colab', 'FastAPI', 'Streamlit',
]

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.08, duration: 0.6, ease: 'easeOut' }
    }),
}

const Skills = () => {
    return (
        <section id="skills" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                {/* Header */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <p style={{ fontFamily: 'Space Mono, monospace', color: '#00f5ff', fontSize: '12px', letterSpacing: '4px', marginBottom: '12px' }}>// 003</p>
                    <h2 className="section-title gradient-text">Skills</h2>
                    <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, #00f5ff, #b400ff)', margin: '16px auto 0', boxShadow: '0 0 10px rgba(0,245,255,0.5)' }} />
                </motion.div>

                {/* Skill cards grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '48px' }}>
                    {skillCategories.map((cat, ci) => (
                        <motion.div
                            key={ci}
                            custom={ci}
                            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                            animate={{ y: [-4 - ci * 2, 4 + ci * 2, -4 - ci * 2] }}
                            transition={{ duration: 4 + ci, repeat: Infinity, ease: 'easeInOut' }}
                            className="glass-card glass-card-hover"
                            style={{
                                padding: '28px',
                                borderColor: `${cat.color}20`,
                                position: 'relative', overflow: 'hidden',
                            }}
                        >
                            {/* Top bar */}
                            <div style={{ height: '2px', background: `linear-gradient(90deg, ${cat.color}, transparent)`, marginBottom: '20px', borderRadius: '1px' }} />

                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px' }}>
                                <span style={{ fontSize: '24px' }}>{cat.icon}</span>
                                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', color: cat.color, letterSpacing: '2px', fontWeight: 600 }}>
                                    {cat.title.toUpperCase()}
                                </h3>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {cat.skills.map((skill, si) => (
                                    <div key={si}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                                            <span style={{ color: 'rgba(226,232,240,0.8)', fontSize: '0.875rem' }}>{skill.name}</span>
                                            <span style={{ color: cat.color, fontFamily: 'Space Mono, monospace', fontSize: '12px' }}>{skill.level}%</span>
                                        </div>
                                        <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.2, delay: si * 0.1, ease: 'easeOut' }}
                                                style={{
                                                    height: '100%',
                                                    background: `linear-gradient(90deg, ${cat.color}, ${cat.color}80)`,
                                                    boxShadow: `0 0 10px ${cat.color}60`,
                                                    borderRadius: '999px',
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Tech badge cloud */}
                <motion.div
                    initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                    custom={4}
                    className="glass-card"
                    style={{ padding: '32px', textAlign: 'center' }}
                >
                    <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '12px', letterSpacing: '3px', color: '#00f5ff', marginBottom: '20px' }}>TECH STACK</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                        {techBadges.map((tech, i) => (
                            <motion.span
                                key={i}
                                whileHover={{ scale: 1.1, y: -4 }}
                                style={{
                                    background: 'rgba(0,245,255,0.06)',
                                    border: '1px solid rgba(0,245,255,0.2)',
                                    color: '#00f5ff',
                                    padding: '6px 16px',
                                    borderRadius: '999px',
                                    fontSize: '12px',
                                    fontFamily: 'Space Mono, monospace',
                                    cursor: 'default',
                                    transition: 'all 0.2s ease',
                                    boxShadow: 'none',
                                }}
                                whileFocus={{ boxShadow: '0 0 15px rgba(0,245,255,0.3)' }}
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Skills
