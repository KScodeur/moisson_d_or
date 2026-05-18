import heroImage from '../assets/img_1.jpeg'

const stats = [
    { value: '28+', label: 'Années d’expérience' },
    { value: '1 200+', label: 'Élèves accompagnés' },
    { value: '35', label: 'Activités pédagogiques' },
]

export function Hero() {
    return (
        <section className="hero" id="hero">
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
                    <a className="btn-primary" href="#about">Découvrir</a>
                    <a className="btn-secondary" href="#programs">Nos programmes</a>
                </div>
                <div className="hero-stats">
                    {stats.map((stat) => (
                        <div key={stat.label} className="stat-block">
                            <div className="stat-num">{stat.value}</div>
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
