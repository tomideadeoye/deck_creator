import Link from 'next/link'

export default function Home() {
    return (
        <main className="flex items-center justify-center min-h-screen p-8">
            <div className="deck-container text-center">
                <h1 className="text-3xl font-bold mb-4">Deck Creator</h1>
                <p className="mb-6">Create pitch decks, flyers and presentations using components and export to Reveal.js</p>
                <div className="flex gap-4 justify-center">
                    <Link className="px-4 py-2 bg-blue-600 text-white rounded" href="/editor">Open Editor</Link>
                    <Link className="px-4 py-2 bg-green-600 text-white rounded" href="/example">View Example Deck</Link>
                </div>
            </div>
        </main>
    )
}
