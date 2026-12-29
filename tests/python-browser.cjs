const assert = require('node:assert/strict')
const {chromium} = require('playwright')

async function main() {
  const browser = await chromium.launch({executablePath:'/usr/bin/chromium', args:['--no-sandbox']})
  try {
    const url = process.env.MARS_URL ?? 'http://127.0.0.1:8818/'
    const context = await browser.newContext()
    const external = []
    await context.route('**/*', route => {
      if (new URL(route.request().url()).origin === new URL(url).origin) return route.continue()
      external.push(route.request().url())
      return route.abort()
    })
    const page = await context.newPage()
    await page.goto(url)
    if (!url.endsWith('MrMars.html')) {
      await page.waitForFunction(() => !!navigator.serviceWorker.controller)
    }
    await page.locator('[data-act=practice]').first().click()
    await page.locator('.full-tab').click()
    const save = page.locator('.python-offline')
    if (await save.count()) {
      await save.click()
      await page.getByText('Python 3 guardado para usar sin conexión.', {exact:true}).waitFor()
      await context.setOffline(true)
      await page.reload()
      await page.locator('[data-act=practice]').first().click()
      await page.locator('.full-tab').click()
    }
    await page.locator('.CodeMirror textarea').press('Control+a')
    await page.keyboard.insertText("import sqlite3\nprint(sqlite3.connect(':memory:').execute('select 42').fetchone()[0])")
    await page.locator('.play-run').click()
    await page.getByText('Ejecución terminada.', {exact:true}).waitFor()
    assert.equal((await page.locator('.python-output').textContent()).trim(), '42')
    await page.locator('.full-view summary').click()
    await page.locator('#python-stdin').fill('Marte')
    await page.locator('.CodeMirror textarea').press('Control+a')
    await page.keyboard.insertText("print('Hola', input())")
    await page.locator('.play-run').click()
    await page.getByText('Ejecución terminada.', {exact:true}).waitFor()
    assert.equal((await page.locator('.python-output').textContent()).trim(), 'Hola Marte')
    assert.deepEqual(external, [])
    console.log('Python 3 y SQLite ejecutados sin servicios externos')
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
