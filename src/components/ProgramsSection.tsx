import { SectionHeading } from './SectionHeading'
import generalProgramImg from '../assets/img_1.jpeg'
import creativeProgramImg from '../assets/img_2.jpeg'

const programs = [
    {
        title: 'Programme général',
        description: 'Cours adaptés du primaire au lycée avec soutien scolaire et ateliers d’ouverture culturelle.',
        image: generalProgramImg,
        imageAlt: 'Salle de classe moderne',
    },
    {
        title: 'Section sportive',
        description: 'Encadrement professionnel pour les élèves sportifs et un suivi scolaire rigoureux.',
        image: creativeProgramImg,
        imageAlt: 'Élèves en activité sportive',
    },
    {
        title: 'Ateliers créatifs',
        description: 'Musique, informatique, arts et activités pratiques sont proposés pour développer les talents et la créativité des élèves.',
        image: generalProgramImg,
        imageAlt: 'Atelier créatif en école',
    },
]

export function ProgramsSection() {
    return (
        <section className="programs animate-section" id="programmes">
            <SectionHeading
                label="Nos filières"
                title={<>Un parcours construit pour chaque élève</>}
            />
            <div className="programs-grid">
                {programs.map((program) => (
                    <article key={program.title} className="prog-card">
                        <div className="prog-card-img">
                            <img src={program.image} alt={program.imageAlt} className="prog-card-media" />
                        </div>
                        <div className="prog-card-body">
                            <h3>{program.title}</h3>
                            <p>{program.description}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
