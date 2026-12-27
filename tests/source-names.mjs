// A module can bundle successfully and still refer to a misspelled or
// forgotten import in a rarely visited scene. Check all lexical scopes,
// including nested callbacks, without loading models or a renderer.
import {readdirSync,readFileSync} from 'node:fs'
import {parse} from 'acorn'
import {analyze} from 'eslint-scope'
const dir=new URL('../src/',import.meta.url)
const files=readdirSync(dir,{recursive:true}).filter(f=>f.endsWith('.js'))
const globals=new Set((
 'undefined Infinity NaN Math JSON Number Object String Date Array Boolean RegExp Error Function '+
 'Set Map WeakSet WeakMap Symbol Promise Intl BigInt Reflect Proxy TypeError RangeError '+
 'parseInt parseFloat isNaN isFinite decodeURIComponent encodeURIComponent eval '+
 'ArrayBuffer Uint8ClampedArray Uint8Array Uint32Array Uint16Array Int8Array Int16Array Float32Array Float64Array Int32Array DataView '+
 'window globalThis document navigator location performance console devicePixelRatio innerWidth innerHeight '+
 'self localStorage sessionStorage URL Blob TextDecoder createImageBitmap Image Path2D Audio OfflineAudioContext AudioContext HTMLElement File FileReader Event '+
 'ResizeObserver fetch requestAnimationFrame cancelAnimationFrame setInterval clearInterval setTimeout clearTimeout '+
 'atob btoa structuredClone queueMicrotask getComputedStyle addEventListener removeEventListener'
).split(/\s+/))
const errors=[]
for(const file of files){
 const source=readFileSync(new URL(file.replaceAll('\\','/'),dir),'utf8')
 const ast=parse(source,{ecmaVersion:2024,sourceType:'module',locations:true,ranges:true})
 const scopes=analyze(ast,{ecmaVersion:2024,sourceType:'module',optimistic:true})
 for(const {identifier:{name,loc}} of scopes.globalScope.through){
  if(!globals.has(name))errors.push(file+':'+loc.start.line+' undefined '+name)
 }
}
if(errors.length){
 console.error(errors.join('\n'))
 process.exitCode=1
}else console.log('Checked lexical references in '+files.length+' game modules')
