import {gameDirection} from './head-view.js'
export const passTimes=[.4,.6,.9]

// The browser supplies physical codes. Keep the two hand positions separate:
// D is movement in one layout and a shot in the other.
export const layouts=[
 {up:'KeyW',left:'KeyA',down:'KeyS',right:'KeyD',pass:'KeyL',shoot:'Semicolon',loft:'KeyK',through:'KeyO',
  run:'KeyP',chip:'KeyI',finesse:'Comma',shield:'Slash',slow:'Period',power:'KeyJ',camera:'KeyU',flick:'Equal',skill:'ShiftRight'},
 {up:'ArrowUp',left:'ArrowLeft',down:'ArrowDown',right:'ArrowRight',pass:'KeyS',shoot:'KeyD',loft:'KeyA',through:'KeyW',
  run:'KeyE',chip:'KeyQ',finesse:'KeyZ',shield:'KeyC',slow:'KeyX',power:'KeyF',camera:'KeyR',flick:'Backquote',skill:'ShiftLeft'}
]
// Keep match directions and the chosen shot key in individual free kicks.
// Pointer controls send arrow codes too, so D can never aim while charging.
export function practiceTurn(keys,layout=0){
 const right=keys.ArrowRight||layout===0&&keys.KeyD
 const left=keys.ArrowLeft||layout===0&&keys.KeyA
 return +!!right-+!!left
}
export function practiceKick(g,keys,layout,code,down){
 const shoot=layouts[layout].shoot
 const turn=practiceTurn(keys,layout)
 keys[code]=down
 const direction=practiceTurn(keys,layout)
 if(down&&direction&&direction!==turn)g.turn(direction*.084)
 if(code==='Space'||code==='KeyK'||code===shoot){
  if(down||!keys.Space&&!keys.KeyK&&!keys[shoot])g.shoot(down)
 }
}

const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}
const english={Semicolon:';',Comma:',',Period:'.',Slash:'/',Equal:'=',Backquote:'`'}
const turkish={Semicolon:'Ş',Comma:'Ö',Period:'Ç',Slash:'.',Equal:'-',Backquote:'"'}
export function keyNames(index,map,locale=globalThis.navigator?.language){
 const labels=locale?.startsWith('tr')?turkish:english
 const keys={move:index?'Oklar':'WASD',skill:index?'Sol Shift':'Sağ Shift'}
 for(const [action,code] of Object.entries(layouts[index])){
  if(action==='skill')continue
  const label=map?.get(code)
  // Only simple printable legends are inserted in the HUD.
  keys[action]=label&&/^[\p{L}\d;,.\/=`"'-]$/u.test(label)?label.toUpperCase():labels[code]||code.slice(3)
 }
 return keys
}

// These are virtual buttons used by the touch stick and recorded simulations.
// Keyboard events enter through keyboard() only.
export const buttons={
 KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',ShiftLeft:'run',ShiftRight:'run',
 ArrowLeft:'left',ArrowUp:'up',ArrowDown:'down',ArrowRight:'right',
 KeyJ:'pass',KeyX:'pass',KeyK:'shoot',Space:'shoot',KeyO:'loft',KeyU:'through',
 KeyE:'shield',KeyV:'chip',KeyQ:'finesse',KeyZ:'driven',KeyF:'slide',KeyC:'camera',KeyL:'feint'
}

export function releaseInput(m){
 m.keys={};m.charge=0;m.queued=m.request=m.passLoad=m.pendingShot=m.gesture=m.modifier=null
 m.skillTap=m.firstMove=null
 m.pressed=new Map()
}

function gesture(m,code,knock){
 if(m.owner!==m.me||m.dead||m.foul||m.celebrate>0)return
 m.awaiting=false;m.hold=0
 const [x,z]=arrows[code],{x:dx,z:dz}=gameDirection(m,x,z)
 if(knock){m.pushBall(dx,dz,false);return}
 const p=m.me,s=Math.sin(p.face),c=Math.cos(p.face)
 const side=dx*c-dz*s,forward=dx*s+dz*c
 const first=m.firstMove
 const k=Math.sign(side)
 const dir=Math.abs(side)>.65?'side':forward>0?'up':'down'
 if(first&&first.until>=m.clock){
  const kind=first.dir==='up'?(dir==='down'?'heel':dir==='side'?'step':null):
   first.dir==='down'?(dir==='up'?'vcut':dir==='side'?'spin':null):
   dir==='up'?'elastic':dir==='side'&&first.k!==k?'switch':null
  if(kind){
   m.dribble(kind,dir==='side'?k:first.k?-first.k:p.foot,true)
   m.firstMove=m.gesture=null
   return
  }
 }
 m.firstMove={dir,k:dir==='side'?k:0,until:m.clock+(dir==='up'?.38:.246)}
 m.gesture=null
 if(dir==='down')m.dribble('drag',p.foot)
 else if(dir==='side'){
  // A short flick is a body feint. Holding that same side rolls the ball.
  m.gesture={code,side:Math.sign(side),until:m.clock+.135}
 }
}
export function advanceInput(m){
 if(m.gesture&&m.clock>=m.gesture.until){
  if(m.gesture.side)m.dribble('roll',m.gesture.side)
  m.gesture=null
 }
 if(m.pendingShot&&m.clock>=m.pendingShot.at)m.finishShot(false)
}

export function keyboard(m,index,code,down,ctrl=false){
 const layout=layouts[index]
 const held=m.pressed
 if(!down){
  const action=held.get(code)
  held.delete(code)
  if((action==='left'||action==='right')&&[...held.values()].includes(action))return
  if(action==='gesture'&&m.gesture?.code===code){
   m.dribble('body',m.gesture.side);m.gesture=null
  }else if(action==='skill'){
   if(m.skillTap!=null&&m.clock-m.skillTap<.31){
    m.command('feint',true,true);m.command('feint',false,true)
   }
   m.skillTap=m.firstMove=null
  }else if(action&&action!=='gesture')m.command(action,false,true)
  return
 }
 if(held.has(code))return
 if(m.dead?.turn&&(code==='ArrowLeft'||code==='ArrowRight')){
  const action=code==='ArrowLeft'?'left':'right'
  held.set(code,action)
  m.command(action,true,true)
  return
 }
 if(arrows[code]&&(held.has(layout.skill)||ctrl)){
  m.skillTap=null
  held.set(code,'gesture')
  gesture(m,code,ctrl)
  return
 }
 const action=Object.keys(layout).find(name=>layout[name]===code)
 if(!action)return
 held.set(code,action)
 if(action==='skill')m.skillTap=m.clock
 else m.command(action,true,true)
}
