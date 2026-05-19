import { MapPin, Phone, Mail } from 'lucide-react'

export function Footer() {
    return (
        <footer>
            <div className="footer-grid">
                <div className="footer-brand">
                    <div className="name">La Moisson <span>D'Or</span></div>
                    <p>Groupe Scolaire La Moisson D'Or (G.S.M.O) — Une autre façon de faire l'école, du préscolaire au secondaire.</p>
                    <div className="footer-contact">
                        <span><MapPin size={14} /> 16 B.P. 495, Akato-Viépé, Lomé</span>
                        <a href="tel:+22897979797"><Phone size={14} /> +228 97 97 97 97</a>
                        <a href="mailto:info@gsmoisondor.com"><Mail size={14} /> info@gsmoisondor.com</a>
                    </div>
                </div>
                <div className="footer-col">
                    <h4>Programmes</h4>
                    <ul>
                        <li><a href="#programmes">Préscolaire</a></li>
                        <li><a href="#programmes">Primaire</a></li>
                        <li><a href="#programmes">Secondaire I</a></li>
                        <li><a href="#programmes">Activités</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>L'École</h4>
                    <ul>
                        <li><a href="#apropos">À propos</a></li>
                        <li><a href="#excellence">Excellence</a></li>
                        <li><a href="#inscription">Inscription</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Familles</h4>
                    <ul>
                        <li><a href="#contact">Contact</a></li>
                        <li><a href="#inscription">Pré-inscription</a></li>
                        <li><a href="#rentree">Calendrier</a></li>
                        <li><a href="#temoignages">Témoignages</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <span>© 2026 Groupe Scolaire La Moisson D'Or. Tous droits réservés.</span>
                <span className="footer-motto">Une autre façon de faire l'école.</span>
            </div>
        </footer>
    )
}
