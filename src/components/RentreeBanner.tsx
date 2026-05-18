import { Backpack, BookOpen, GraduationCap } from 'lucide-react'

export function RentreeBanner() {
    return (
        <section className="rentree animate-section" id="rentree">
            <div className="rentree-left">
                <div className="pre">Calendrier scolaire 2026–2027</div>
                <h2>C'est le Grand Retour ! <strong>Bonne rentrée à nos élèves.</strong></h2>
            </div>
            <div className="rentree-date">
                <div className="day">16</div>
                <div className="month">Septembre 2026</div>
            </div>
            <div className="rentree-right">
                <div className="rentree-item">
                    <span className="level-name"><Backpack size={18} /> Préscolaire</span>
                    <span className="hour">08H00</span>
                </div>
                <div className="rentree-item">
                    <span className="level-name"><BookOpen size={18} /> Primaire</span>
                    <span className="hour">07H15</span>
                </div>
                <div className="rentree-item">
                    <span className="level-name"><GraduationCap size={18} /> Secondaire I</span>
                    <span className="hour">06H45</span>
                </div>
            </div>
        </section>
    )
}
