const levels = ['Maternelle', 'Primaire', 'Collège', 'Lycée', 'Section sportive']

export function LevelsBand() {
    return (
        <div className="levels-band">
            {levels.map((level) => (
                <div key={level} className="level-item">
                    <span className="level-dot" />
                    {level}
                </div>
            ))}
        </div>
    )
}
