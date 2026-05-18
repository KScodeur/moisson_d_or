import aboutImage from '../assets/img_2.jpeg'
import { SectionHeading } from './SectionHeading'

const pillars = [
    { icon: '🎓', title: 'Excellence', description: 'Un programme exigeant avec un accompagnement humain.' },
    { icon: '🌱', title: 'Épanouissement', description: 'Une vie scolaire riche en ateliers et en projets.' },
    { icon: '🤝', title: 'Bienveillance', description: 'Une communauté engagée pour chaque réussite.' },
    { icon: '🔬', title: 'Innovation', description: 'Des méthodes pédagogiques modernes et actives.' },
]

export function AboutSection() {
    return (
        <section className="about" id="apropos">
            <SectionHeading label="À propos" title={<>Notre école, notre mission</>} />
            <div className="about-grid">
                <div className="about-visual">
                    <img src={aboutImage} alt="Enfants et enseignants de l'école" className="about-main-img" />
                    <div className="about-accent">
                        <span className="big">28</span>
                        <span className="sm">ans d'engagement éducatif</span>
                    </div>
                </div>
                <div className="about-content">
                    <p>
                        La Moisson d'Or est un établissement qui favorise l’autonomie,
                        l’esprit d’équipe et l’excellence à travers des classes à effectifs
                        raisonnables.
                    </p>
                    <p>
                        Chaque élève bénéficie d’un suivi personnalisé, d’ateliers
                        thématiques et d’un environnement sécurisé propice à la réussite.
                    </p>
                    <div className="about-pillars">
                        {pillars.map((pillar) => (
                            <article key={pillar.title} className="pillar">
                                <div className="pillar-icon">{pillar.icon}</div>
                                <h4>{pillar.title}</h4>
                                <p>{pillar.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
