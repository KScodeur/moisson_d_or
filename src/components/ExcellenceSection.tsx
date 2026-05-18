import type { LucideIcon } from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { Trophy, School, Handshake } from 'lucide-react'

const excellenceItems: { icon: LucideIcon; title: string; description: string }[] = [
    {
        icon: Trophy,
        title: 'Excellence académique',
        description: 'Résultats solides aux examens nationaux et suivi pédagogique renforcé.',
    },
    {
        icon: School,
        title: 'Environnement optimal',
        description: 'Classes modernes, effectifs maîtrisés et ambiance propice à la réussite.',
    },
    {
        icon: Handshake,
        title: 'Accompagnement complet',
        description: 'Soutien scolaire, activités extrascolaires et suivi de chaque élève.',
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
                        <div className="exc-icon">
                            <item.icon size={28} />
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}
