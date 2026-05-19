import { SectionHeading } from './SectionHeading'
import generalProgramImg from '../assets/img_1.jpeg'
import creativeProgramImg from '../assets/img_2.jpeg'

const programs = [
    {
        title: 'Programme académique',
        description: 'Un enseignement complet du préscolaire au secondaire I avec un accompagnement pédagogique adapté à chaque élève.',
        image: generalProgramImg,
        imageAlt: 'Salle de classe moderne',
    },
    {
        title: 'Activités éducatives',
        description: 'Des activités sportives, culturelles et récréatives pour favoriser l’épanouissement et la discipline des élèves.',
        image: creativeProgramImg,
        imageAlt: 'Élèves en activité scolaire',
    },
    {
        title: 'Ateliers numériques et artistiques',
        description: 'Initiation à l’informatique, à la musique et aux arts créatifs dans un cadre moderne et stimulant.',
        image: generalProgramImg,
        imageAlt: 'Atelier informatique et musique',
    },
]

export function ProgramsSection() {
    return (
        <section className="programs animate-section" id="programmes">
            <SectionHeading
                label="Nos programmes"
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
