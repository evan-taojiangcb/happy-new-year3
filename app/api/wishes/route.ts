import { NextRequest, NextResponse } from 'next/server'
import { createWish, validateCreateBody } from '@/lib/wish-service'
import { wishStore } from '@/lib/store'

export async function GET(req: NextRequest) {
  const cursor = req.nextUrl.searchParams.get('cursor') || undefined
  const limit = Number(req.nextUrl.searchParams.get('limit') || 10)
  return NextResponse.json(wishStore.list(limit, cursor))
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const err = validateCreateBody(body)
  if (err) return NextResponse.json({ error: err }, { status: 400 })

  try {
    const item = createWish(body)
    return NextResponse.json(item, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}
