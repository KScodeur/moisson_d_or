import type { LucideIcon } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { Trophy, School, Handshake } from 'lucide-react'

const excellenceItems: { icon: LucideIcon; title: string; description: string; points: string[] }[] = [
    {
        icon: Trophy,
        title: 'Excellence Académique',
        description: 'Des résultats remarqués aux examens officiels, portés par une équipe pédagogique qualifiée et motivée.',
        points: [
            'Résultats remarquables au CEPD & BEPC',
            'Équipe pédagogique qualifiée',
            'Programmes nationaux + enrichis',
            'Évaluations régulières et suivies',
        ],
    },
    {
        icon: School,
        title: 'Environnement Optimal',
        description: 'Des classes à effectif maîtrisé, des salles modernes et des outils pédagogiques adaptés.',
        points: [
            '25 à 35 élèves par classe maximum',
            'Salles modernes équipées',
            'Informatique dès le CE1',
            'Anglais dès la maternelle',
        ],
    },
    {
        icon: Handshake,
        title: 'Accompagnement Complet',
        description: 'Au-delà des cours, nous veillons au bien-être et à la sécurité de chaque élève au quotidien.',
        points: [
            'Cantine scolaire saine et équilibrée',
            'Transport sécurisé disponible',
            'Activités extrascolaires variées',
            'Suivi parental régulier',
        ],
    },
]

export function ExcellenceSection() {
    return (
        <section className="excellence animate-section" id="excellence">
            <div className="excellence-header">
                <SectionHeading label="Excellence" title={<>Un socle solide pour <em>l’épanouissement</em></>} />
                <p>Nous combinons rigueur, bienveillance et innovation pour accompagner chaque élève vers la réussite.</p>
            </div>
            <div className="excellence-grid">
                {excellenceItems.map((item) => (
                    <article key={item.title} className="exc-card">
                        <div>
                            <div className="exc-icon">
                                <item.icon size={28} />
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                        <ul>
                            {item.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    )
}
