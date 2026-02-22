'use client'

import { useAtom } from 'jotai'
import { modalOpenAtom } from '@/atoms/wish'
import { useState } from 'react'

export function WishModal({ onCreated, userId }: { onCreated: () => void; userId: string }) {
  const [open, setOpen] = useAtom(modalOpenAtom)
  const [form, setForm] = useState({ nickname: '', content: '', contact: '', gender: 'other' })
  const [error, setError] = useState('')

  if (!open) return null

  const submit = async () => {
    setError('')
    const countRes = await fetch(`/api/my-wishes-count?userId=${userId}`)
    const { count } = await countRes.json()
    if (count >= 3) {
      setError('你已发布3条愿望，无法继续发布')
      return
    }

    const res = await fetch('/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, userId })
    })
    const json = await res.json()
    if (!res.ok) {
      setError(json.error || '提交失败')
      return
    }
    setOpen(false)
    setForm({ nickname: '', content: '', contact: '', gender: 'other' })
    onCreated()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4" data-testid="wish-modal">
      <div className="card w-full max-w-md p-4 space-y-3">
        <h3 className="text-xl font-bold">写下新年愿望</h3>
        <input className="w-full p-2 rounded text-black" placeholder="昵称" value={form.nickname} onChange={(e)=>setForm({...form,nickname:e.target.value})} />
        <textarea className="w-full p-2 rounded text-black" placeholder="愿望内容" value={form.content} onChange={(e)=>setForm({...form,content:e.target.value})} />
        <input className="w-full p-2 rounded text-black" placeholder="联系方式（选填）" value={form.contact} onChange={(e)=>setForm({...form,contact:e.target.value})} />
        <select className="w-full p-2 rounded text-black" value={form.gender} onChange={(e)=>setForm({...form,gender:e.target.value})}>
          <option value="other">保密</option>
          <option value="male">男</option>
          <option value="female">女</option>
        </select>
        {error && <p className="text-red-300">{error}</p>}
        <div className="flex gap-2 justify-end">
          <button onClick={()=>setOpen(false)} className="px-3 py-1 rounded bg-gray-500">取消</button>
          <button onClick={submit} className="px-3 py-1 rounded bg-yellow-500 text-black">提交</button>
        </div>
      </div>
    </div>
  )
}
