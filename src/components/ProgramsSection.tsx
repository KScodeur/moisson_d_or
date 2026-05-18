import { SectionHeading } from './SectionHeading'

const programs = [
    {
        title: 'Programme général',
        description: 'Cours adaptés du primaire au lycée avec soutien scolaire et ateliers d’ouverture culturelle.',
    },
    {
        title: 'Section sportive',
        description: 'Encadrement professionnel pour les élèves sportifs et un suivi scolaire rigoureux.',
    },
    {
        title: 'Ateliers créatifs',
        description: 'Arts, sciences et langues vivantes sont proposés dans un cadre stimulant.',
    },
]

export function ProgramsSection() {
    return (
        <section className="programs" id="programmes">
            <SectionHeading
                label="Nos filières"
                title={<>Un parcours construit pour chaque élève</>}
            />
            <div className="programs-grid">
                {programs.map((program) => (
                    <article key={program.title} className="prog-card">
                        <div className="prog-card-img">
                            <div className="prog-card-decor" />
                            <span>{program.title}</span>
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
