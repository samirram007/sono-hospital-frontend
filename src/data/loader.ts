/**
 * All site content lives in `public/data/*.json`.
 * These files are fetched once at startup and cached in memory.
 */
const cache = new Map<string, unknown>()

export async function loadJson<T>(fileName: string): Promise<T> {
  const cached = cache.get(fileName)
  if (cached) return cached as T

  const response = await fetch(`/data/${fileName}`)
  if (!response.ok) {
    throw new Error(`Could not load /data/${fileName} (${response.status})`)
  }

  const data = (await response.json()) as T
  cache.set(fileName, data)
  return data
}
