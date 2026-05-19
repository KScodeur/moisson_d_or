import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navigation() {
    const [isOpen, setIsOpen] = useState(false)

    const closeMenu = () => setIsOpen(false)

    return (
        <nav className={isOpen ? 'nav-open' : ''}>
            <div className="nav-logo">
                <div className="emblem">G</div>
                <div className="name">
                    Moisson d'Or
                    <span>Groupe Scolaire</span>
                </div>
            </div>

            <button
                type="button"
                className="nav-toggle"
                aria-expanded={isOpen}
                aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                onClick={() => setIsOpen((current) => !current)}
            >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <ul className="nav-links">
                <li><a href="#hero" onClick={closeMenu}>Accueil</a></li>
                <li><a href="#apropos" onClick={closeMenu}>À propos</a></li>
                <li><a href="#programmes" onClick={closeMenu}>Programmes</a></li>
                <li><a href="#excellence" onClick={closeMenu}>Excellence</a></li>
                <li><a href="#temoignages" onClick={closeMenu}>Témoignages</a></li>
                <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
            </ul>

            <a className="nav-cta" href="#inscription" onClick={closeMenu}>Pré-inscription</a>
        </nav>
    )
}
