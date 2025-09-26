import RevealDeck from '../components/RevealDeck'
import Slide from '../components/Slide'

export default function Example() {
    return (
        <div className="p-8">
            <div className="deck-container">
                <h2 className="text-2xl font-semibold mb-4">Example Deck</h2>
                <RevealDeck>
                    <Slide>
                        <h1>Welcome to Deck Creator</h1>
                        <p>Create pitch decks with components.</p>
                    </Slide>
                    <Slide>
                        <h2>Slide Two</h2>
                        <p>Use components to build content.</p>
                    </Slide>
                </RevealDeck>
            </div>
        </div>
    )
}
