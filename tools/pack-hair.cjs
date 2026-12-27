// Pack the common CC0 hair texture without an Unreal project.
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const fs=require('node:fs')
const archive=process.argv.slice(2).find(v=>v!=='--check')||path.resolve(__dirname,'../tests/captures/epic-lab/haircards.zip')
const dest=path.resolve(__dirname,'../models/people')
// LivePBR's CC0 game-hair atlas. The coverage, strand ID and lateral
// normal share one linear sample. Store just the per-strand information.
const {unzipSync}=require('three/examples/jsm/libs/fflate.module.js')
const cards=unzipSync(new Uint8Array(fs.readFileSync(archive)))
const license=Buffer.from(cards['LICENSE-CC0.txt']||[]).toString('utf8')
if(!license.includes('CC0-1.0')||!license.includes('natural-black-straight-hair-cards'))throw Error('Expected the LivePBR CC0 1K hair card archive')
const read=name=>execFileSync('ffmpeg',['-nostdin','-loglevel','error','-i','pipe:0',
 '-pix_fmt','rgb24','-f','rawvideo','pipe:1'],{input:cards['natural-black-straight-hair-cards_'+name+'.png'],maxBuffer:4*1024*1024})
const rgba=read('Opacity'),id=read('HairID'),normal=read('NormalGL')
if(rgba.length!==3*1024*1024||id.length!==rgba.length||normal.length!==rgba.length)throw Error('Unknown hair atlas dimensions')
for(let i=0;i<rgba.length;i+=3){
 rgba[i+1]=id[i]
 rgba[i+2]=normal[i]
}
const png=execFileSync('ffmpeg',['-nostdin','-loglevel','error','-pix_fmt','rgb24','-f','rawvideo',
 '-s','1024x1024','-i','pipe:0','-frames:v','1','-compression_level','9','-f','image2pipe','-vcodec','png','pipe:1'],{input:rgba,maxBuffer:4*1024*1024})
const fibre=path.join(dest,'silk.gz')
const packed=require('node:zlib').gzipSync(png)
if(process.argv.includes('--check')){
 if(!fs.readFileSync(fibre).equals(packed))throw Error('Game atlas differs from input')
}else fs.writeFileSync(fibre,packed)
console.log('silk',fs.statSync(fibre).size)
