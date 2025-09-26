import React from 'react'

export default function Header({ title = 'Deck Creator' }: { title?: string }) {
    return (
        <header className="py-4 border-b mb-4">
            <div className="deck-container">
                <h1 className="text-xl font-bold">{title}</h1>
            </div>
        </header>
    )
}
