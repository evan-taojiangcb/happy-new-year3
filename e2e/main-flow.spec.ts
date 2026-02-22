import { test, expect } from '@playwright/test'

test('view list and create wish', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('新春许愿墙')).toBeVisible()
  await page.getByRole('button', { name: '+ 新增愿望' }).click()
  await page.getByPlaceholder('昵称').fill('测试用户')
  await page.getByPlaceholder('愿望内容').fill('希望新年顺利')
  await page.getByRole('button', { name: '提交' }).click()
  await expect(page.getByText('希望新年顺利')).toBeVisible()
})
