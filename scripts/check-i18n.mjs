// Check the compiled catalogs actually loaded by the two Vite entry points.
import assert from 'node:assert/strict'

const roots = ['src', 'shared', 'services/jtype-web/frontend/src']

// Lingui compiles a message into a list of strings and argument tuples.
// Word order and the number of plural forms can differ between languages.
function signature(parts, result = new Set()) {
  for (const part of parts) {
    if (typeof part === 'string') {
      for (const tag of part.match(/<\/?\d+\/?>/g) ?? []) result.add(tag)
      if (part === '#') result.add('#')
    } else {
      const [name, format, choices] = part
      result.add(`arg:${name}:${format ?? ''}`)
      if (choices && typeof choices === 'object') {
        for (const branch of Object.values(choices)) {
          if (Array.isArray(branch)) signature(branch, result)
        }
      }
    }
  }
  return result
}

for (const root of roots) {
  const catalog = async locale => (await import(`../${root}/i18n/locales/${locale}/messages.mjs`)).messages
  const source = await catalog('en')
  const keys = Object.keys(source).sort()
  assert.ok(keys.length, `Empty source catalog in ${root}`)
  for (const locale of ['en', 'zh', 'ja', 'ko']) {
    const messages = await catalog(locale)
    assert.deepEqual(Object.keys(messages).sort(), keys, `${root}/${locale} has missing or unexpected IDs`)
    for (const key of keys) {
      const id = `${root}/${locale}/${key}`
      assert.ok(messages[key].some(part => typeof part !== 'string' || part.trim()), `Blank translation in ${id}`)
      assert.deepEqual(signature(messages[key]), signature(source[key]), `Placeholder mismatch in ${id}`)
    }
  }
  console.log(`${root} — ${keys.length} messages in each of four languages`)
}
