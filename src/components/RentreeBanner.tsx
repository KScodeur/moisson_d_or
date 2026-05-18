export function RentreeBanner() {
    return (
        <div className="rentree">
            <div className="rentree-left">
                <div className="pre">Calendrier scolaire 2024–2025</div>
                <h2>C'est le Grand Retour ! <strong>Bonne rentrée à nos élèves.</strong></h2>
            </div>
            <div className="rentree-date">
                <div className="day">16</div>
                <div className="month">Septembre 2024</div>
            </div>
            <div className="rentree-right">
                <div className="rentree-item">
                    <span className="level-name">🎒 Préscolaire</span>
                    <span className="hour">08H00</span>
                </div>
                <div className="rentree-item">
                    <span className="level-name">📚 Primaire</span>
                    <span className="hour">07H15</span>
                </div>
                <div className="rentree-item">
                    <span className="level-name">🎓 Secondaire I</span>
                    <span className="hour">06H45</span>
                </div>
            </div>
        </div>
    )
}
