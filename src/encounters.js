import {beachConversation} from './beach-banter.js'
import {addressOf} from './households.js'
import {backgrounds} from './backgrounds.js'
import {people,byId} from './cast-list.js'
import {localStories} from './local-stories.js'
import {leagueStories} from './league-stories.js'
import {day} from './career.js'
import {localVoice,greeting} from './neighbour-talk.js'
import {exchange} from './meetup-talk.js'
import {otherSide,hear} from './word-of-mouth.js'
import {jot} from './diary.js'
import {normalizeWords as normalized,tradeAt} from './place-search.js'

export const stories={...leagueStories,...localStories}
// Objects changed by a conversation stay in the scene after its news
// is read. They appear on the same day as the character's follow-up.
export function sceneChoice(c,id){
 const note=c.encounters?.[id]
 return note?.on<day(c)?note.choice:undefined
}
export const newsFor=(c,id)=>{
 const note=c.encounters?.[id]
 return note?.choice!=null&&note.on<day(c)&&!note.heard
}

export function meetPerson(c,id,inPerson=false){
 if(!byId.has(id)||!stories[id])return
 const notes=c.encounters??={}
 const note=notes[id]??={first:day(c)}
 note.last=day(c)
 if(inPerson)note.here=true
 return note
}

// Store the decision, not the text or a pointer into the current scene.
// Clicking an old button or opening a thread twice cannot change the reply.
export function answerPerson(c,id,choice){
 const note=c.encounters?.[id]
 if(!note||note.choice!=null||!stories[id]||(choice!==0&&choice!==1))return false
 note.choice=choice
 note.on=day(c)
 jot(c,'people',byId.get(id).name,stories[id][2+choice][0]+' · Yarın tekrar konuş.')
 return true
}

export function residentsToVisit(c){
 const list=[]
 for(const id of Object.keys(c.encounters||{})){
  const note=c.encounters[id],p=byId.get(+id)
  if(!p||note.choice==null)continue
  if(!note.heard){
   list.push(['contact:'+id,p.name,newsFor(c,id)?'Haber var · Ne olduğunu sor':
    'Gün '+(note.on+2)+' · '+stories[id][2+note.choice][0]])
  }else{
   const echo=otherSide(c,stories,+id)
   if(echo&&!echo.heard)list.push([echo.action,echo.title,'Bir de '+echo.who+' anlatsın.'])
  }
 }
 return list
}
export const about=(c,id)=>otherSide(c,stories,id)
export function conversationPage(c,id,requested,actor){
 const story=stories[id],note=c.encounters?.[id]
 if(!story||!note)return
 const [past,question,first,second,link]=story
 const options=[first,second],choice=options[note.choice]
 const ready=choice&&note.on<day(c)
 const page=requested||(ready?'news':choice?'answer':'past')
 const [birthplace,origin,ambition]=backgrounds[id]
 const voice=localVoice(c,id)
 const source=page.startsWith('echo')?+page.slice(4):null
 const memory=source!=null&&about(c,source)?.id===id?hear(c,stories,source):null
 const duo=(page==='hello'||page==='side')&&exchange(actor)
 const sand=beachConversation(c,id,note.visits||0)
 const onSand=sand&&(page==='sand'||page==='sandPlay'||page==='hello'&&sand.automatic&&!duo&&!actor?.agenda?.plan?.meeting?.cancelled)
 if(onSand){
  if(sand.round)note.beachReply=sand.round
  if(sand.invitation)note.beachAsked=sand.invitation
 }
 const line=onSand?(page==='sandPlay'&&sand.moment?sand.moment.line:sand.line):memory?memory.line:page==='hello'||page==='side'?greeting(c,id,actor,note.visits||0):page==='tip'?voice.tip:
  page==='news'&&ready?choice[2]:page==='answer'&&choice?choice[1]:
  page==='question'?question:page==='roots'?origin:page==='future'?ambition:past
 if(page==='hello'||page==='side')note.visits=(note.visits||0)+1
 if(page==='news'&&ready&&!note.heard){
  note.heard=true
  jot(c,'people',byId.get(id).name,choice[2])
 }
 const echo=about(c,id)
 const shared=Object.keys(c.encounters).map(k=>about(c,+k)).filter(e=>e?.id===id&&!e.heard)
 return {past,question,options,choice,ready,link,page,line,note,birthplace,voice,echo,memory,shared,duo,sand,onSand}
}

const searchable=new Map(people.map(p=>[p.id,normalized([p.name,p.place,p.job,addressOf(p.id)?.name,backgrounds[p.id][0],tradeAt(p.place)].join(' '))]))
const surname=new Intl.Collator('tr')
export function directory(c,tab='all',query=''){
 const fields=normalized(query).trim().split(/\s+/)
 const found=people.filter(p=>
  (tab==='known'?!!c.encounters?.[p.id]:tab==='town'?p.club==null:tab==='league'?p.club!=null:true)&&
  fields.every(token=>searchable.get(p.id).includes(token)))
 // A typed name takes precedence over incidental letters in a location like “giriş”.
 const exact=fields[0]?found.filter(p=>{
  const name=normalized(p.name).split(' ')
  return fields.every(word=>name.includes(word))
 }):[]
 const rank=p=>newsFor(c,p.id)?-2:p.club===c.club?-1:0
 return (exact.length?exact:found).sort((a,b)=>rank(a)-rank(b)||(c.encounters?.[b.id]?.last??-1)-(c.encounters?.[a.id]?.last??-1)||surname.compare(a.name,b.name))
}
