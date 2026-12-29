import {defaultSiren,passingSound} from './passing-alert.js'
let sirenLevel=0,nextAlert=0
let gusts,showers,rainMix,rainFilter,ctx,bus,bg,amb,noise,beat=0,when=0,mode='menu',next=0
let stadiumBus,stands,terraces,pitchBus,practiceBus,musicLevel=0,crowdReady,fieldReady
let voiceBus,analysisBus,duck,voice,voiceLevel=0,analysisLevel=0
let terraceReady,concourse
const speaking=new Set()
const clips={},loops=new Map(),lastContact=new Map(),variants=new Map()
let liveCue,reactAfter=0,pressureAfter=0,nextCheck=0,excitement=0,pan=0,pressing=false
const inStadium=zone=>zone==='match'||zone==='break'||zone==='result'||zone==='summary'
const whistles=new Set()

async function decodeClip(name,src){
 try{
  const bytes=Uint8Array.from(atob(src.slice(src.indexOf(',')+1)),c=>c.charCodeAt(0))
  // Keep the long mono speech bank at its native rate. A device
  // running at 48 or 96 kHz needn't hold multiple copies of every word.
  const decoder=name==='spiker'&&typeof OfflineAudioContext==='function'?new OfflineAudioContext(1,1,24000):ctx
  clips[name]=await decoder.decodeAudioData(bytes.buffer)
  if(mode==='match')startFans()
 }catch(e){console.warn('Stadyum sesi yüklenemedi',name,e)}
}
// Share the existing contact bank without decoding the crowd or the
// commentators just because a player has walked into the practice area.
export function loadField(src){
 if(ctx&&src)return fieldReady??=decodeClip('field',src)
}
function loadTerrace(src){
 return terraceReady??=decodeClip('terrace',src)
}
// Reuse the match recording, muffled by the outer wall. A visit to the
// shop should never decode the commentator or start the match sound mix.
export function outsideStands(distance,src,options,attendance){
 if(!ctx)return
 const t=ctx.currentTime
 if(distance==null||!attendance||document.hidden||!options.sound||options.ambience===0){
  if(concourse){
   concourse.out.gain.setTargetAtTime(0,t,.068)
   concourse.source.stop(t+.39)
   concourse=null
  }
  return
 }
 if(!clips.terrace){loadTerrace(src);return}
 if(!concourse){
  const source=ctx.createBufferSource(),wall=ctx.createBiquadFilter(),out=gain(bus,0)
  source.buffer=clips.terrace;source.loop=true
  source.connect(wall);wall.connect(out);wall.type='lowpass'
  source.onended=()=>{source.disconnect();wall.disconnect();out.disconnect()}
  source.start()
  concourse={source,wall,out,next:0}
 }
 if(t<concourse.next)return
 const open=Math.max(0,1-distance/38)
 // Let the same groups that fill the seats build up the crowd sound.
 const level=Math.sqrt(attendance)*(options.ambience??50)/100
 concourse.out.gain.setTargetAtTime((.038+.263*open*open)*level,t,.24)
 concourse.wall.frequency.setTargetAtTime(360+4200*open**3,t,.16)
 concourse.next=t+.092
}
export function loadStands(sources){
 if(!ctx)return
 // Decode the embedded recordings once. A missing effect mustn't silence the fans.
 return crowdReady??=Promise.all(Object.entries(sources).map(([name,src])=>name==='field'?loadField(src):name==='terrace'?loadTerrace(src):decodeClip(name,src)))
}

function startFans(){
 // The two recordings wrap at different times. Keep their playheads on pause.
 for(const [id,level] of [['terrace',.44],['supporters',.23]]){
  if(!clips[id]||loops.has(id))continue
  const source=ctx.createBufferSource(),stereo=ctx.createStereoPanner(),out=gain(stereo,0)
  stereo.connect(terraces)
  stereo.pan.value=id==='terrace'?pan:0
  source.buffer=clips[id];source.loop=true;source.connect(out)
  source.start();out.gain.setTargetAtTime(level*(1+.75*excitement),ctx.currentTime,.28)
  loops.set(id,{source,out,level,stereo})
 }
}
function fadeCue(t,fade=.075){
 if(!liveCue)return
 liveCue.out.gain.setTargetAtTime(0,t,fade)
 liveCue.source.stop(t+6*fade)
 liveCue=null
}
export function cutReplaySound(blend=false){
 if(!ctx)return
 fadeCue(ctx.currentTime,blend?.23:.075)
 reactAfter=0
 lastContact.clear()
}
function stadiumMode(zone,t,previous){
 stadiumBus.gain.cancelScheduledValues(t)
 if(previous==='result'){
  // The final whistle may still be scheduled. Restart the stands with
  // fresh sources even when the result panel has been open for a while.
  for(const source of whistles)source.stop(t)
  for(const {source} of loops.values())source.stop(t)
  loops.clear()
  stopComment();cutReplaySound()
  excitement=pan=0
 }
 if(zone==='result'){
  // Let the whistle and the stands carry over the results screen once.
  finalWhistle(t)
  stadiumBus.gain.setTargetAtTime(0,t+1.55,.59)
  for(const {source} of loops.values())source.stop(t+5.8)
  return
 }
 const playing=zone==='match'
 if(!playing)stopComment()
 stadiumBus.gain.setTargetAtTime(playing?1:0,t,playing?.12:.045)
 if(playing){startFans();return}
 fadeCue(t)
 reactAfter=nextCheck=excitement=pan=0
 pressing=false
 lastContact.clear()
 for(const {source,out,level,stereo} of loops.values()){
  if(zone==='break'){
   out.gain.setTargetAtTime(level,t,.18)
   stereo.pan.setTargetAtTime(0,t,.18)
  }
  else source.stop(t+.35)
 }
 if(zone!=='break'){loops.clear();pressureAfter=0}
}
function cue(id,bus,level,t,position){
 if(!clips[id])return
 fadeCue(t)
 const source=ctx.createBufferSource(),stereo=ctx.createStereoPanner(),out=gain(stereo,level)
 stereo.pan.value=position;stereo.connect(bus)
 source.buffer=clips[id];source.connect(out);source.start(t+.07)
 liveCue={source,out}
 source.onended=()=>{if(liveCue?.source===source)liveCue=null}
}
function variant(group,count){
 const n=((variants.get(group)??-1)+1)%count
 variants.set(group,n)
 return n
}
function reaction(k,t,{side=0,weight=1,pan=0}={}){
 if(mode!=='match'||k!=='goal'&&t<reactAfter)return
 pressureAfter=t+8
 reactAfter=t+(k==='goal'?6:2.2)
 if(k==='goal')cue(side?'away':'roar',stands,(side?.83:1.18)*weight,t,pan)
 else if(k==='save')cue('save',stands,.69*weight,t,pan)
 else cue(variant('miss',2)?'close':'gasp',stands,.71*weight,t,pan)
}
export function updateStadium(crowd){
 if(!ctx||mode!=='match'||ctx.currentTime<nextCheck)return
 const t=ctx.currentTime
 nextCheck=t+.1
 if(crowd.pressure&&!pressing&&t>=pressureAfter){
  cue('pressure',terraces,.48,t,crowd.pan)
  pressureAfter=t+11
 }
 pressing=crowd.pressure
 // Keep the quieter spectators wide. Only the louder stand follows play.
 if(Math.abs(crowd.pan-pan)>.025){
  pan=crowd.pan
  loops.get('terrace')?.stereo.pan.setTargetAtTime(pan,t,.34)
 }
 const energy=crowd.energy
 if(Math.abs(energy-excitement)<.025)return
 const tau=energy<0?.22:energy>excitement?.32:1.45
 excitement=energy
 for(const {out,level} of loops.values())out.gain.setTargetAtTime(level*(1+.75*energy),t,tau)
}
function gain(to,v){
 const g=ctx.createGain();g.connect(to);g.gain.value=v;return g
}
export function stopComment(){
 if(!voice)return
 const t=ctx.currentTime
 for(const part of speaking){
  part.out.gain.setTargetAtTime(0,t,.016)
  part.source.stop(t+.09)
 }
 voice=null
 duck.gain.cancelScheduledValues(t)
 duck.gain.setTargetAtTime(1,t,.12)
}
// Keep a full final syllable when a save follows a short shot call.
export function speechDelay(current,t,priority,analysis){
 if(current&&t<current.until+.16&&priority<5&&
    (analysis||priority<=current.priority||priority<3&&!current.analysis))return false
 const tail=(current?.until??0)-t
 const grace=priority===5?.13:priority===4&&current?.priority===3?.34:.23
 return tail>0&&tail<grace?tail:0
}
// Immediate play can interrupt analysis. Let the last syllable finish
// for a rapid exchange without playing two voices over each other.
export function comment(start,end,priority,analysis=false){
 const level=analysis?analysisLevel:voiceLevel
 if(!clips.spiker||!level||mode!=='match'||document.hidden)return false
 const t=ctx.currentTime
 const wait=speechDelay(voice,t,priority,analysis)
 if(wait===false)return false
 if(!wait)stopComment()
 const source=ctx.createBufferSource(),out=gain(analysis?analysisBus:voiceBus,1)
 source.buffer=clips.spiker;source.connect(out)
 const at=t+.055+wait,until=at+end-start
 source.start(at,start,end-start)
 const part=voice={source,out,priority,until,analysis}
 speaking.add(part)
 source.onended=()=>{speaking.delete(part);source.disconnect();out.disconnect()}
 duck.gain.cancelScheduledValues(t)
 duck.gain.setTargetAtTime(1-Math.min(.34,level*.51),t,.085)
 duck.gain.setTargetAtTime(1,until-.06,.24)
 return at-t
}
export function listen(opts){
 if(!window.AudioContext)return
 if(!ctx){
  ctx=new AudioContext()
  const limiter=ctx.createDynamicsCompressor();limiter.connect(ctx.destination)
  bus=gain(limiter,.66);bg=gain(bus,.27);amb=gain(bus,0)
  stadiumBus=gain(bus,0);duck=gain(stadiumBus,1)
  stands=gain(duck,0);terraces=gain(duck,0);voiceBus=gain(bus,0);analysisBus=gain(bus,0)
  pitchBus=gain(stadiumBus,((opts.pitchVolume??78)/100)**1.5)
  practiceBus=gain(bus,0)
  noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter()
  s.buffer=noise;s.loop=true;f.type='lowpass';f.frequency.value=790;s.connect(f);f.connect(amb);s.start()
  gusts=gain(bus,0)
  const wind=ctx.createBufferSource(),low=ctx.createBiquadFilter()
  wind.buffer=noise;wind.loop=true;low.frequency.value=260
  low.type='bandpass';low.Q.value=.64
  wind.connect(low);low.connect(gusts);wind.start(0,1.2)
  rainMix=gain(bus,0);showers=gain(rainMix,0)
  rainFilter=ctx.createBiquadFilter()
  rainFilter.type='lowpass';rainFilter.frequency.value=1850;rainFilter.Q.value=-3
  rainFilter.connect(showers)
  const rain=ctx.createBufferSource()
  rain.buffer=rainfall(ctx);rain.loop=true;rain.connect(rainFilter);rain.start()
  const l=ctx.createOscillator();l.frequency.value=.18;l.connect(gain(f.frequency,302));l.start()
 }
 ctx.resume().catch(()=>{})
 bus.gain.setTargetAtTime(opts.sound&&!document.hidden?.76:0,ctx.currentTime,.06)
 sirenLevel=opts.sound?(opts.sirenVolume??defaultSiren):0
 voiceLevel=opts.sound?(opts.commentary??62)/100:0
 analysisLevel=opts.sound?(opts.analyst??58)/100:0
 voiceBus.gain.setTargetAtTime(voiceLevel,ctx.currentTime,.04)
 analysisBus.gain.setTargetAtTime(analysisLevel,ctx.currentTime,.04)
 if(!(voice?.analysis?analysisLevel:voiceLevel)||document.hidden)stopComment()
 terraces.gain.setTargetAtTime((opts.ambience??50)/100,ctx.currentTime,.08)
 pitchBus.gain.setTargetAtTime(((opts.pitchVolume??78)/100)**1.5,ctx.currentTime,.025)
 practiceBus.gain.setTargetAtTime(.82*((opts.pitchVolume??78)/100)**1.5,ctx.currentTime,.025)
 musicLevel=opts.music/180
 stands.gain.setTargetAtTime((opts.crowd??30)/100,ctx.currentTime,.05)
 bg.gain.setTargetAtTime(inStadium(mode)?0:musicLevel,ctx.currentTime,.12)
 rainMix.gain.setTargetAtTime(((opts.rain??60)/100)**1.5,ctx.currentTime,.09)
}

// Low, diffuse patter plus individual soft impacts. Wrap each tail across
// the buffer boundary and keep all synthesis off the animation thread.
export function rainfall(context){
 const rate=context.sampleRate,n=rate*9,buffer=context.createBuffer(2,n,rate)
 const left=buffer.getChannelData(0),right=buffer.getChannelData(1)
 const fade=1-Math.exp(-2*Math.PI*960/rate)
 let a=0,b=0
 for(let i=0;i<n;i++){
  const common=Math.random()-.5
  a+=fade*(common+Math.random()-.5-a)
  b+=fade*(common+Math.random()-.5-b)
  const envelope=Math.min(1,i/(rate*.14),(n-1-i)/(rate*.14))
  left[i]=a*envelope;right[i]=b*envelope
 }
 for(let i=0;i<630;i++){
  const start=Math.floor(Math.random()*n),pan=Math.random(),volume=.02+.15*Math.random()**3
  const pitch=(390+Math.random()*1130)*2*Math.PI/rate,duration=rate*(.018+.031*Math.random())
  for(let j=0;j<duration;j++){
   const t=j/duration,k=(start+j)%n
   const v=volume*Math.sin(pitch*j*(1+.19*t))*Math.min(1,t*20)*(1-t)**3
   left[k]+=v*(1-pan);right[k]+=v*pan
  }
 }
 return buffer
}
function tone(f,v,d,t,end=f,type='sine',out=bus,attack=.005){
 const o=ctx.createOscillator(),g=gain(out,0)
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d*.83)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+d+attack)
 o.connect(g);o.start(t);o.stop(t+d+attack+.05)
}
function hiss(f,v,d,t,out=bus,attack=.004){
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=gain(out,0)
 src.buffer=noise;filter.frequency.value=f;filter.type='bandpass';filter.Q.value=1.5
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 src.connect(filter);filter.connect(g);src.start(t,Math.random());src.stop(t+d)
}
// A single wave: a low body, a short foam crest and individual bubbles
// as the water draws back. Leave actual quiet between neighbouring waves.
export function breakingWater(context,random=Math.random){
 const rate=context.sampleRate,n=Math.round(rate*3.38),buffer=context.createBuffer(2,n,rate)
 const slow=1-Math.exp(-2*Math.PI*87/rate)
 const mid=1-Math.exp(-2*Math.PI*623/rate)
 const fast=1-Math.exp(-2*Math.PI*2140/rate)
 const pulse=(d,w)=>1/(1+(d/w)**2)
 const spread=.16+.41*random()
 for(let j=0;j<2;j++){
  const data=buffer.getChannelData(j),edge=.79+j*spread
  let low=0,core=0,top=0,air=0
  for(let i=0;i<n;i++){
   const r=random()*2-1,t=i/rate,d=t-edge
   low+=slow*(r-low)
   core+=mid*(r-core)
   top+=fast*(r-top)
   air+=.00076*(r-air)
   const body=pulse(d,.36)+.54*pulse(d-.97,.43)
   const foam=pulse(d-.29,.48)+.42*pulse(d-.77,.25)
   const env=Math.min(1,t*3,(n-1-i)/(.66*rate))*(1+4*air)
   data[i]=env*(body*(core-low)*.489+foam*(top-core)*.17)
  }
  for(let i=0;i<156;i++){
   const at=Math.floor(rate*(edge+.09+1.333*random()**1.74))
   const step=2*Math.PI/rate*(320+random()**2*1270),level=.018+.149*random()**2
   const duration=Math.floor(rate*(.015+.078*random()))
   for(let k=0;k<duration;k++){
    const u=k/duration
    data[at+k]+=Math.sin(step*k*(1+.42*u))*level*Math.min(1,19*u)*(1-u)**3
   }
  }
 }
 return buffer
}
let sea,nextWave=0,lastWave=-1
export function waterfront(distance,wind,speed,crest){
 if(!ctx||ctx.currentTime-lastWave<.131)return
 const now=ctx.currentTime
 lastWave=now
 const strength=Math.max(0,1-distance/15)**2
 if(!strength||inStadium(mode)||document.hidden){
  if(sea?.audible){
   sea.out.gain.setTargetAtTime(0,now,.19)
   sea.audible=false
  }
  return
 }
 sea??={out:gain(bus,0),sample:breakingWater(ctx)}
 sea.audible=true
 const moving=Math.min(1,speed/4.9)
 const level=strength*(.124+wind*.049+moving*.031)
 sea.out.gain.setTargetAtTime(level,now,.265)
 if(now<nextWave||crest<-.011&&now<nextWave+.925&&!moving)return
 const src=ctx.createBufferSource(),pan=ctx.createStereoPanner()
 pan.pan.value=(Math.random()-.5)*.93
 src.buffer=sea.sample
 src.playbackRate.value=.858+Math.random()*.36+moving*.14
 src.connect(pan);pan.connect(sea.out);src.start()
 nextWave=now+2.62+Math.random()*1.39-moving*1.346
}

let lastAir=-1
export function windNoise(wind,rain,inside=false,canopy=0){
 if(!ctx||ctx.currentTime-lastAir<.18)return
 lastAir=ctx.currentTime
 const attenuation=inStadium(mode)?0:inside?.16:1
 gusts.gain.setTargetAtTime(wind*.195*attenuation,lastAir,.38)
 rainFilter.frequency.setTargetAtTime(inside?720:1850-860*canopy,lastAir,.23)
 showers.gain.setTargetAtTime(attenuation?rain*.19*(inside?.32:1-.35*canopy):0,lastAir,.42)
}
let motor
// A six-cylinder four-stroke fires three times per revolution. A second
// oscillator follows crank order, while intake and tyres use filtered air.
function motorVoice(){
 const out=gain(bus,0),nodes=[]
 function engine(coeffs){
  const osc=ctx.createOscillator()
  osc.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(coeffs.length),Float32Array.from(coeffs)))
  const volume=gain(out,0)
  osc.connect(volume);osc.start();nodes.push(osc)
  return {pitch:osc.frequency,level:volume.gain}
 }
 function air(freq){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
  src.buffer=noise;src.loop=true;src.playbackRate.value=.87+Math.random()*.13
  filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=.85
  const volume=gain(out,0)
  src.connect(filter);filter.connect(volume);src.start(0,Math.random()*2);nodes.push(src)
  return {pitch:filter.frequency,level:volume.gain}
 }
 return {out,nodes,exhaust:engine([0,1,.46,.24,.17,.096,.056,.031]),
  crank:engine([0,.41,1,.18,.31,.21,.17]),induction:air(530),road:air(405),last:0}
}
export function engineSound(d,cabin=false){
 if(!ctx)return
 const time=ctx.currentTime
 if(!d){
  if(motor){
   motor.out.gain.setTargetAtTime(0,time,.026)
   for(const node of motor.nodes)node.stop(time+.14)
   motor=null
  }
  return
 }
 const m=motor??=motorVoice()
 if(time-m.last<.016)return
 m.last=time
 const rev=d.rpm/60,load=d.load*(d.shift>.055?.19:1),speed=Math.min(1,Math.abs(d.speed)/21.5)
 if(d.shift>.13&&!m.shift)sound('gear')
 m.shift=d.shift>.05
 const set=(param,v,t=.041)=>param.setTargetAtTime(v,time,t)
 set(m.out.gain,cabin?.83:1,.11)
 set(m.exhaust.pitch,rev*3);set(m.crank.pitch,rev)
 set(m.exhaust.level,(.093+.11*load)*(cabin?.74:1))
 set(m.crank.level,.069+.053*load)
 set(m.induction.pitch,231+rev*8.6)
 set(m.induction.level,.008+load*.065)
 set(m.road.pitch,320+speed*530)
 set(m.road.level,speed*(.071+.003*Math.abs(d.lateral)),.15)
}
// field.mp3 packs short mono recordings into 720 ms slots.
// First slot, takes, gain, low-pass Hz, minimum interval in seconds.
const pitchMix={
 shot:[0,3,.38,7800,.06],pass:[3,3,.19,5700,.08],cross:[0,3,.25,6500,.08],
 touch:[6,4,.051,3600,.21],control:[10,3,.086,3300,.13],bounce:[10,3,.105,3900,.15],
 header:[10,3,.145,1700,.09],glove:[13,2,.17,4100,.12],block:[13,2,.12,3600,.11],
 slide:[15,1,.105,4400,.25],net:[16,1,.19,6600,.32],post:[17,1,.22,5300,.22],
 whistle:[18,1,.075,4800,.22]
}
// Two shortened cuts followed by the complete recorded whistle.
function finalWhistle(t){
 if(!clips.field)return
 const [slot,,level]=pitchMix.whistle
 for(const delay of [.03,.34,.74]){
  const source=ctx.createBufferSource(),out=gain(pitchBus,level*.78)
  whistles.add(source)
  source.onended=()=>whistles.delete(source)
  source.buffer=clips.field;source.connect(out)
  if(delay<.7)out.gain.setTargetAtTime(0,t+delay+.16,.025)
  source.start(t+delay,slot*.72,.72)
 }
}
function playPitch(kind,contact,t,out=pitchBus){
 if((out===pitchBus&&mode!=='match')||!clips.field||!pitchMix[kind])return
 const [first,count,level,cutoff,interval]=pitchMix[kind]
 const range=contact?.range??0,force=contact?.force??1
 if(t-(lastContact.get(kind)??-1)<interval||range>28&&kind==='touch')return
 if((kind==='touch'||kind==='bounce')&&t-(lastContact.get('control')??-1)<.14)return
 lastContact.set(kind,t)
 const source=ctx.createBufferSource(),pan=ctx.createStereoPanner(),low=ctx.createBiquadFilter()
 source.buffer=clips.field
 source.playbackRate.value=[1,.973,1.025,.989,1.01][variant('rate',5)]
 pan.pan.value=contact?.pan??0
 low.type='lowpass';low.Q.value=-2
 low.frequency.value=cutoff*(.71+.29*force)/(1+range*.014)
 const volume=level*(.32+.68*force)/(1+range*.036)
 source.connect(low);low.connect(gain(pan,volume));pan.connect(out)
 const slot=first+variant(first,count)
 source.start(t,slot*.72,slot===18?.72:.68)
}
export function practiceSound(kind,force=1,pan=0){
 if(!ctx||document.hidden||inStadium(mode))return
 const t=ctx.currentTime,out=practiceBus
 if(pitchMix[kind])return playPitch(kind,{force,pan},t,out)
 const scale=.91+Math.random()*.18
 if(kind==='lift'||kind==='stretch'){
  // A soft, slow attack on the out-breath, followed by the cuff
  // shifting against the collar when the bar changes direction.
  hiss(620*scale,.058,.55,t,out,.092)
  hiss(1370*scale,.023,.38,t+.06,out,.047)
  if(kind==='lift'){
   tone(183*scale,.028,.13,t,96,'triangle',out)
   hiss(1260*scale,.051,.138,t+.021,out)
   tone(576*scale,.01,.17,t+.027,564*scale,'sine',out)
  }
 }else if(kind==='pedal'){
  hiss(324*scale,.049*force,.22,t,out,.046)
  hiss(1450*scale,.014*force,.1,t+.047,out)
 }else if(kind==='page'){
  hiss(1200,.052,.31,t,out,.045)
  hiss(2390,.024,.18,t+.09,out,.025)
 }
}
export function sound(k,contact){
 if(!ctx)return
 if(inStadium(mode)&&k==='thunder')return
 const t=ctx.currentTime
 if(k==='goal'||k==='save'||k==='nearMiss')return reaction(k,t,contact)
 if(contact?.kind||k==='whistle')return playPitch(contact?.kind||k,contact,t)
 if(k==='indicator'){hiss(1240,.17,.043,t);tone(630,.048,.05,t,370)}
 if(k==='rescue'){
  if(!sirenLevel||document.hidden||mode!=='street'||t<nextAlert)return
  nextAlert=t+45
  return passingSound(ctx,bus,contact,sirenLevel)
 }
 if(k==='horn'){tone(392,.15,.34,t,388,'square');tone(494,.085,.31,t,490,'triangle')}
 if(k==='turnstile'){
  tone(862,.052,.066,t,873)
  hiss(1140,.083,.06,t+.147)
  tone(177,.082,.117,t+.153,87,'triangle')
 }
 if(k==='latch'){hiss(780,.35,.13,t);tone(124,.19,.14,t,47)}
 if(k==='doorOpen'){hiss(1100,.14,.064,t);tone(360,.074,.065,t,135);tone(122,.08,.16,t+.06,83)}
 if(k==='doorClose'){tone(123,.21,.21,t,39,'triangle');hiss(390,.24,.15,t);tone(328,.05,.07,t+.024,100)}
 if(k==='pump'){tone(560,.038,.092,t,610);tone(800,.032,.11,t+.1)}
 if(k==='gear'){tone(102,.054,.098,t,56,'triangle');hiss(370,.072,.102,t)}
 if(k==='ignition'){hiss(366,.078,.37,t);tone(49,.12,.54,t,112,'triangle',bus,.19)}
 if(k==='crash'){hiss(320,.64,.29,t);hiss(3500,.23,.37,t+.026);tone(105,.32,.29,t,28,'triangle')}
 if(k==='sip'){hiss(1130,.092,.38,t);hiss(525,.071,.24,t+.193)}
 if(k==='juicePress'){
  hiss(854,.084,.39,t,bus,.039)
  hiss(1314,.036,.26,t+.044)
  tone(175,.061,.071,t,83)
 }
 if(k==='juicePour'||k==='bottleFill'){
  const long=k==='juicePour'
  hiss(560,.054,long?.518:.317,t,bus,.054)
  hiss(1526,.021,long?.41:.226,t+.037,bus,.02)
  for(let j=0;j<(long?19:9);j++){
   const f=318+424*Math.random()
   tone(f,.019,.052,t+.023*j,f*1.724)
  }
 }
 if(k==='clink'){
  hiss(1370,.028,.042,t)
  for(const f of [837,1013,1627]){
   tone(f,.024,.223,t,f*.995)
   tone(f*1.04,.011,.13,t+.032,f*1.037)
  }
 }
 if(k==='lid'){
  hiss(440,.088,.079,t)
  tone(228,.056,.06,t,119)
  tone(1243,.012,.106,t+.024,1205)
 }
 if(k==='rustle'||k==='grain'){
  const band=k==='rustle'?1670:950
  for(let j=0;j<3;j++)hiss(band*(.7+.69*Math.random()),.041,.18,t+j*.094,bus,.041)
 }
 if(k==='pick'){
  hiss(2370,.079,.053,t);tone(583,.045,.038,t,326)
  hiss(726,.057,.169,t+.032)
 }
 if(k==='basket'){
  tone(179,.079,.136,t,76);hiss(392,.13,.163,t);hiss(1356,.039,.121,t+.083)
 }
 if(k==='scatter'){
  hiss(572,.083,.45,t,bus,.076)
  for(let j=0;j<14;j++)hiss(430+Math.random()*2160,.037,.045,t+.23+Math.random()*.621)
 }
 if(k==='cloth'||k==='paper'){
  const paper=k==='paper',rate=.87+.22*Math.random()
  const band=(paper?1350:608)*rate,span=paper?.273:.426
  hiss(band*.67,paper?.044:.052,span,t,bus,.083)
  hiss(band*1.46,paper?.043:.029,span*.536,t+.054,bus,.042)
  if(paper){
   hiss(2475,.021,.068,t+.011)
   hiss(739,.056,.098,t+.167)
   hiss(348,.067,.084,t+.193)
  }else hiss(514,.034,.216,t+.198,bus,.059)
 }
 if(k==='tap'){
  tone(233,.026,.046,t,162,'sine')
  hiss(1475,.023,.026,t+.004)
 }
 if(k==='duvet'){
  hiss(508,.056,.54,t,bus,.138);hiss(956,.039,.384,t+.113,bus,.076)
 }
 if(k==='toss')hiss(680,.037,.28,t,bus,.045)
 if(k==='punch'){
  hiss(1233,.052,.042,t);tone(249,.061,.072,t,76,'triangle')
  tone(929,.026,.173,t+.041,1109)
  hiss(541,.027,.112,t+.163);tone(168,.041,.093,t+.185,66,'triangle')
 }
 if(k==='gull'){
  tone(1057,.016,.108,t,1690)
  tone(1620,.02,.357,t+.089,842)
  hiss(1756,.036,.32,t,bus,.049)
 }
 if(k==='ferry'){
  tone(109,.052,1.08,t,108,'triangle',bus,.091)
  tone(163,.04,1.14,t+.018,162,'triangle',bus,.083)
  hiss(249,.024,.911,t,bus,.141)
 }
 if(k==='alarm')for(let j=0;j<5;j++){
  const at=t+j*.119
  hiss(1520,.019,.051,at)
  tone(812,.024,.202,at,806)
  tone(1841,.013,.147,at,1824)
 }
 if(k==='crust'||k==='apple'){
  const crisp=k==='apple'
  hiss(crisp?875:514,.079,.189,t)
  for(let i=0;i<11;i++){
   const s=i/11
   hiss((crisp?1754:987)+Math.random()*1080,.039*(1-.58*s),.042,t+.192*s*s,bus,.003)
  }
 }
 const out=bus
 if(k==='valve'){
  tone(186,.051,.061,t,92,'triangle',out);hiss(1088,.082,.044,t,out)
 }
 if(k==='percolate'||k==='trickle'||k==='froth'){
  const milk=k==='froth',tap=k==='trickle'
  hiss(milk?1710:tap?1072:731,milk?.067:.043,.38,t,out,.049)
  if(!milk)for(let i=0;i<6;i++){
   const pitch=357+Math.random()*342
   tone(pitch,.012,.033,t+Math.random()*.24,pitch*1.63,'sine',out)
  }
  if(!tap)hiss(217,.038,.319,t,out,.058)
 }
 if(k==='shutter'){
  hiss(1610,.102,.047,t,out);tone(339,.044,.049,t,128,'triangle',out)
  hiss(832,.091,.073,t+.067,out);tone(166,.051,.074,t+.06,71,'triangle',out)
 }
 if(k==='cast'){
  hiss(640,.094,.39,t,out,.086);hiss(1810,.061,.22,t+.072,out,.066)
  for(let i=0;i<7;i++)hiss(1400-82*i,.049-.004*i,.037,t+.12+i*.044,out)
 }
 if(k==='windReel'){
  hiss(980,.057,.05,t,out);tone(348,.014,.027,t,182,'triangle',out)
  hiss(1790,.031,.037,t+.025,out)
 }
 if(k==='line')hiss(2370,.063,.09,t,out)
 if(k==='float'||k==='nibble'||k==='pluck'||k==='pour'){
  const a=k==='nibble'?.39:k==='pour'?.51:1,span=k==='pour'?1.06:.29
  hiss(612,.124*a,span,t,out,.019);hiss(1644,.09*a,span,t+.017,out)
  for(let j=0;j<(k==='pour'?16:6);j++){
   const hz=204+Math.random()*510,at=t+Math.random()*span*.69
   tone(hz,.021*a,.062,at,hz*1.72,'sine',out)
  }
  if(k==='pluck'){tone(900,.05,.22,t,688,'triangle',out);hiss(680,.148,.38,t+.039,out)}
 }
 if(k==='sear'){
  const power=.68+.23*Math.random()
  hiss(1240,.082*power,.48,t,out,.067)
  for(let i=0;i<7;i++)hiss(680+Math.random()*1990,.051*power,.046,t+.213*Math.random(),out)
 }
 if(k==='purr'){
  for(let j=0;j<35;j++){
   const age=j*.038
   const gain=.066*Math.sin(Math.PI*(j+1)/36)*(.82+.18*Math.sin(5*age))
   hiss(146+11*Math.sin(j*.24),gain,.067,t+age,out,.016)
  }
 }
 if(k==='kibble')for(let j=0;j<18;j++)hiss(680+Math.random()*1610,.057,.045,t+Math.random()*.871,out,.012)
 if(k==='paperCup'){
  hiss(1370,.067,.067,t,out);tone(295,.05,.096,t,126,'sine',out)
  hiss(765,.046,.085,t+.074,out)
 }
 if(k==='plate'){
  tone(1210,.021,.21,t,1168,'sine',out);tone(1460,.016,.122,t+.065,1395,'sine',out)
  hiss(573,.115,.152,t,out)
 }
 if(k==='wipe')hiss(660,.048,.27,t,out)
 if(k==='kick'){tone(176,.145,.18,t,65,'sine',out);hiss(850,.13,.08,t,out)}
 if(k==='touch'){tone(139,.026,.06,t,68,'sine',out);hiss(620,.023,.038,t,out)}
 if(k==='post'){tone(726,.059,.31,t,692,'sine',out);tone(1135,.019,.16,t,1135,'sine',out);hiss(460,.08,.09,t,out)}
 if(k==='block'){tone(104,.093,.12,t,65,'sine',out);hiss(520,.096,.07,t,out)}
 if(k==='paddle'||k==='liftNet'){
  const hand=k==='paddle',pan=ctx.createStereoPanner()
  pan.pan.value=hand?contact||0:0;pan.connect(bus)
  const rate=.85+.26*Math.random(),rise=hand?.064:.116
  hiss(437*rate,.24,.432,t,pan,rise)
  hiss(1580*rate,.096,.392,t+.068,pan,.073)
  hiss(315*rate,.18,.563,t+.091,pan,.21)
  for(let i=0;i<(hand?5:9);i++){
   const hz=376+Math.random()*920
   tone(hz,.017+Math.random()*.014,.042+i*.004,t+.186+Math.random()*.392,hz*1.58,'sine',pan)
  }
  setTimeout(()=>pan.disconnect(),1240)
 }
 if(k==='turnClay'){
  const f=172+Math.random()*42
  hiss(f,.114,.493,t,bus,.128)
  hiss(1160,.038,.412,t+.018,bus,.156)
 }
 if(k==='kindle'){
  hiss(1730,.096,.134,t);hiss(4891,.072,.078,t+.037)
  hiss(323,.196,.72,t+.059,bus,.169)
  tone(838,.009,.06,t+.022,285)
 }
 if(k==='kilnSlide'){
  hiss(390,.132,.813,t,bus,.23)
  hiss(1240,.042,.687,t+.061,bus,.177)
  for(let i=0;i<4;i++)hiss(463+i*29,.07,.13,t+.04+i*.202,bus,.022)
  tone(173,.058,.137,t+.83,72,'triangle')
  hiss(820,.079,.093,t+.862)
 }
 if(k==='stamp'){
  tone(213,.102,.117,t,77,'triangle')
  hiss(407,.132,.116,t)
  hiss(1174,.064,.098,t+.011)
  tone(176,.039,.088,t+.052,81)
 }
 if(k==='clay'){
  hiss(360,.099,.272,t)
  tone(396,.061,.142,t,338)
  tone(808,.026,.09,t+.037,798)
 }
 if(k==='cord'){hiss(630,.132,.394,t,bus,.096);hiss(1852,.084,.27,t+.041,bus,.098)}
 if(k==='gunnel'){
  const v=Math.min(.095,.046*(contact||1))
  tone(182,v,.155,t,77,'triangle');tone(241,v*.55,.092,t+.012,123)
  hiss(426,.146,.116,t)
 }
 if(k==='bead'){
  tone(1633,.029,.144,t,1621)
  tone(2621,.016,.102,t+.011,2599)
  hiss(1966,.069,.184,t+.047)
 }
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
}
export function music(zone){
 if(!ctx||document.hidden)return
 const t=ctx.currentTime
 if(zone!==mode||!next){
  const previous=mode
  mode=zone;next=t+1
  const stadium=inStadium(zone)
  amb.gain.setTargetAtTime(stadium?0:zone==='street'?.064:.013,t,.055)
  if(sea&&zone!=='street'){
   sea.out.gain.setTargetAtTime(0,t,.121);sea.audible=false
  }
  stadiumMode(zone,t,previous)
  bg.gain.setTargetAtTime(stadium?0:musicLevel,t,.07)
  if(stadium){gusts.gain.setTargetAtTime(0,t,.05);showers.gain.setTargetAtTime(0,t,.05)}
 }
 if(zone==='menu')windNoise(0,0)
 if(inStadium(zone)||when>t+.08)return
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
