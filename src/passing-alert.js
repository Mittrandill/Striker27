// One short passing warning per dispatch. Keep this on the saved incident:
// returning from a shop or reloading near the vehicle must not restart it.
export const defaultSiren=24

export function passingAlert(w,v,call){
 if(call.warned||!v.urgent||!v.rolling||v.speed<3||
    w.home||w.indoors||w.pastime||w.conversation||w.trip||w.station||w.recovery)return
 const {x,z,yaw}=v.point,c=w.c
 const dx=x-c.x,dz=z-c.z,range=Math.hypot(dx,dz)
 if(range>(c.driving?18:13))return
 // Don't call out to someone behind us or travelling on an adjacent street.
 const ahead=dz*Math.sin(yaw)-dx*Math.cos(yaw)
 if(ahead<.46*range||Math.abs(dx*Math.sin(yaw)+dz*Math.cos(yaw))>7)return
 call.warned=true
 return {range,side:dx*Math.cos(w.yaw)+dz*Math.sin(w.yaw),speed:v.speed}
}

// Soft, rounded single rise and fall with a quieter overtone. The vehicle
// keeps flashing its lights after the call. There is no timer or audio loop.
export function passingSound(ctx,out,contact,level){
 if(!contact||!(level>0))return
 const t=ctx.currentTime,{range,side,speed}=contact
 const volume=.068*Math.min(1,level/100)/(1+.006*range*range)
 const pan=ctx.createStereoPanner(),amp=ctx.createGain()
 pan.pan.value=Math.max(-.76,Math.min(.76,side/Math.max(6,range)))
 pan.connect(out);amp.connect(pan)
 const g=amp.gain
 g.setValueAtTime(0,t)
 g.linearRampToValueAtTime(volume*.74,t+.086)
 g.linearRampToValueAtTime(volume,t+.245)
 g.linearRampToValueAtTime(volume*.56,t+.482)
 g.linearRampToValueAtTime(0,t+.835)
 const source=ctx.createOscillator()
 source.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(4),new Float32Array([0,1,.096,.034])))
 const f=source.frequency,shift=Math.min(.035,speed/342)
 f.setValueAtTime(455*(1+shift),t)
 f.exponentialRampToValueAtTime(695*(1+shift),t+.244)
 f.exponentialRampToValueAtTime(718,t+.326)
 f.exponentialRampToValueAtTime(438*(1-shift),t+.739)
 source.connect(amp)
 source.onended=()=>{source.disconnect();amp.disconnect();pan.disconnect()}
 source.start(t);source.stop(t+.84)
}
