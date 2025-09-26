/**
 * Simple Node script to generate a standalone Reveal.js HTML file from slide HTML strings.
 * Run with: node --loader ts-node/esm scripts/exportDeck.ts (or compile)
 */
const fs = require('fs')

function exportDeck(slidesHtml: string[], out = 'deck.html') {
  const slideSections = slidesHtml.map(s => `<section>\n${s}\n</section>`).join('\n')
  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/reveal.css">
  <link rel="stylesheet" href="https://unpkg.com/reveal.js/dist/theme/black.css">
</head>
<body>
  <div class="reveal">
    <div class="slides">
      ${slideSections}
    </div>
  </div>
  <script src="https://unpkg.com/reveal.js/dist/reveal.js"></script>
  <script>
    Reveal.initialize();
  </script>
</body>
</html>`

  fs.writeFileSync(out, html)
  console.log('Wrote', out)
}

if (require.main === module) {
  exportDeck(['<h1>Slide 1</h1>', '<h2>Slide 2</h2>'], 'deck.html')
}

module.exports = { exportDeck }
