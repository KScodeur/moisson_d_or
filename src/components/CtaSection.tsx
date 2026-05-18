import { Phone } from 'lucide-react'

export function CtaSection() {
    return (
        <section className="cta-section animate-section" id="inscription">
            <div className="cta-content">
                <span className="section-label">Rejoignez-nous</span>
                <h2>Offrez à votre enfant le meilleur <em>départ</em></h2>
                <p>Places limitées à 30 élèves par classe. Réservez dès maintenant pour la prochaine rentrée scolaire.</p>
            </div>
            <div className="cta-btns">
                <a href="tel:+22897979797" className="btn-primary"><Phone size={18} /> Appeler l'école →</a>
                <a href="#" className="btn-secondary">Formulaire d'inscription</a>
            </div>
        </section>
    )
}
