import { Wish } from './types'

const db = globalThis as typeof globalThis & { __wishDb?: Wish[] }
if (!db.__wishDb) db.__wishDb = []

export const wishStore = {
  list(limit: number, cursor?: string) {
    const sorted = [...db.__wishDb!].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    const start = cursor ? sorted.findIndex((x) => x.id === cursor) + 1 : 0
    const items = sorted.slice(start, start + limit)
    const hasMore = start + limit < sorted.length
    const nextCursor = hasMore ? items[items.length - 1]?.id ?? null : null
    return { items, nextCursor }
  },
  create(input: Omit<Wish, 'id' | 'createdAt'>) {
    const wish: Wish = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    }
    db.__wishDb!.push(wish)
    return wish
  },
  countByUser(userId: string) {
    return db.__wishDb!.filter((x) => x.userId === userId).length
  },
  reset() {
    db.__wishDb = []
  }
}
