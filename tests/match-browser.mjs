import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

export async function matchBrowser(page,pic){
 // Run the real mixer offline so the test can't make noise on the user's device.
 const peak=await page.evaluate(async code=>{
  window.AudioContext=class extends OfflineAudioContext{
   constructor(){super(2,44100*3,44100)}
   async resume(){}
  }
  const url=URL.createObjectURL(new Blob([code+'\nexport {ctx}'],{type:'application/javascript'}))
  const mix=await import(url)
  URL.revokeObjectURL(url)
  mix.listen({sound:true,music:100,rain:100})
  mix.music('match');mix.windNoise(1,1);mix.sound('thunder')
  mix.sound('goal');mix.sound('attack')
  const rendered=await mix.ctx.startRendering()
  return [0,1].map(i=>rendered.getChannelData(i).slice(44100).reduce((n,v)=>Math.max(n,Math.abs(v)),0))
 },readFileSync('src/audio.js','utf8'))
 assert.deepEqual(peak,[0,0])
 await page.goto('http://127.0.0.1:5277/')
 await page.evaluate(()=>localStorage.setItem('s27.options',JSON.stringify({quality:1,sound:false})))
 await page.reload()
 const click=id=>page.locator('[data-act="'+id+'"]').first().click()
 await click('quick');await click('startmatch')
 await page.waitForSelector('#score')
 await page.keyboard.press('o')
 await page.waitForSelector('#kickoff',{state:'hidden'})
 await page.waitForFunction(()=>!document.querySelector('#score').textContent.includes('00:00'))
 await page.keyboard.press('c')
 await pic('league-camera',400)
 await page.keyboard.press('Escape')
 await click('options')
 const slider=page.locator('#crowdVolume')
 assert.equal(await slider.inputValue(),'0')
 await slider.fill('18');await click('saveopts')
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('s27.options')).crowd),18)
 console.log('Stadium bed silent in stereo, match controls, broadcast view and crowd volume saved')
}
