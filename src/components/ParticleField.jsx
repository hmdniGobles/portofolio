import React, { useEffect, useRef } from 'react'

const ParticleField = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animFrameId
        let particles = []

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        class Particle {
            constructor() {
                this.reset()
            }
            reset() {
                this.x = Math.random() * canvas.width
                this.y = Math.random() * canvas.height
                this.size = Math.random() * 1.5 + 0.3
                this.speedX = (Math.random() - 0.5) * 0.3
                this.speedY = (Math.random() - 0.5) * 0.3
                this.opacity = Math.random() * 0.6 + 0.1
                this.color = Math.random() > 0.5 ? '0, 245, 255' : '180, 0, 255'
                this.twinkleSpeed = Math.random() * 0.02 + 0.005
                this.twinkleDir = Math.random() > 0.5 ? 1 : -1
            }
            update() {
                this.x += this.speedX
                this.y += this.speedY
                this.opacity += this.twinkleSpeed * this.twinkleDir
                if (this.opacity >= 0.8 || this.opacity <= 0.05) this.twinkleDir *= -1
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
            }
            draw() {
                ctx.save()
                ctx.globalAlpha = this.opacity
                ctx.shadowBlur = 6
                ctx.shadowColor = `rgb(${this.color})`
                ctx.fillStyle = `rgb(${this.color})`
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                ctx.fill()
                ctx.restore()
            }
        }

        for (let i = 0; i < 120; i++) particles.push(new Particle())

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            particles.forEach(p => { p.update(); p.draw() })
            animFrameId = requestAnimationFrame(animate)
        }
        animate()

        return () => {
            cancelAnimationFrame(animFrameId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 0,
                pointerEvents: 'none',
            }}
        />
    )
}

export default ParticleField
