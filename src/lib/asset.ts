/**
 * Public assets live under the deploy base (e.g. "/testsaitbuloshka/" on GitHub
 * Pages) — never assume they sit at the domain root.
 */
const base = import.meta.env.BASE_URL || '/'

export const asset = (path: string) => `${base}${path.replace(/^\//, '')}`

/** responsive product/editorial image path, e.g. img('bun-cinnamon', 480) */
export const img = (name: string, width: number) => asset(`img/${name}-${width}.webp`)
