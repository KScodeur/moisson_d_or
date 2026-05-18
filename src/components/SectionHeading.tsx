import type { ReactNode } from 'react'

interface SectionHeadingProps {
    label: string
    title: ReactNode
}

export function SectionHeading({ label, title }: SectionHeadingProps) {
    return (
        <div className="section-heading">
            <span className="section-label">{label}</span>
            <h2 className="section-title">{title}</h2>
        </div>
    )
}
