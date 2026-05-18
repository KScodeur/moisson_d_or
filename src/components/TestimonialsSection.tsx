export function TestimonialsSection() {
    const testimonials = [
        {
            initials: 'AM',
            name: 'Ama Mensah',
            role: 'Parent d’élève – CM1',
            quote: "Mon enfant s'est épanoui dès les premiers jours. L'équipe est à l'écoute et le suivi est remarquable.",
        },
        {
            initials: 'KA',
            name: 'Kofi Agbényo',
            role: 'Parent d’élèves – Primaire',
            quote: "La qualité de l'enseignement est exceptionnelle. Mes enfants aiment aller à l'école.",
        },
        {
            initials: 'FD',
            name: 'Fatoumata Diallo',
            role: 'Parent d’élève – 3ème',
            quote: "Les résultats au BEPC parlent d'eux-mêmes. C'est une autre façon de faire l'école.",
        },
    ]

    return (
        <section className="testimonials animate-section" id="temoignages">
            <div className="section-heading">
                <span className="section-label">Témoignages</span>
                <h2 className="section-title">Ce que disent <em>les parents</em></h2>
            </div>
            <p className="testi-sub">La confiance des familles est notre plus belle reconnaissance.</p>
            <div className="testi-grid">
                {testimonials.map((item) => (
                    <article key={item.name} className="testi-card">
                        <div className="testi-quote">“</div>
                        <p className="testi-text">{item.quote}</p>
                        <div className="testi-author">
                            <div className="testi-avatar">{item.initials}</div>
                            <div>
                                <div className="testi-name">{item.name}</div>
                                <div className="testi-role">{item.role}</div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
