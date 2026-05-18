export function Navigation() {
    return (
        <nav>
            <div className="nav-logo">
                <div className="emblem">G</div>
                <div className="name">
                    Moisson d'Or
                    <span>Groupe Scolaire</span>
                </div>
            </div>

            <ul className="nav-links">
                <li><a href="#hero">Accueil</a></li>
                <li><a href="#apropos">À propos</a></li>
                <li><a href="#programmes">Programmes</a></li>
                <li><a href="#excellence">Excellence</a></li>
                <li><a href="#temoignages">Témoignages</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

            <a className="nav-cta" href="#inscription">Pré-inscription</a>
        </nav>
    )
}
