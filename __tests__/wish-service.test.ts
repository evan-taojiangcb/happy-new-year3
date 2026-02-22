import { createWish, validateCreateBody } from '@/lib/wish-service'
import { wishStore } from '@/lib/store'

describe('wish service', () => {
  beforeEach(() => wishStore.reset())

  it('validates body', () => {
    expect(validateCreateBody({})).toBe('缺少必填字段')
    expect(validateCreateBody({ nickname: 'a', content: 'b', gender: 'male', userId: 'u1' })).toBeNull()
  })

  it('limits max 3 wishes per user', () => {
    for (let i = 0; i < 3; i++) {
      createWish({ nickname: 'n', content: `c${i}`, gender: 'other', userId: 'u1' })
    }
    expect(() => createWish({ nickname: 'n', content: 'c4', gender: 'other', userId: 'u1' })).toThrow('每位用户最多发布3条愿望')
  })

  it('supports listing pagination', () => {
    createWish({ nickname: '1', content: '1', gender: 'male', userId: 'u1' })
    createWish({ nickname: '2', content: '2', gender: 'female', userId: 'u2' })
    const first = wishStore.list(1)
    expect(first.items).toHaveLength(1)
    expect(first.nextCursor).toBeTruthy()
    const second = wishStore.list(1, first.nextCursor!)
    expect(second.items).toHaveLength(1)
  })
})
