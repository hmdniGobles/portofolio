import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const experiences = [
    {
        id: 1,
        role: 'Sekretaris',
        org: 'HIMATIKA SAINS',
        period: '2023 – Sekarang',
        type: 'Organisasi',
        color: '#00f5ff',
        icon: '📋',
        description: 'Bertanggung jawab atas administrasi dan koordinasi himpunan mahasiswa matematika. Mengelola dokumentasi kegiatan, korespondensi resmi, dan memfasilitasi komunikasi antar divisi untuk memastikan operasional organisasi berjalan lancar.',
        achievements: [
            'Menyusun dan mengelola sistem arsip digital organisasi',
            'Mengkoordinasi 10+ kegiatan akademik dan non-akademik',
            'Menyusun laporan pertanggungjawaban semester',
            'Membangun SOP administrasi organisasi baru',
        ],
        tags: ['Leadership', 'Administration', 'Communication', 'Organization'],
    },
    {
        id: 2,
        role: 'PIC Program',
        org: 'GenBI Goes To School',
        period: '2024',
        type: 'Program Sosial',
        color: '#00ff88',
        icon: '🏫',
        description: 'Sebagai Person In Charge (PIC) program GenBI Goes To School, saya memimpin perancangan dan pelaksanaan program edukasi keuangan dan beasiswa Bank Indonesia untuk siswa SMA. Program ini bertujuan menginspirasi generasi muda untuk berprestasi.',
        achievements: [
            'Memimpin tim 15+ anggota dalam pelaksanaan program',
            'Menjangkau 100+ siswa SMA di Bandung',
            'Merancang kurikulum edukasi keuangan dasar',
            'Mengelola logistik dan koordinasi dengan sekolah mitra',
        ],
        tags: ['Project Management', 'Public Speaking', 'Social Impact', 'Education'],
    },
]

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.1, duration: 0.7, ease: 'easeOut' }
    }),
}

const Experience = () => {
    const [selected, setSelected] = useState(1)
    const current = experiences.find(e => e.id === selected)

    return (
        <section id="experience" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
            {/* BG accent */}
            <div style={{
                position: 'absolute', top: '50%', left: '-200px', width: '500px', height: '500px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(180,0,255,0.05) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                {/* Header */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <p style={{ fontFamily: 'Space Mono, monospace', color: '#00f5ff', fontSize: '12px', letterSpacing: '4px', marginBottom: '12px' }}>// 002</p>
                    <h2 className="section-title gradient-text">Experience</h2>
                    <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, #00f5ff, #b400ff)', margin: '16px auto 0', boxShadow: '0 0 10px rgba(0,245,255,0.5)' }} />
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                    {/* Tabs */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {experiences.map((exp, i) => (
                            <motion.button
                                key={exp.id}
                                custom={i}
                                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                                onClick={() => setSelected(exp.id)}
                                whileHover={{ x: 4 }}
                                style={{
                                    background: selected === exp.id
                                        ? `linear-gradient(135deg, ${exp.color}15, ${exp.color}05)`
                                        : 'rgba(255,255,255,0.02)',
                                    border: `1px solid ${selected === exp.id ? exp.color + '60' : 'rgba(255,255,255,0.06)'}`,
                                    borderRadius: '12px',
                                    padding: '20px',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    transition: 'all 0.3s ease',
                                    boxShadow: selected === exp.id ? `0 0 20px ${exp.color}20` : 'none',
                                }}
                            >
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                    <span style={{ fontSize: '24px' }}>{exp.icon}</span>
                                    <div>
                                        <div style={{
                                            fontFamily: 'Orbitron, sans-serif', fontWeight: 600, fontSize: '13px',
                                            color: selected === exp.id ? exp.color : '#e2e8f0',
                                            marginBottom: '4px',
                                            transition: 'color 0.3s',
                                        }}>{exp.role}</div>
                                        <div style={{ color: 'rgba(226,232,240,0.5)', fontSize: '12px', fontFamily: 'Space Mono, monospace' }}>{exp.org}</div>
                                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                                            <span style={{
                                                background: `${exp.color}18`, border: `1px solid ${exp.color}40`,
                                                color: exp.color, padding: '2px 10px', borderRadius: '999px', fontSize: '10px',
                                                fontFamily: 'Space Mono, monospace',
                                            }}>{exp.period}</span>
                                            <span style={{
                                                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                                                color: 'rgba(226,232,240,0.4)', padding: '2px 10px', borderRadius: '999px', fontSize: '10px',
                                                fontFamily: 'Space Mono, monospace',
                                            }}>{exp.type}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </div>

                    {/* Detail panel */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4 }}
                            className="glass-card"
                            style={{
                                padding: '32px',
                                borderColor: `${current.color}30`,
                                boxShadow: `0 0 30px ${current.color}10`,
                                position: 'relative', overflow: 'hidden',
                            }}
                        >
                            {/* Floating glow orb */}
                            <div style={{
                                position: 'absolute', top: '-50px', right: '-50px',
                                width: '150px', height: '150px', borderRadius: '50%',
                                background: `radial-gradient(circle, ${current.color}20, transparent 70%)`,
                                pointerEvents: 'none',
                            }} />

                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
                                <div style={{
                                    width: '52px', height: '52px', borderRadius: '12px',
                                    background: `${current.color}15`,
                                    border: `1px solid ${current.color}40`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '28px',
                                    boxShadow: `0 0 15px ${current.color}20`,
                                }}>
                                    {current.icon}
                                </div>
                                <div>
                                    <h3 style={{ fontFamily: 'Orbitron, sans-serif', color: current.color, fontSize: '1.1rem', marginBottom: '4px' }}>{current.role}</h3>
                                    <p style={{ color: 'rgba(226,232,240,0.6)', fontFamily: 'Space Mono, monospace', fontSize: '12px' }}>{current.org} · {current.period}</p>
                                </div>
                            </div>

                            <p style={{ color: 'rgba(226,232,240,0.75)', lineHeight: 1.8, marginBottom: '24px', fontSize: '0.9rem' }}>
                                {current.description}
                            </p>

                            <h4 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', letterSpacing: '3px', color: current.color, marginBottom: '12px' }}>KEY ACHIEVEMENTS</h4>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                                {current.achievements.map((ach, i) => (
                                    <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'rgba(226,232,240,0.75)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                                        <span style={{ color: current.color, marginTop: '2px', flexShrink: 0 }}>▸</span>
                                        {ach}
                                    </li>
                                ))}
                            </ul>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {current.tags.map(tag => (
                                    <span key={tag} style={{
                                        background: `${current.color}12`,
                                        border: `1px solid ${current.color}30`,
                                        color: current.color,
                                        padding: '4px 12px',
                                        borderRadius: '999px',
                                        fontSize: '11px',
                                        fontFamily: 'Space Mono, monospace',
                                    }}>{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}

export default Experience
