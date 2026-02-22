import { NextRequest, NextResponse } from 'next/server'
import { wishStore } from '@/lib/store'

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get('userId')
  if (!userId) return NextResponse.json({ error: 'missing userId' }, { status: 400 })
  return NextResponse.json({ count: wishStore.countByUser(userId) })
}
