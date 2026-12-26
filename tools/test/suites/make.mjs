import { node, played, whole } from '../suite.mjs'
export default { run: node('make'), of: [...played, 'games/studio', 'games/model_demo'], reads: whole, guess: 40, card: true }
