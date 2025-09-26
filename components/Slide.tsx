import React from 'react'

type SlideProps = {
    children: React.ReactNode
    className?: string
}

export default function Slide({ children, className = '' }: SlideProps) {
    return (
        <section className={className}>
            {children}
        </section>
    )
}
