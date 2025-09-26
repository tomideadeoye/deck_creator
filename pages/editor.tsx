import dynamic from 'next/dynamic'
import { useState } from 'react'

const RevealDeck = dynamic(() => import('../components/RevealDeck'), { ssr: false })
const Slide = dynamic(() => import('../components/Slide'), { ssr: false })

export default function Editor() {
    const [slides, setSlides] = useState<string[]>(['Welcome to Deck Creator', 'Second Slide'])
    const [loading, setLoading] = useState(false)

    function addSlide() {
        setSlides([...slides, `Slide ${slides.length + 1}`])
    }

    return (
        <div className="p-8">
            <div className="deck-container">
                <h2 className="text-2xl font-semibold mb-4">Deck Editor</h2>
                <div className="mb-4">
                    <button onClick={addSlide} className="px-3 py-1 bg-blue-600 text-white rounded">Add Slide</button>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                    <div style={{ flex: 1 }}>
                        <h3 className="font-medium mb-2">Slides</h3>
                        <ul>
                            {slides.map((s, i) => (
                                <li key={i} className="mb-2 p-2 border rounded">{s}</li>
                            ))}
                        </ul>
                    </div>
                    <div style={{ flex: 2 }}>
                        <h3 className="font-medium mb-2">Preview</h3>
                        <RevealDeck>
                            {slides.map((s, i) => (
                                <Slide key={i}><h2>{s}</h2></Slide>
                            ))}
                        </RevealDeck>
                        <div className="mt-4">
                            <button
                                onClick={async () => {
                                    try {
                                        setLoading(true)
                                        const resp = await fetch('/api/capture?url=http://localhost:3000/example&sizes=1280x720,1920x1080&pdf=true')
                                        if (!resp.ok) throw new Error('Capture failed')
                                        const blob = await resp.blob()
                                        const url = window.URL.createObjectURL(blob)
                                        const a = document.createElement('a')
                                        a.href = url
                                        a.download = 'deck-captures.zip'
                                        document.body.appendChild(a)
                                        a.click()
                                        a.remove()
                                        window.URL.revokeObjectURL(url)
                                    } catch (e) {
                                        console.error(e)
                                        alert('Capture failed: ' + String(e))
                                    } finally {
                                        setLoading(false)
                                    }
                                }}
                                className="px-3 py-1 bg-green-600 text-white rounded"
                                disabled={loading}
                            >
                                {loading ? 'Capturing…' : 'Capture Deck'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
