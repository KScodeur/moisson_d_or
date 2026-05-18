import type { LucideIcon } from 'lucide-react'
import { MapPin, Phone, MessageSquare, Mail } from 'lucide-react'

export function InfoBand() {
    const items: { icon: LucideIcon; label: string; value: string }[] = [
        { icon: MapPin, label: 'Adresse', value: '16 B.P. 495 · Akato-Viépé, Lomé' },
        { icon: Phone, label: 'Téléphone', value: '+228 97 97 97 97' },
        { icon: MessageSquare, label: 'WhatsApp', value: '+228 97 97 97 97' },
        { icon: Mail, label: 'E-mail', value: 'info@gsmoisondor.com' },
    ]

    return (
        <section className="info-band animate-section" id="contact">
            {items.map((item) => (
                <div key={item.label} className="info-item">
                    <div className="info-icon">
                        <item.icon size={22} />
                    </div>
                    <div className="info-label">{item.label}</div>
                    <div className="info-value">{item.value}</div>
                </div>
            ))}
        </section>
    )
}
