export function InfoBand() {
    const items = [
        { icon: '📍', label: 'Adresse', value: '16 B.P. 495 · Akato-Viépé, Lomé' },
        { icon: '📞', label: 'Téléphone', value: '+228 97 30 27 09' },
        { icon: '💬', label: 'WhatsApp', value: '+228 97 23 89 79' },
        { icon: '✉️', label: 'E-mail', value: 'info@gsmoisondor.com' },
    ]

    return (
        <div className="info-band" id="contact">
            {items.map((item) => (
                <div key={item.label} className="info-item">
                    <div className="info-icon">{item.icon}</div>
                    <div className="info-label">{item.label}</div>
                    <div className="info-value">{item.value}</div>
                </div>
            ))}
        </div>
    )
}
