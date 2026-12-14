// Optional automated presentation check. Load Playwright from the agent's tooling.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const {writeFileSync,readFileSync}=require('node:fs')
const {createHash}=require('node:crypto')
const assert=require('node:assert/strict')
const digest=name=>createHash('sha256').update(readFileSync(name)).digest('hex')
;(async()=>{
  const browser=await chromium.launch()
  try {
    const results={}
    for(const name of ['Before','After']){
      const original=name==='Before'
      const file=name+'.html'
      const page=await browser.newPage({offline:true,viewport:{width:1280,height:720}})
      const errors=[],alerts=[]
      page.setDefaultTimeout(5000)
      page.on('pageerror',e=>errors.push(e.message))
      page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text())})
      page.on('dialog',async d=>{alerts.push(d.message());await d.accept()})
      await page.goto(pathToFileURL(resolve(file)).href)
      const click=id=>page.locator('#'+id).click()
      const post=async value=>{
        await page.fill('#entry',value)
        await page.locator('#composer button').click()
      }
      const greeting="<script>alert('Juniper rehearsal')</script>"
      await click('write')
      await post('Great tote!')
      await post(greeting)
      if(original) {
        await page.frameLocator('#feed iframe').first().locator('aside').waitFor()
        await page.waitForFunction(()=>document.querySelectorAll('#feed iframe').length===2)
      } else {
        assert.deepEqual(await page.locator('.reviewText').allTextContents(),[greeting,'Great tote!'])
        assert.equal(await page.locator('#feed iframe,#feed script').count(),0)
      }
      await click('track')
      assert.deepEqual(alerts,original?['Juniper rehearsal']:[])
      await page.fill('#orderNumber',"'")
      assert.match(await page.innerText('#response'),original?/syntax error/:/Order not found/)
      if(original) {
        await page.locator('#presenter summary').click()
        await click('expose')
        assert.equal(await page.locator('#matches .order').count(),3)
        await page.locator('#presenter summary').click()
        await page.getByRole('button',{name:'Before',exact:true}).click()
        assert.match(await page.innerText('#paper'),/Staff only/)
      } else {
        await page.fill('#orderNumber','JS-1043')
        assert.equal(await page.locator('#matches article').count(),0)
        await page.fill('#orderNumber','JS-1042')
        assert.match(await page.innerText('#paper'),/\$48\.00/)
        assert.doesNotMatch(await page.innerText('#paper'),/Staff only/)
        await click('restart')
        await post(greeting)
        assert.equal(await page.innerText('.reviewText'),greeting)
        assert.deepEqual(alerts,[])
      }
      assert.deepEqual(errors,[])
      results[name]=digest(file)
      console.log(name,'passed, alerts:',alerts.length)
      await page.close()
    }
    writeFileSync('browser-check.json',JSON.stringify(results))
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
