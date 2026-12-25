export const passTimes=[.4,.6,.9]

// The browser supplies physical codes. Keep the two hand positions separate:
// D is movement in one layout and a shot in the other.
export const layouts=[
 {up:'KeyW',left:'KeyA',down:'KeyS',right:'KeyD',pass:'KeyL',shoot:'Semicolon',loft:'KeyK',through:'KeyO',
  run:'KeyP',chip:'KeyI',finesse:'Comma',shield:'Slash',slow:'Period',power:'KeyJ',camera:'KeyU',flick:'Equal',skill:'ShiftRight'},
 {up:'ArrowUp',left:'ArrowLeft',down:'ArrowDown',right:'ArrowRight',pass:'KeyS',shoot:'KeyD',loft:'KeyA',through:'KeyW',
  run:'KeyE',chip:'KeyQ',finesse:'KeyZ',shield:'KeyC',slow:'KeyX',power:'KeyF',camera:'KeyR',flick:'Backquote',skill:'ShiftLeft'}
]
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
 m.pressed=new Map()
}

function gesture(m,code,knock){
 if(m.owner!==m.me||m.dead||m.foul||m.celebrate>0)return
 m.awaiting=false;m.hold=0
 const [x,z]=arrows[code],dx=m.cam?z:x,dz=m.cam?-x:z
 if(knock){m.pushBall(dx,dz,false);return}
 const p=m.me,s=Math.sin(p.face),c=Math.cos(p.face)
 const side=dx*c-dz*s,forward=dx*s+dz*c
 const first=m.gesture
 if(first&&first.forward&&first.until>=m.clock){
  if(forward<-.6)m.dribble('heel',1)
  else if(Math.abs(side)>.6)m.dribble('step',Math.sign(side))
  m.gesture=null
 }else if(forward>.7)m.gesture={forward:true,until:m.clock+.38}
 else if(forward<-.7)m.dribble('drag',1)
 else{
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
  if(action==='gesture'&&m.gesture?.code===code){
   m.dribble('body',m.gesture.side);m.gesture=null
  }else if(action&&action!=='gesture'&&action!=='skill')m.command(action,false,true)
  return
 }
 if(held.has(code))return
 if(arrows[code]&&(held.has(layout.skill)||ctrl)){
  held.set(code,'gesture')
  gesture(m,code,ctrl)
  return
 }
 const action=Object.keys(layout).find(name=>layout[name]===code)
 if(!action)return
 held.set(code,action)
 if(action!=='skill')m.command(action,true,true)
}
