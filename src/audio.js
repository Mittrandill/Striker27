let gusts,showers,ctx,bus,bg,amb,noise,beat=0,when=0,mode='menu',next=0
function gain(to,v){
 const g=ctx.createGain();g.connect(to);g.gain.value=v;return g
}
export function listen(opts){
 if(!window.AudioContext)return
 if(!ctx){
  ctx=new AudioContext()
  const limiter=ctx.createDynamicsCompressor();limiter.connect(ctx.destination)
  bus=gain(limiter,.66);bg=gain(bus,.27);amb=gain(bus,0)
  noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter()
  s.buffer=noise;s.loop=true;f.type='lowpass';f.frequency.value=790;s.connect(f);f.connect(amb);s.start()
  gusts=gain(bus,0);showers=gain(bus,0)
  for(const [output,freq] of [[gusts,260],[showers,3700]]){
   const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
   source.buffer=noise;source.loop=true;filter.frequency.value=freq
   filter.type='bandpass';filter.Q.value=.64
   source.connect(filter);filter.connect(output);source.start()
  }
  const l=ctx.createOscillator();l.frequency.value=.18;l.connect(gain(f.frequency,302));l.start()
 }
 ctx.resume().catch(()=>{})
 bus.gain.setTargetAtTime(opts.sound&&!document.hidden?.76:0,ctx.currentTime,.06)
 bg.gain.setTargetAtTime(opts.music/180,ctx.currentTime,.12)
}
function tone(f,v,d,t,end=f,type='sine',out=bus,attack=.005){
 const o=ctx.createOscillator(),g=gain(out,0)
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d*.83)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+d+attack)
 o.connect(g);o.start(t);o.stop(t+d+attack+.05)
}
function hiss(f,v,d,t){
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=gain(bus,0)
 src.buffer=noise;filter.frequency.value=f;filter.type='bandpass';filter.Q.value=1.5
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d)
 src.connect(filter);filter.connect(g);src.start(t,Math.random());src.stop(t+d)
}
let lastAir=-1
export function windNoise(wind,rain,inside=false){
 if(!ctx||ctx.currentTime-lastAir<.18)return
 lastAir=ctx.currentTime
 const attenuation=inside?.16:1
 gusts.gain.setTargetAtTime(wind*.36*attenuation,lastAir,.29)
 showers.gain.setTargetAtTime(rain*.164*attenuation,lastAir,.23)
}
export function sound(k){
 if(!ctx)return
 const t=ctx.currentTime
 if(k==='kick'){tone(176,.43,.31,t,34);hiss(850,.37,.13,t)}
 if(k==='splash'){hiss(378,.44,.56,t);hiss(2450,.32,.79,t+.051);tone(112,.087,.27,t,48)}
 if(k==='stroke'){hiss(1120,.16,.38,t);hiss(388,.23,.31,t+.034)}
 if(k==='thunder'){hiss(126,.87,2.7,t);hiss(59,1.6,2.49,t+.24);tone(71,.18,2.24,t,26)}
 if(k==='sand'||k==='sandRun'){
  const v=(k==='sandRun'?1.45:1)*(.78+.38*Math.random())
  hiss(475,.109*v,.171,t);hiss(2720,.075*v,.203,t+.039);tone(78,.021*v,.11,t,34)
 }
 if(k==='wade'){hiss(760,.156,.263,t);hiss(2920,.093,.185,t+.078)}
 if(k==='crunch'||k==='snowLand'){
  const weight=(k==='snowLand'?1.6:1)*(.88+.24*Math.random())
  hiss(338,.149*weight,.21,t);hiss(1460,.123*weight,.18,t+.025)
  hiss(2940,.059*weight,.103,t+.079);tone(73,.032*weight,.184,t,31)
 }
 if(k==='walk'){tone(82,.043,.14,t,38);hiss(450,.106,.18,t)}
 if(k==='run'){tone(97,.068,.12,t,41);hiss(583,.142,.124,t)}
 if(k==='land'){tone(109,.11,.21,t,33);hiss(524,.18,.155,t);hiss(331,.09,.121,t+.043)}
 if(k==='denied'){tone(244,.11,.18,t,121);tone(190,.1,.17,t+.16,94)}
 if(k==='hit'){tone(660,.12,.2,t);tone(880,.08,.25,t+.08)}
 if(k==='go'){tone(540,.082,.15,t,321);tone(845,.065,.24,t+.046)}
 if(k==='hover')tone(472,.053,.063,t,399)
 if(k==='whistle'){for(const f of [2180,2295])tone(f,.052,.51,t,f*1.03)}
 if(k==='goal'){hiss(780,.82,2.6,t);hiss(1460,.73,3.5,t+.21);tone(62,.32,.93,t,38)}
}
export function music(zone){
 if(!ctx||document.hidden)return
 const t=ctx.currentTime
 if(zone!==mode||!next){mode=zone;next=t+1;amb.gain.setTargetAtTime(zone==='match'?.41:zone==='street'?.064:.013,t,.38)}
 if(zone==='menu')windNoise(0,0)
 if(zone==='match'||when>t+.08)return
 const n=Math.max(t+.012,when)
 const f=[55,65.405,49,43.65][Math.floor(beat/16)%4]
 const high=mode==='menu'||mode==='cafe'||mode==='gym'
 if(beat%16===0){
  for(const mul of [2,3,4.002,6,9])tone(f*mul,.068,5.6,n,f*mul*.998,'triangle',bg,.26)
 }
 if([0,3,6,10,12,14].includes(beat%16))tone(f*[4,6,8,9,12,16,8][beat%7],.095,1.32,n,f*[4,6,8,9,12,16,8][beat%7],'sine',bg)
 if(high){
  if(beat%4===0){tone(166,.46,.33,n,36,'sine',bg);tone(f,.27,.79,n+.09,f,'triangle',bg)}
  if(beat%8===4)tone(320,.07,.2,n,110,'triangle',bg)
 }
 beat++;when=n+(high?.148:.262)
}
