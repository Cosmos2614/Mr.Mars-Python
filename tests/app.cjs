const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=process.env.MARS_URL||'http://127.0.0.1:8818/Mr.Mars-Python/'
;(async()=>{
 let context
 try{
 for(const width of [390,1366]){
  context=await chromium.launchPersistentContext('',{executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox'],viewport:{width,height:800},isMobile:width<500})
  const errors=[]
  context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)))
  let page=await context.newPage()
  await page.goto(url)
  await page.click('#install-guide')
  await page.waitForSelector('#offline-state.ready')
  const session=await context.newCDPSession(page)
  const {errors:manifestErrors}=await session.send('Page.getAppManifest')
  assert.deepEqual((await session.send('Page.getInstallabilityErrors')).installabilityErrors,[])
  assert.deepEqual(manifestErrors,[])
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  await page.close()
  await context.setOffline(true)
  page=await context.newPage()
  const response=await page.goto(url+'#libro')
  assert(response.fromServiceWorker())
  await page.waitForFunction(()=>document.querySelector('.paper img')?.naturalWidth>0)
  await page.evaluate(()=>go(262))
  await page.waitForFunction(()=>document.querySelector('img[data-page="262"]')?.naturalWidth>0)
  await page.reload()
  await page.waitForSelector('#page')
  assert.equal(await page.inputValue('#page'),'262')
  await page.click('.close')
  await page.goto(url+'#consola')
  await page.fill('#draft','print(37 + 5)')
  await page.click('.play-run')
  await page.waitForFunction(()=>document.querySelector('.run-log').textContent.trim()==='42')
  await page.click('.close')
  await page.click('.launch')
  await page.waitForSelector('.options button')
  assert.deepEqual(errors,[])
  await context.close()
  console.log('Offline OK',width)
 }
 }finally{await context?.close()}
})()
