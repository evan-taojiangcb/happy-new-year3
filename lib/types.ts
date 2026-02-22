export type Gender = 'male' | 'female' | 'other'

export type Wish = {
  id: string
  nickname: string
  content: string
  contact?: string
  gender: Gender
  createdAt: string
  userId: string
}

export type ListResult = {
  items: Wish[]
  nextCursor: string | null
}
