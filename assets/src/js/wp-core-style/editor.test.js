// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { bindEditor, refocusAfterReflow, valueToSync } from './editor.js'

describe('valueToSync', () => {
  it('returns the original value while the content matches a baseline', () => {
    expect(valueToSync('<p>a</p>\n<p>b</p>', new Set(['<p>a</p>\n<p>b</p>']), '<p>a</p>\r\n<p>b</p>'))
      .toBe('<p>a</p>\r\n<p>b</p>')
  })

  it('returns the content once it differs from every baseline', () => {
    expect(valueToSync('<p>edited</p>', new Set(['<p>a</p>']), 'a')).toBe('<p>edited</p>')
  })
})

function fakeSetting (value) {
  return {
    value,
    get () { return this.value },
    set: vi.fn(function (next) { this.value = next }),
  }
}

// Mimics TinyMCE + wpautop: wraps bare text in <p> and normalises CRLF.
function fakeTinymce () {
  const listeners = {}
  const editors = {}

  return {
    editors,
    on (name, cb) { (listeners[name] ??= []).push(cb) },
    get (id) { return editors[id] },
    add (id, raw) {
      const handlers = {}
      const editor = {
        id,
        hidden: false,
        initialized: false,
        content: '',
        on (names, cb) { names.split(' ').forEach((n) => (handlers[n] ??= []).push(cb)) },
        fire (name) { (handlers[name] ?? []).forEach((cb) => cb()) },
        isHidden () { return this.hidden },
        getContent () { return this.content },
        setContent (html) { this.content = html; this.fire('SetContent') },
      }

      editors[id] = editor
      const onAdd = listeners.AddEditor ?? []

      onAdd.forEach((cb) => cb({ editor }))
      const normalised = raw.replace(/\r\n/g, '\n')
      editor.setContent(normalised.startsWith('<p>') ? normalised : `<p>${normalised}</p>`)
      editor.initialized = true
      editor.fire('init')

      return editor
    },
  }
}

function setup (stored) {
  const container = document.createElement('div')

  container.innerHTML = '<input type="hidden" id="_customize-input-x">'
    + '<div data-wpc-builder-editor-target="_customize-input-x"><textarea id="ed_x"></textarea></div>'
  document.body.append(container)

  const textarea = container.querySelector('textarea')

  textarea.value = stored
  const setting = fakeSetting(stored)
  const tinymce = fakeTinymce()

  window.tinymce = tinymce
  window.wp = { editor: { initialize: () => tinymce.add('ed_x', stored) } }
  bindEditor({ container: [container], setting })
  vi.runAllTimers()

  return { setting, editor: tinymce.get('ed_x'), textarea }
}

describe('bindEditor', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    document.body.innerHTML = ''
    delete window.tinymce
    delete window.wp
  })

  it('leaves a value without <p> untouched through TinyMCE init', () => {
    const { setting } = setup('Plain text')

    expect(setting.set).not.toHaveBeenCalled()
    expect(setting.get()).toBe('Plain text')
  })

  it('leaves a CRLF value untouched through TinyMCE init', () => {
    const { setting } = setup('<p>a</p>\r\n<p>b</p>')

    expect(setting.set).not.toHaveBeenCalled()
  })

  it('pushes a Visual edit, and restores the exact stored bytes when it is reverted', () => {
    const { setting, editor } = setup('<p>a</p>\r\n<p>b</p>')

    editor.content = '<p>a</p>\n<p>bZ</p>'
    editor.fire('keyup')
    expect(setting.get()).toBe('<p>a</p>\n<p>bZ</p>')

    editor.content = '<p>a</p>\n<p>b</p>'
    editor.fire('keyup')
    expect(setting.get()).toBe('<p>a</p>\r\n<p>b</p>')
  })

  it('pushes a Code edit, and restores the stored value when it is reverted', () => {
    const { setting, editor, textarea } = setup('Plain text')

    textarea.value = 'Plain text'
    editor.hidden = true
    editor.fire('hide')

    textarea.value = 'Plain textY'
    textarea.dispatchEvent(new Event('input'))
    expect(setting.get()).toBe('Plain textY')

    textarea.value = 'Plain text'
    textarea.dispatchEvent(new Event('input'))
    expect(setting.get()).toBe('Plain text')
  })

  it('ignores content events fired before the post-init baseline is recorded', () => {
    const container = document.createElement('div')

    container.innerHTML = '<div data-wpc-builder-editor-target="x"><textarea id="ed_y">raw</textarea></div>'
    const setting = fakeSetting('raw')
    const tinymce = fakeTinymce()

    window.tinymce = tinymce
    window.wp = { editor: { initialize: () => tinymce.add('ed_y', 'raw') } }
    bindEditor({ container: [container], setting })

    tinymce.get('ed_y').fire('SetContent')
    expect(setting.set).not.toHaveBeenCalled()
  })

  it('still pushes textarea edits when TinyMCE is unavailable', () => {
    const container = document.createElement('div')

    container.innerHTML = '<div data-wpc-builder-editor-target="x"><textarea id="ed_z">raw</textarea></div>'
    const setting = fakeSetting('raw')

    bindEditor({ container: [container], setting })

    const textarea = container.querySelector('textarea')

    textarea.value = 'raw edited'
    textarea.dispatchEvent(new Event('input'))
    expect(setting.get()).toBe('raw edited')
  })
})

describe('refocusAfterReflow', () => {
  function fakeEditor (hidden) {
    const iframe = document.createElement('iframe')

    document.body.append(iframe)

    return { iframeElement: iframe, isHidden: () => hidden, focus: vi.fn() }
  }

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('puts focus back into the editor body when the reflow left it on the iframe', () => {
    const editor = fakeEditor(false)

    editor.iframeElement.focus()
    refocusAfterReflow(editor)

    expect(editor.focus).toHaveBeenCalledOnce()
  })

  it('leaves focus alone when another element has it, or the Code tab is showing', () => {
    const other = fakeEditor(false)
    const hidden = fakeEditor(true)

    hidden.iframeElement.focus()
    refocusAfterReflow(other)
    refocusAfterReflow(hidden)

    expect(other.focus).not.toHaveBeenCalled()
    expect(hidden.focus).not.toHaveBeenCalled()
  })
})
