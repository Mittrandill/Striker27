// Process the editor's local material exports into mip-friendly texture sizes.
const {execFileSync}=require('node:child_process')
const fs=require('node:fs')
const path=require('node:path')
const src=path.resolve(__dirname,'../../tests/captures/epic-lab/export/materials')
const dest=path.resolve(src,'../maps')
fs.mkdirSync(dest,{recursive:true})
for(const [name,key,size] of [
 ['enamel','Teeth_BaseColor',768],['sclera','EyeSclera_D',512],
 ['irisA','Iris_A_M',384],['irisC','Iris_C_M',384],['irisF','Iris_F_M',384],
 ['dermis','SkinMicroNormal',512],['tint','SkinAccentRegions_001',256],
 ['zones','SkinAccentRegions_002',512],['fine','Eyelashes_S_Fine_Coverage',768],
 ['curl','Eyelashes_L_SlightCurl_Coverage',768]
]){
 const file=path.join(dest,name+'.png')
 execFileSync('ffmpeg',['-v','error','-nostdin','-y','-i',path.join(src,'T_'+key+'.png'),
  '-vf','scale='+size+':'+size+':flags=area,format=rgb24','-compression_level','9',file])
 console.log(name,fs.statSync(file).size)
}
