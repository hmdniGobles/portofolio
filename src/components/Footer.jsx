import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
    return (
        <footer style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(0,245,255,0.08)', padding: '40px 24px' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                {/* Logo */}
                <motion.div whileHover={{ scale: 1.05 }} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '36px', height: '36px', borderRadius: '8px',
                        background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(180,0,255,0.2))',
                        border: '1px solid rgba(0,245,255,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#00f5ff', fontWeight: 700, fontSize: '14px' }}>IF</span>
                    </div>
                    <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#00f5ff', fontSize: '14px', letterSpacing: '3px', fontWeight: 600 }}>IFAN HAMDANI</span>
                </motion.div>

                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: 'rgba(226,232,240,0.3)', letterSpacing: '2px', textAlign: 'center' }}>
                    MAHASISWA MATEMATIKA · AI & NLP ENTHUSIAST · UIN SGD BANDUNG
                </p>

                <div style={{ width: '100px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.3), transparent)' }} />

                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: 'rgba(226,232,240,0.2)', letterSpacing: '1px' }}>
                    © 2025 Ifan Hamdani · Built with React + Framer Motion
                </p>
            </div>
        </footer>
    )
}

export default Footer
