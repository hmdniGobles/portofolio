import React, { useState } from 'react'
import { motion } from 'framer-motion'

const socialLinks = [
    { icon: '🔗', label: 'LinkedIn', href: '#', color: '#00f5ff' },
    { icon: '🐙', label: 'GitHub', href: '#', color: '#e2e8f0' },
    { icon: '📧', label: 'Email', href: 'mailto:ifahul@example.com', color: '#00ff88' },
    { icon: '📷', label: 'Instagram', href: '#', color: '#ff0080' },
]

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.1, duration: 0.7, ease: 'easeOut' }
    }),
}

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [status, setStatus] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    const handleSubmit = e => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            setStatus('success')
            setLoading(false)
            setForm({ name: '', email: '', subject: '', message: '' })
        }, 1500)
    }

    return (
        <section id="contact" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
            <div style={{ position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse at center, rgba(0,245,255,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                {/* Header */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <p style={{ fontFamily: 'Space Mono, monospace', color: '#00f5ff', fontSize: '12px', letterSpacing: '4px', marginBottom: '12px' }}>// 005</p>
                    <h2 className="section-title gradient-text">Contact</h2>
                    <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, #00f5ff, #b400ff)', margin: '16px auto 0', boxShadow: '0 0 10px rgba(0,245,255,0.5)' }} />
                    <p style={{ color: 'rgba(226,232,240,0.5)', marginTop: '20px', maxWidth: '500px', margin: '20px auto 0', lineHeight: 1.8 }}>
                        Tertarik untuk berkolaborasi? Mari terhubung dan diskusikan project impianmu.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                    {/* Contact Info */}
                    <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <motion.div
                            animate={{ y: [-6, 6, -6] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="glass-card"
                            style={{ padding: '32px' }}
                        >
                            <h3 style={{ fontFamily: 'Orbitron, sans-serif', color: '#00f5ff', fontSize: '13px', letterSpacing: '3px', marginBottom: '24px' }}>GET IN TOUCH</h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {[
                                    { icon: '📍', label: 'Location', value: 'Bandung, Jawa Barat, Indonesia' },
                                    { icon: '🎓', label: 'University', value: 'UIN Sunan Gunung Djati Bandung' },
                                    { icon: '📚', label: 'Program', value: 'Matematika – Sains, Sem. 6' },
                                    { icon: '💡', label: 'Focus', value: 'AI · NLP · Data Science' },
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                        <span style={{ fontSize: '20px', flexShrink: 0 }}>{item.icon}</span>
                                        <div>
                                            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#00f5ff', letterSpacing: '2px', marginBottom: '4px' }}>{item.label}</div>
                                            <div style={{ color: 'rgba(226,232,240,0.75)', fontSize: '0.875rem' }}>{item.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Social links */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                            {socialLinks.map((s, i) => (
                                <motion.a
                                    key={i}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -4, scale: 1.03 }}
                                    className="glass-card"
                                    style={{
                                        padding: '16px',
                                        display: 'flex', alignItems: 'center', gap: '10px',
                                        textDecoration: 'none',
                                        border: `1px solid ${s.color}20`,
                                        transition: 'all 0.3s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = `${s.color}60`; e.currentTarget.style.boxShadow = `0 0 20px ${s.color}15` }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = `${s.color}20`; e.currentTarget.style.boxShadow = 'none' }}
                                >
                                    <span style={{ fontSize: '20px' }}>{s.icon}</span>
                                    <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: s.color }}>{s.label}</span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <h3 style={{ fontFamily: 'Orbitron, sans-serif', color: '#00f5ff', fontSize: '13px', letterSpacing: '3px', marginBottom: '8px' }}>KIRIM PESAN</h3>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div>
                                    <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'rgba(226,232,240,0.4)', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>NAMA</label>
                                    <input
                                        name="name" value={form.name} onChange={handleChange} required
                                        placeholder="Nama kamu"
                                        className="neon-input"
                                        style={{ fontSize: '14px' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'rgba(226,232,240,0.4)', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>EMAIL</label>
                                    <input
                                        name="email" type="email" value={form.email} onChange={handleChange} required
                                        placeholder="email@domain.com"
                                        className="neon-input"
                                        style={{ fontSize: '14px' }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'rgba(226,232,240,0.4)', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>SUBJECT</label>
                                <input
                                    name="subject" value={form.subject} onChange={handleChange} required
                                    placeholder="Topik pesan..."
                                    className="neon-input"
                                    style={{ fontSize: '14px' }}
                                />
                            </div>

                            <div>
                                <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'rgba(226,232,240,0.4)', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>PESAN</label>
                                <textarea
                                    name="message" value={form.message} onChange={handleChange} required
                                    placeholder="Ceritakan project atau ide yang ingin kamu diskusikan..."
                                    className="neon-input"
                                    rows={5}
                                    style={{ resize: 'vertical', fontSize: '14px' }}
                                />
                            </div>

                            <motion.button
                                type="submit"
                                whileTap={{ scale: 0.98 }}
                                disabled={loading}
                                className="btn-neon"
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}
                            >
                                {loading ? (
                                    <>
                                        <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⟳</span>
                                        MENGIRIM...
                                    </>
                                ) : (
                                    <>
                                        KIRIM PESAN
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2L15 22 11 13 2 9 22 2z" /></svg>
                                    </>
                                )}
                            </motion.button>

                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    style={{
                                        background: 'rgba(0,255,136,0.08)',
                                        border: '1px solid rgba(0,255,136,0.3)',
                                        borderRadius: '8px', padding: '12px 16px',
                                        color: '#00ff88',
                                        fontFamily: 'Space Mono, monospace',
                                        fontSize: '12px',
                                        textAlign: 'center',
                                    }}
                                >
                                    ✓ Pesan berhasil dikirim! Saya akan segera menghubungi kamu.
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
