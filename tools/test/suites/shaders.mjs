import { bones, node } from '../suite.mjs'
export default { run: node('shaders'), of: ['tools/agent/', 'tools/browser.mjs', 'tools/wasm/held.mjs'], reads: [...bones, 'engine/'], guess: 8, card: true }
