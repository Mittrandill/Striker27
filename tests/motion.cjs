const {execFileSync}=require('node:child_process')
const {existsSync}=require('node:fs')
const assert=require('node:assert/strict')

const frames=360
for(let i=0;i<frames;i++)assert(existsSync('tests/captures/motion-'+String(i).padStart(3,'0')+'.jpg'))
const capture=['-hide_banner','-loglevel','error','-y','-framerate','24','-i','tests/captures/motion-%03d.jpg']
for(const [file,codec] of [
 ['Hareket.mp4',['-c:v','libx264','-crf','17','-movflags','+faststart']],
 ['tests/captures/motion.webm',['-c:v','libvpx','-crf','9','-b:v','6M','-threads','6']]
]){
 execFileSync('ffmpeg',[...capture,'-frames:v',String(frames),...codec,'-pix_fmt','yuv420p',file])
 const metadata=execFileSync('ffprobe',['-v','error','-show_entries','format=duration:stream=width,height,codec_name','-of','json',file])
 const {format,streams:[video]}=JSON.parse(metadata)
 assert.equal(Number(format.duration),frames/24)
 assert.equal(video.width,768)
 assert.equal(video.height,432)
 console.log(file,video)
}
