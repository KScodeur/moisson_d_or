import { useEffect, useState } from 'react'
import heroImage from '../assets/img_1.jpeg'

const stats = [
    { target: 10, suffix: '+', label: 'Années d’expérience' },
    { target: 1200, suffix: '+', label: 'Élèves accompagnés' },
    { target: 15, suffix: '', label: 'Activités pédagogiques' },
]

export function Hero() {
    const [countValues, setCountValues] = useState<string[]>(() => stats.map(() => '0'))
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)

        let frameId = 0
        const duration = 1400
        const startTime = performance.now()

        const animate = (time: number) => {
            const progress = Math.min(1, (time - startTime) / duration)
            const nextValues = stats.map((stat) => {
                const current = Math.floor(stat.target * progress)
                const formatted = current.toLocaleString('fr-FR')
                return `${formatted}${stat.suffix}`
            })

            setCountValues(nextValues)

            if (progress < 1) {
                frameId = requestAnimationFrame(animate)
            }
        }

        frameId = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(frameId)
    }, [])

    return (
        <section className={`hero ${mounted ? 'hero-animate' : 'hero-init'}`} id="hero">
            <div className="hero-bg-pattern" />
            <div className="hero-decor-line" />
            <div className="hero-left">
                <span className="hero-eyebrow">Éducation spécialisée</span>
                <h1>
                    Ensemble vers une <em>réussite</em> durable
                </h1>
                <p className="hero-sub">
                    Le Groupe Scolaire La Moisson d'Or propose un enseignement chaleureux,
                    moderne et centré sur le potentiel de chaque élève.
                </p>
                <div className="hero-actions">
                    <a className="btn-primary" href="#apropos">Découvrir</a>
                    <a className="btn-secondary" href="#programmes">Nos programmes</a>
                </div>
                <div className="hero-stats">
                    {stats.map((stat, index) => (
                        <div key={stat.label} className="stat-block">
                            <div className="stat-num">{countValues[index]}</div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="hero-right">
                <div className="hero-school-card">
                    <img src={heroImage} alt="Campus de l'école La Moisson d'Or" className="hero-school-img" />
                    <div className="hero-card-info">
                        <span className="hero-card-tag">Établissement privé</span>
                        <span className="hero-badge">Ouvert toute l'année</span>
                    </div>
                    <div className="hero-floating-pill">Soutien, confiance et innovation</div>
                </div>
            </div>
        </section>
    )
}
