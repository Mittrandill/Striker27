let gusts,showers,rainMix,rainFilter,ctx,bus,bg,amb,noise,beat=0,when=0,mode='menu',next=0
let stands,crowdLevel=0,lastReaction=-10,musicLevel=0
let pitchBus
let crowdReady
const clips={}
export function loadStands(sources){
 if(!ctx)return
 // Inline clips work in the offline launcher too. Decode once per context.
 return crowdReady??=Promise.all(Object.entries(sources).map(async ([name,src])=>{
  const bytes=Uint8Array.from(atob(src.slice(src.indexOf(',')+1)),c=>c.charCodeAt(0))
  clips[name]=await ctx.decodeAudioData(bytes.buffer)
 })).catch(()=>{crowdReady=null})
}
function reaction(k,t,away){
 if(!crowdLevel||mode!=='match'||k!=='goal'&&t-lastReaction<2.65)return
 const clip=(id,volume,delay,rate)=>{
  if(!clips[id])return
  const source=ctx.createBufferSource()
  source.buffer=clips[id];source.playbackRate.value=rate
  source.connect(gain(stands,volume));source.start(t+delay)
 }
 lastReaction=t
 if(k==='goal'){
  clip('goal',away?.34:.62,.045,away?1.04:1)
  clip('applause',away?.17:.31,.44,1)
 }else if(k==='save')clip('applause',.38,.12,.94)
 else clip('miss',.34,.065,1.03)
}
const lastContact=new Map()
function gain(to,v){
 const g=ctx.createGain();g.connect(to);g.gain.value=v;return g
}
export function listen(opts){
 if(!window.AudioContext)return
 if(!ctx){
  ctx=new AudioContext()
  const limiter=ctx.createDynamicsCompressor();limiter.connect(ctx.destination)
  bus=gain(limiter,.66);bg=gain(bus,.27);amb=gain(bus,0);stands=gain(bus,0)
  pitchBus=gain(bus,((opts.pitchVolume??78)/100)**1.5)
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
 crowdLevel=(opts.crowd??30)/100
 pitchBus.gain.setTargetAtTime(((opts.pitchVolume??78)/100)**1.5,ctx.currentTime,.025)
 musicLevel=opts.music/180
 stands.gain.setTargetAtTime(mode==='match'?crowdLevel:0,ctx.currentTime,.05)
 bg.gain.setTargetAtTime(mode==='match'||mode==='break'?0:musicLevel,ctx.currentTime,.12)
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
function hiss(f,v,d,t,out=bus){
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=gain(out,0)
 src.buffer=noise;filter.frequency.value=f;filter.type='bandpass';filter.Q.value=1.5
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 src.connect(filter);filter.connect(g);src.start(t,Math.random());src.stop(t+d)
}
let lastAir=-1
export function windNoise(wind,rain,inside=false){
 if(!ctx||ctx.currentTime-lastAir<.18)return
 lastAir=ctx.currentTime
 const attenuation=mode==='match'||mode==='break'?0:inside?.16:1
 gusts.gain.setTargetAtTime(wind*.195*attenuation,lastAir,.38)
 rainFilter.frequency.setTargetAtTime(inside?720:1850,lastAir,.23)
 showers.gain.setTargetAtTime(attenuation?rain*.19*(inside?.32:1):0,lastAir,.42)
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
// Mix the existing pitch effects at the point of contact. The source is
// mono until after EQ. The stereo pan follows the active camera's right axis.
//                         gain, bass shelf, low-pass, minimum interval
const pitchMix={
 shot:[1.72,4,5200,.06],pass:[1.05,1,3500,.065],cross:[1.24,1,4200,.065],
 header:[1.22,3,1380,.08],touch:[1.21,-1,2700,.15],control:[1.47,1,1950,.11],
 bounce:[1.54,3,1300,.13],glove:[1.13,1,3150,.11],block:[1.02,0,3800,.09],
 post:[1.04,-1,4300,.12],slide:[.77,-2,2450,.2],net:[.68,-3,3300,.27],
 whistle:[.88,0,3350,.17]
}
function pitchOutput(k,contact,t){
 const kind=contact?.kind||k,mix=pitchMix[kind]
 if(!mix)return bus
 const [level,bass,cutoff,interval]=mix
 const range=contact?.range??0,force=contact?.force??1
 if(t-(lastContact.get(kind)??-1)<interval||range>28&&kind==='touch')return null
 lastContact.set(kind,t)
 const pan=ctx.createStereoPanner()
 pan.pan.value=contact?.pan??0
 pan.connect(pitchBus)
 const volume=level*(.36+.64*force)/(1+range*.028)
 // Two quiet early reflections of the same impact. No feedback loop.
 if(kind==='shot'||kind==='post'||kind==='cross'){
  for(const offset of [-1,1]){
   const tap=ctx.createDelay(.17),reflection=ctx.createStereoPanner()
   tap.delayTime.value=.085+offset*(.017+.014*pan.pan.value)
   reflection.pan.value=offset*.57
   pan.connect(tap);tap.connect(reflection)
   reflection.connect(gain(pitchBus,offset<0?.115:.073))
  }
 }
 const low=ctx.createBiquadFilter()
 low.type='lowpass';low.Q.value=-2
 low.frequency.value=cutoff*(.68+.32*force)/(1+range*.012)
 low.connect(gain(pan,volume))
 // Bring out just the leading edge of boot and glove contacts, leaving
 // the low part of the impact to decay naturally after the first few ms.
 let input=low
 if(k==='kick'&&kind!=='header'||kind==='glove'||kind==='control'){
  const edge=ctx.createBiquadFilter()
  edge.type='highshelf';edge.frequency.value=kind==='glove'?540:670
  const lift=kind==='shot'?10:kind==='glove'?8:5
  edge.gain.setValueAtTime(lift*(.65+.35*force),t)
  edge.gain.linearRampToValueAtTime(0,t+.045)
  edge.connect(low);input=edge
 }
 if(!bass)return input
 const body=ctx.createBiquadFilter()
 body.type='lowshelf';body.frequency.value=190;body.gain.value=bass
 body.connect(input)
 return body
}
export function sound(k,contact){
 if(!ctx)return
 if((mode==='match'||mode==='break')&&k==='thunder')return
 const t=ctx.currentTime
 if(k==='goal'||k==='save'||k==='nearMiss')return reaction(k,t,contact?.away)
 if(k==='indicator'){hiss(1240,.17,.043,t);tone(630,.048,.05,t,370)}
 if(k==='horn'){tone(392,.15,.34,t,388,'square');tone(494,.085,.31,t,490,'triangle')}
 if(k==='latch'){hiss(780,.35,.13,t);tone(124,.19,.14,t,47)}
 if(k==='doorOpen'){hiss(1100,.14,.064,t);tone(360,.074,.065,t,135);tone(122,.08,.16,t+.06,83)}
 if(k==='doorClose'){tone(123,.21,.21,t,39,'triangle');hiss(390,.24,.15,t);tone(328,.05,.07,t+.024,100)}
 if(k==='pump'){tone(560,.038,.092,t,610);tone(800,.032,.11,t+.1)}
 if(k==='gear'){tone(102,.054,.098,t,56,'triangle');hiss(370,.072,.102,t)}
 if(k==='ignition'){hiss(366,.078,.37,t);tone(49,.12,.54,t,112,'triangle',bus,.19)}
 if(k==='crash'){hiss(320,.64,.29,t);hiss(3500,.23,.37,t+.026);tone(105,.32,.29,t,28,'triangle')}
 if(k==='sip')hiss(1450,.13,.44,t)
 const out=contact||k==='whistle'?pitchOutput(k,contact,t):bus
 if(!out)return
 if(k==='wipe')hiss(660,.048,.27,t,out)
 if(k==='kick'){tone(176,.145,.18,t,65,'sine',out);hiss(850,.13,.08,t,out)}
 if(k==='touch'){tone(139,.026,.06,t,68,'sine',out);hiss(620,.023,.038,t,out)}
 if(k==='post'){tone(726,.059,.31,t,692,'sine',out);tone(1135,.019,.16,t,1135,'sine',out);hiss(460,.08,.09,t,out)}
 if(k==='block'){tone(104,.093,.12,t,65,'sine',out);hiss(520,.096,.07,t,out)}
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
 if(k==='whistle'){for(const f of [1800,1885])tone(f,.012,.27,t,f*1.03,'sine',out,.022)}
}
export function music(zone){
 if(!ctx||document.hidden)return
 const t=ctx.currentTime
 if(zone!==mode||!next){
  mode=zone;next=t+1
  const stadium=zone==='match'||zone==='break'
  amb.gain.setTargetAtTime(stadium?0:zone==='street'?.064:.013,t,.055)
  stands.gain.setTargetAtTime(zone==='match'?crowdLevel:0,t,.04)
  bg.gain.setTargetAtTime(stadium?0:musicLevel,t,.07)
  if(stadium){gusts.gain.setTargetAtTime(0,t,.05);showers.gain.setTargetAtTime(0,t,.05)}
 }
 if(zone==='menu')windNoise(0,0)
 if(zone==='match'||zone==='break'||when>t+.08)return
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
