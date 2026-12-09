import { execSync } from 'node:child_process'
import { test, expect } from '@wordpress/e2e-test-utils-playwright'
import { openCustomizer, settingValue } from '../helpers/customizer.js'

// No <p> and CRLF line endings: the two shapes TinyMCE normalises on load.
const STORED = 'Plain line one\r\nline two'

function wpEval (php) {
  execSync(`npx wp-env run cli wp eval '${php}'`, { stdio: 'inherit' })
}

async function waitForEditor (page, settingId) {
  const handle = await page.waitForFunction((id) => {
    const textarea = window.wp.customize.control(id)?.container[0].querySelector('textarea')
    const editor = textarea && window.tinymce?.get(textarea.id)

    return editor?.initialized ? textarea.id : false
  }, settingId)

  return handle.jsonValue()
}

// autofocus[section] focuses the section's Back button once the preview is active, stealing keystrokes.
async function waitForAutofocus (page) {
  await page.waitForFunction(() => window.wp.customize.previewer.deferred.active.state() === 'resolved')
  await page.waitForTimeout(500)
}

test.describe('Editor field', () => {
  test.afterAll(() => {
    wpEval('remove_theme_mod("editor_field"); remove_theme_mod("live_editor");')
  })

  test.describe('with a stored value TinyMCE normalises', () => {
    test.beforeEach(() => {
      wpEval('set_theme_mod("editor_field", "Plain line one" . chr(13) . chr(10) . "line two");')
    })

    test('leaves an untouched stored value as it is once TinyMCE has loaded it', async ({ page, admin }) => {
      await openCustomizer(admin, 'field_coverage')
      await waitForEditor(page, 'editor_field')
      // Lets any normalisation TinyMCE fires right after init land first.
      await page.waitForTimeout(500)

      expect(await settingValue(page, 'editor_field')).toBe(STORED)
      expect(await page.evaluate(() => window.wp.customize('editor_field')._dirty)).toBe(false)
      await expect(page.locator('#save')).toBeDisabled()
    })

    test('restores the exact stored value when an edit is undone in either tab', async ({ page, admin }) => {
      await openCustomizer(admin, 'field_coverage')
      const editorId = await waitForEditor(page, 'editor_field')
      await waitForAutofocus(page)

      await page.frameLocator(`#${editorId}_ifr`).locator('body').click()
      await page.keyboard.press('Control+End')
      await page.keyboard.type('Z')
      await expect.poll(() => settingValue(page, 'editor_field')).toContain('Z')
      await page.keyboard.press('Backspace')
      await expect.poll(() => settingValue(page, 'editor_field')).toBe(STORED)

      await page.locator(`#${editorId}-html`).click()
      // Core restores the caret into the Code textarea on a 100ms timer.
      await page.waitForTimeout(300)
      await page.locator(`#${editorId}`).click()
      await page.keyboard.press('Control+End')
      await page.keyboard.type('Y')
      await expect.poll(() => settingValue(page, 'editor_field')).toMatch(/Y$/)
      await page.keyboard.press('Backspace')
      await expect.poll(() => settingValue(page, 'editor_field')).toBe(STORED)
    })
  })

  test.describe('with every Editor value clean', () => {
    // A dirty Editor elsewhere would make the first change happen before typing starts.
    test.beforeEach(() => {
      wpEval('remove_theme_mod("editor_field"); remove_theme_mod("live_editor");')
    })

    test('keeps every keystroke of the first change and refreshes its partial', async ({ page, admin }) => {
      await openCustomizer(admin, 'e2e')
      const editorId = await waitForEditor(page, 'live_editor')
      await waitForAutofocus(page)

      await page.frameLocator(`#${editorId}_ifr`).locator('body').click()
      await page.keyboard.type('Typed text', { delay: 20 })

      await expect.poll(() => settingValue(page, 'live_editor')).toBe('<p>Typed text</p>')
      await expect(
        page.frameLocator('#customize-preview iframe').locator('[data-wpc-builder-e2e="live_editor"]').last(),
      ).toHaveText('Typed text')
    })
  })
})
