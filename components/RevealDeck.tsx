import React, { useEffect, useRef } from 'react'
import Reveal from 'reveal.js'
import 'reveal.js/dist/reveal.css'
import 'reveal.js/dist/theme/black.css'

type RevealDeckProps = {
    children: React.ReactNode
}

export default function RevealDeck({ children }: RevealDeckProps) {
    const ref = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (!ref.current) return
        const deck = new Reveal(ref.current, {
            embedded: true,
            width: '100%',
            height: '100%',
            controls: true,
        })
        deck.initialize()
        return () => {
            // Reveal.js doesn't expose a destroy method in all versions; clear container
            if (ref.current) ref.current.innerHTML = ''
        }
    }, [])

    return (
        <div ref={ref} className="reveal" style={{ minHeight: 400 }}>
            <div className="slides">{children}</div>
        </div>
    )
}
