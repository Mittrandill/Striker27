import assert from 'node:assert/strict'
import {keyboard,layouts,buttons} from '../src/match-input.js'

export function random(seed){
 return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
export function input(m,roll,n,control,charge=false){
 const p=m.me,b=m.ball
 const attack=(m.owner||m.last)?.side===0
 const target=m.receiver===p?m.target:!attack?b:m.owner===p?{x:0,z:-49}:
  {x:p.j===8?-13:b.x*.38,z:Math.max(-44,b.z-7)}
 const x=target.x-p.x,z=target.z-p.z
 const release=()=>{
  const check=m.passLoad&&!m.dead&&!m.me.stun&&!m.me.challenge&&m.owner===m.me
  const guide=m.passGuide
  keyboard(m,control.layout,control.code,false)
  control.code=null
  if(check){
   assert.ok(m.last===m.me&&m.receiver===guide.q,'pass left the previewed lane')
   const alignment=(b.vx*guide.x+b.vz*guide.z)/(Math.hypot(b.vx,b.vz)*Math.hypot(guide.x,guide.z))
   assert.ok(alignment>.94,'pass left the indicated direction')
   control.sent++
  }
 }
 const press=code=>{
  if(charge&&['KeyJ','KeyU','KeyO'].includes(code)){
   control.code=layouts[control.layout][buttons[code]]
   keyboard(m,control.layout,control.code,true)
   control.until=n+(n+control.seed)%Math.round(10*m.passSeconds+2)
   if(control.until===n)release()
  }else{m.key(code,true);m.key(code,false)}
 }
 m.keys.up=z<-.9;m.keys.down=z>.9;m.keys.right=x>.95;m.keys.left=x<-.95
 m.keys.run=Math.hypot(x,z)>5&&m.stamina>15
 if(control.code){
  if(n>=control.until)release()
  return
 }
 if(m.foul||m.celebrate>0||m.dead?.run!=null)return
 if(m.dead){
  if(m.owner===p&&!m.dead.choice&&m.dead.age>.38)press(p.z<-27?'Space':'KeyJ')
  return
 }
 if(m.owner===p&&p.age>.22){
  const threat=m.players.some(o=>o.side&&Math.hypot(o.x-p.x,o.z-p.z)<4.4)
  if(p.z<-30&&Math.abs(p.x)<13)m.shoot(p,.38+roll()*.38,m.input(),roll()<.24)
  else if(threat&&m.skill<=0&&roll()<.23)press('KeyL')
  else if(threat||p.age>1.4)press(Math.abs(p.x)>12&&p.z<-23?'KeyO':roll()<.3?'KeyU':'KeyJ')
 }else if(m.owner?.side&&Math.hypot(x,z)<1.81)press(roll()<.2?'KeyF':'Space')
 else if(m.receiver===p&&b.y>1.1&&p.z<-26&&n%3===0)press('Space')
}
