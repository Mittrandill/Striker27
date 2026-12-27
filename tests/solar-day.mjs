import assert from 'node:assert/strict'
import {Climate,forecast} from '../src/climate.js'
import {makePlayer} from '../src/career.js'
import {upgradeCareer} from '../src/career-upgrade.js'

const c=makePlayer()
c.climate={sky:0,season:1,time:1}
c.date=23*60
upgradeCareer(c)
assert.equal(c.climate.time,undefined)
assert.equal(c.climate.season,1)
const summer=forecast(c)
assert.equal(summer.daylight,0)
assert.equal(summer.light,'Gece')
c.climate.season=3
const winter=forecast(c)
assert.ok(summer.sunrise+120<winter.sunrise)
assert.ok(winter.sunset+180<summer.sunset)
for(const season of [0,1,2,3])for(let sky=0;sky<7;sky++){
 c.climate={season,sky,time:1}
 const {sunrise,sunset}=forecast(c)
 for(const [minute,sun] of [[1380,0],[1439,0],[1441,0],[760,1],[sunrise-57,0],[sunset+61,0]]){
  c.date=minute
  assert.equal(forecast(c).daylight,sun,season+' '+sky+' '+minute)
 }
 const sample=t=>forecast({...c,date:t})
 assert.ok(sample(sunrise-15).daylight<sample(sunrise+15).daylight)
 assert.ok(sample(sunset-15).daylight>sample(sunset+15).daylight)
 assert.ok(Math.abs(sample(sunset).sunY)<1e-6)
 assert.ok(Math.abs(sample(sunrise).sunY)<1e-6)
 c.date=690
 const clock=new Climate(c)
 c.date=1380
 clock.update(c,1/60)
 assert.equal(clock.now.daylight,0)
 c.date+=780
 clock.update(c,1/60)
 assert.equal(clock.now.daylight,1)
}
let yesterday
for(let day=0;day<=56;day++){
 const today=forecast({date:day*1440+1380})
 assert.equal(today.season,Math.floor(day/7)%4)
 if(yesterday){
  assert.ok(Math.abs(yesterday.sunrise-today.sunrise)<30)
  assert.ok(Math.abs(yesterday.sunset-today.sunset)<30)
 }
 yesterday=today
}
console.log('Sunrise, sunset, 23:00, day rollover, eight seasons, old overrides, sleep and all skies passed')
