import { SectionHeading } from './SectionHeading'
import generalProgramImg from '../assets/img_1.jpeg'
import creativeProgramImg from '../assets/img_2.jpeg'

const programs = [
    {
        label: 'PRÉSCOLAIRE',
        title: 'Maternelle',
        description: 'Un cadre affectueux et stimulant pour éveiller la curiosité dès le plus jeune âge.',
        points: [
            'Langues & motricité',
            'Jeux éducatifs',
            'Éveil artistique',
            'Anglais oral',
        ],
        footer: 'Dès 3 ans · Horaire 08H00',
        image: generalProgramImg,
        imageAlt: 'Photo préscolaire',
    },
    {
        label: 'PRIMAIRE',
        title: 'École Primaire',
        description: 'Les bases solides pour construire l’avenir : apprentissages structurés et esprit critique.',
        points: [
            'Suivi individualisé',
            'Informatique dès CE1',
            'Préparation CEPD',
            'Activités extrascolaires',
        ],
        footer: 'CP – CM2 · Horaire 07H15',
        image: creativeProgramImg,
        imageAlt: 'Photo primaire',
    },
    {
        label: 'SECONDAIRE I',
        title: 'Collège',
        description: 'Vers l’autonomie et l’excellence académique. Préparation sérieuse au BEPC.',
        points: [
            'Accompagnement BEPC',
            'Projets interdisciplinaires',
            'Encadrement renforcé',
            'Orientation conseils',
        ],
        footer: '6ème – 3ème · Horaire 06H45',
        image: generalProgramImg,
        imageAlt: 'Photo collège',
    },
]

export function ProgramsSection() {
    return (
        <section className="programs animate-section" id="programmes">
            <SectionHeading
                label="Nos programmes"
                title={<>Des filières adaptées à <span className="text-gold">chaque âge</span></>}
            />
            <div className="programs-grid">
                {programs.map((program) => (
                    <article key={program.title} className="prog-card">
                        <div className="prog-card-img">
                            <span className="prog-card-tag">{program.label}</span>
                            <img src={program.image} alt={program.imageAlt} className="prog-card-media" />
                        </div>
                        <div className="prog-card-body">
                            <h3>{program.title}</h3>
                            <p>{program.description}</p>
                            <ul>
                                {program.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                            <div className="prog-card-footer">{program.footer}</div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
