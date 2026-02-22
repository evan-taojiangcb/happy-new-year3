'use client'

import { useAtom } from 'jotai'
import { modalOpenAtom } from '@/atoms/wish'
import { WishModal } from '@/components/WishModal'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Wish } from '@/lib/types'

const TARGET_TIME = new Date('2026-02-28T20:00:00+08:00').getTime()

export default function Home() {
  const [open, setOpen] = useAtom(modalOpenAtom)
  const [items, setItems] = useState<Wish[]>([])
  const [cursor, setCursor] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [now, setNow] = useState(Date.now())
  const [simLaunch, setSimLaunch] = useState(false)
  const loaderRef = useRef<HTMLDivElement>(null)
  const userId = useMemo(() => {
    if (typeof window === 'undefined') return 'ssr-user'
    const k = 'wish_user_id'
    const existed = localStorage.getItem(k)
    if (existed) return existed
    const id = crypto.randomUUID()
    localStorage.setItem(k, id)
    return id
  }, [])

  const load = async (append = true) => {
    if (loading) return
    setLoading(true)
    const q = new URLSearchParams({ limit: '10' })
    if (append && cursor) q.set('cursor', cursor)
    const res = await fetch(`/api/wishes?${q.toString()}`)
    const data = await res.json()
    setItems(append ? [...items, ...data.items] : data.items)
    setCursor(data.nextCursor)
    setLoading(false)
  }

  useEffect(() => { load(false) }, [])
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    if (!loaderRef.current) return
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && cursor) load(true)
    })
    obs.observe(loaderRef.current)
    return () => obs.disconnect()
  }, [cursor, items, loading])

  const diff = Math.max(0, TARGET_TIME - now)
  const launched = simLaunch || now >= TARGET_TIME
  const hh = Math.floor(diff / 1000 / 3600)
  const mm = Math.floor(diff / 1000 / 60) % 60
  const ss = Math.floor(diff / 1000) % 60

  return (
    <main className="min-h-screen p-4 md:p-8 space-y-4">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-yellow-300">🎊 新春许愿墙 🎊</h1>
        <p>倒计时：{launched ? '已放飞' : `${hh}h ${mm}m ${ss}s`}</p>
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setOpen(!open)} className="px-4 py-2 rounded bg-yellow-500 text-black font-semibold">+ 新增愿望</button>
          <button onClick={() => setSimLaunch((v) => !v)} className="px-3 py-2 rounded bg-red-800 border border-yellow-500">模拟放飞开关</button>
        </div>
      </header>

      {launched && (
        <section className="text-center py-4 animate-pulse">
          <p className="text-2xl">✨ 愿望已放飞，愿你心想事成！ ✨</p>
        </section>
      )}

      <section className="grid gap-3 max-w-2xl mx-auto">
        {items.map((w) => (
          <article className="card p-3" key={w.id}>
            <p className="text-yellow-200">{w.nickname} · {w.gender}</p>
            <p className="text-lg">{w.content}</p>
          </article>
        ))}
        <div ref={loaderRef} className="text-center text-sm text-yellow-100/80 py-3">{cursor ? '下滑加载更多...' : '没有更多啦'}</div>
      </section>

      <WishModal onCreated={() => load(false)} userId={userId} />
    </main>
  )
}
