import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const categories = ['All', 'NLP', 'Machine Learning', 'Data Science', 'Computer Vision']

const projects = [
    {
        id: 1,
        title: 'Sentiment Analysis – Social Media',
        category: 'NLP',
        icon: '💬',
        color: '#00f5ff',
        description: 'Model analisis sentimen berbahasa Indonesia menggunakan IndoBERT fine-tuned pada dataset Twitter. Mengklasifikasikan tweet menjadi positif, negatif, dan netral dengan akurasi 89%.',
        tech: ['Python', 'Hugging Face', 'IndoBERT', 'PyTorch', 'FastAPI'],
        metrics: { Accuracy: '89%', Dataset: '50K tweets', Model: 'BERT' },
        status: 'Completed',
        github: '#',
    },
    {
        id: 2,
        title: 'Prediksi Performa Akademik',
        category: 'Machine Learning',
        icon: '📊',
        color: '#b400ff',
        description: 'Sistem prediksi nilai mahasiswa menggunakan Random Forest dan Gradient Boosting. Menganalisis faktor-faktor seperti kehadiran, tugas, dan partisipasi untuk mengidentifikasi mahasiswa berisiko.',
        tech: ['Python', 'Scikit-Learn', 'Pandas', 'Matplotlib', 'Streamlit'],
        metrics: { R2: '0.87', MAE: '4.2', Features: '18' },
        status: 'Completed',
        github: '#',
    },
    {
        id: 3,
        title: 'Chatbot Customer Service',
        category: 'NLP',
        icon: '🤖',
        color: '#00ff88',
        description: 'Chatbot berbasis NLP untuk layanan pelanggan menggunakan intent classification dan entity recognition. Dibangun dengan arsitektur encoder-decoder dan mendukung bahasa Indonesia.',
        tech: ['Python', 'NLTK', 'TensorFlow', 'Flask', 'React'],
        metrics: { Intent_Acc: '93%', Response: '<200ms', Intents: '42' },
        status: 'In Progress',
        github: '#',
    },
    {
        id: 4,
        title: 'Klasifikasi Penyakit Tanaman',
        category: 'Computer Vision',
        icon: '🌿',
        color: '#ff0080',
        description: 'Model CNN untuk mengklasifikasikan penyakit daun tanaman dari citra. Menggunakan transfer learning ResNet50 dengan augmentasi data untuk menangani ketidakseimbangan kelas.',
        tech: ['Python', 'TensorFlow', 'OpenCV', 'Keras', 'NumPy'],
        metrics: { Accuracy: '94%', Classes: '15', Images: '20K' },
        status: 'Completed',
        github: '#',
    },
    {
        id: 5,
        title: 'EDA – Data Kemiskinan Indonesia',
        category: 'Data Science',
        icon: '🗺️',
        color: '#ffcc00',
        description: 'Eksplorasi data komprehensif tentang distribusi kemiskinan di Indonesia menggunakan data BPS. Visualisasi choropleth, korelasi antar variabel ekonomi, dan clustering provinsi.',
        tech: ['Python', 'Pandas', 'Plotly', 'Folium', 'Seaborn'],
        metrics: { Provinces: '34', Variables: '25', Period: '5 Years' },
        status: 'Completed',
        github: '#',
    },
    {
        id: 6,
        title: 'Named Entity Recognition – Hukum',
        category: 'NLP',
        icon: '⚖️',
        color: '#00f5ff',
        description: 'Sistem NER untuk dokumen hukum Indonesia menggunakan BiLSTM-CRF. Mengekstrak entitas seperti nama, tanggal, lembaga hukum, dan pasal dari dokumen perundang-undangan.',
        tech: ['Python', 'SpaCy', 'BiLSTM', 'CRF', 'Hugging Face'],
        metrics: { F1: '88%', Entities: '8 types', Docs: '2K' },
        status: 'Completed',
        github: '#',
    },
]

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.07, duration: 0.6, ease: 'easeOut' }
    }),
}

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState('All')

    const filtered = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory)

    return (
        <section id="projects" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
            <div style={{ position: 'absolute', top: '50%', right: '-150px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                {/* Header */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <p style={{ fontFamily: 'Space Mono, monospace', color: '#00f5ff', fontSize: '12px', letterSpacing: '4px', marginBottom: '12px' }}>// 004</p>
                    <h2 className="section-title gradient-text">Projects</h2>
                    <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, #00f5ff, #b400ff)', margin: '16px auto 0', boxShadow: '0 0 10px rgba(0,245,255,0.5)' }} />
                </motion.div>

                {/* Filter tabs */}
                <motion.div
                    initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                    custom={1}
                    style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}
                >
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                background: activeCategory === cat ? 'rgba(0,245,255,0.15)' : 'rgba(255,255,255,0.03)',
                                border: `1px solid ${activeCategory === cat ? 'rgba(0,245,255,0.6)' : 'rgba(255,255,255,0.08)'}`,
                                color: activeCategory === cat ? '#00f5ff' : 'rgba(226,232,240,0.5)',
                                padding: '8px 20px',
                                borderRadius: '999px',
                                cursor: 'pointer',
                                fontFamily: 'Orbitron, monospace',
                                fontSize: '11px',
                                letterSpacing: '1px',
                                transition: 'all 0.3s ease',
                                boxShadow: activeCategory === cat ? '0 0 15px rgba(0,245,255,0.2)' : 'none',
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Projects grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                    <AnimatePresence>
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: i * 0.05 }}
                                whileHover={{ y: -8 }}
                                className="glass-card"
                                style={{
                                    padding: '28px',
                                    borderColor: `${project.color}18`,
                                    cursor: 'pointer',
                                    position: 'relative', overflow: 'hidden',
                                    transition: 'border-color 0.3s, box-shadow 0.3s',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.borderColor = `${project.color}50`
                                    e.currentTarget.style.boxShadow = `0 0 30px ${project.color}15`
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = `${project.color}18`
                                    e.currentTarget.style.boxShadow = 'none'
                                }}
                            >
                                {/* Gradient corner */}
                                <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: `radial-gradient(circle at top right, ${project.color}12, transparent 70%)`, pointerEvents: 'none' }} />

                                {/* Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                    <div style={{
                                        width: '48px', height: '48px', borderRadius: '12px',
                                        background: `${project.color}12`,
                                        border: `1px solid ${project.color}30`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '24px',
                                    }}>
                                        {project.icon}
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <span style={{
                                            fontSize: '10px', padding: '3px 10px', borderRadius: '999px',
                                            fontFamily: 'Space Mono, monospace',
                                            background: project.status === 'Completed' ? 'rgba(0,255,136,0.1)' : 'rgba(255,204,0,0.1)',
                                            border: `1px solid ${project.status === 'Completed' ? 'rgba(0,255,136,0.3)' : 'rgba(255,204,0,0.3)'}`,
                                            color: project.status === 'Completed' ? '#00ff88' : '#ffcc00',
                                        }}>
                                            {project.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Category & Title */}
                                <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: project.color, letterSpacing: '2px', marginBottom: '8px' }}>{project.category}</div>
                                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem', color: '#e2e8f0', marginBottom: '12px', lineHeight: 1.3 }}>{project.title}</h3>
                                <p style={{ color: 'rgba(226,232,240,0.6)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '20px' }}>{project.description}</p>

                                {/* Metrics */}
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                                    {Object.entries(project.metrics).map(([k, v]) => (
                                        <div key={k} style={{
                                            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                                            borderRadius: '8px', padding: '6px 12px', textAlign: 'center',
                                        }}>
                                            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '13px', color: project.color, fontWeight: 700 }}>{v}</div>
                                            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', color: 'rgba(226,232,240,0.4)', letterSpacing: '1px' }}>{k.replace('_', ' ')}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Tech stack */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                    {project.tech.map(t => (
                                        <span key={t} style={{
                                            background: `${project.color}08`, border: `1px solid ${project.color}20`,
                                            color: `${project.color}cc`, padding: '3px 10px',
                                            borderRadius: '999px', fontSize: '10px', fontFamily: 'Space Mono, monospace',
                                        }}>{t}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}

export default Projects
