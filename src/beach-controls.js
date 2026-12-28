import {layouts} from './match-input.js'

// Keep physical and virtual switches separate. Releasing a thumb must not
// release a key that is still down, or fire a shot twice on pointercancel.
export function sandControls(game,layout=0){
 const map=layouts[layout]||layouts[0],held=new Map()
 const names=['up','down','left','right','run','pass','through','shoot']
 const extra={Space:'shoot',ShiftLeft:'run',ShiftRight:'run',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}
 let x=0,z=0,stick=null
 const pressed=key=>{for(const value of held.values())if(value===key)return true;return false}
 function axes(){
  const a=game.control
  a.x=+pressed('right')-pressed('left')||x
  a.z=+pressed('down')-pressed('up')||z
  a.run=pressed('run')
 }
 function toggle(id,key,down,cancel=false){
  if(!key)return
  const before=pressed(key)
  if(down)held.set(id,key)
  else held.delete(id)
  if(before!==pressed(key)){
   if(cancel&&key==='shoot'){game.control.held=false;game.control.power=0}
   else game.action(key,down)
  }
  axes()
 }
 function control(code,down){
  const key=extra[code]||names.find(k=>map[k]===code)
  if(held.has(code)!==down)toggle(code,key,down)
 }
 function release(){
  held.clear();x=z=0;stick=null;game.release()
 }
 function bind(node){
  const pad=node.querySelector('.sandStick'),knob=pad.firstElementChild
  function centre(){
   x=z=0;stick=null
   knob.style.transform=''
   axes()
  }
  function move(e){
   if(e.pointerId!==stick)return
   const r=pad.getBoundingClientRect()
   const dx=e.clientX-r.left-r.width/2,dz=e.clientY-r.top-r.height/2
   const range=Math.max(1,r.width*.33),d=Math.hypot(dx,dz)
   const k=d<4?0:1/Math.max(range,d)
   x=dx*k;z=dz*k
   knob.style.transform='translate('+x*range+'px,'+z*range+'px)'
   axes()
  }
  pad.onpointerdown=e=>{
   if(stick!=null)return
   pad.setPointerCapture(e.pointerId);stick=e.pointerId
   move(e)
  }
  pad.onpointermove=move
  pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{if(e.pointerId===stick)centre()}
  for(const b of node.querySelectorAll('[data-sand]')){
   b.onpointerdown=e=>{
    b.setPointerCapture(e.pointerId)
    toggle(e.pointerId,b.dataset.sand,true);b.classList.add('down')
   }
   b.onpointerup=b.onlostpointercapture=b.onpointercancel=e=>{
    if(!held.has(e.pointerId))return
    toggle(e.pointerId,b.dataset.sand,false,e.type!=='pointerup')
    if(!pressed(b.dataset.sand))b.classList.remove('down')
   }
  }
 }
 return {control,release,bind,axes}
}
