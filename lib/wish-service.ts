import { wishStore } from './store'
import { Gender } from './types'

export const MAX_WISHES_PER_USER = 3

export function validateCreateBody(body: any) {
  const { nickname, content, contact, gender, userId } = body ?? {}
  if (!nickname || !content || !gender || !userId) {
    return '缺少必填字段'
  }
  if (String(content).length > 140) {
    return '愿望内容超长'
  }
  if (!['male', 'female', 'other'].includes(gender)) {
    return '性别非法'
  }
  return null
}

export function createWish(body: {
  nickname: string
  content: string
  contact?: string
  gender: Gender
  userId: string
}) {
  const count = wishStore.countByUser(body.userId)
  if (count >= MAX_WISHES_PER_USER) {
    throw new Error('每位用户最多发布3条愿望')
  }
  return wishStore.create(body)
}
