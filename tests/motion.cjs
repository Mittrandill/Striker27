const {execFileSync}=require('node:child_process')
const {existsSync}=require('node:fs')
const assert=require('node:assert/strict')

for(let i=0;i<120;i++)assert(existsSync('tests/captures/motion-'+String(i).padStart(3,'0')+'.jpg'))
const capture=['-hide_banner','-loglevel','error','-y','-framerate','24','-i','tests/captures/motion-%03d.jpg']
for(const [file,codec] of [
 ['Hareket.mp4',['-c:v','libx264','-crf','17','-movflags','+faststart']],
 ['tests/captures/motion.webm',['-c:v','libvpx-vp9','-b:v','0','-crf','24','-cpu-used','3']]
]){
 execFileSync('ffmpeg',[...capture,'-frames:v','120',...codec,'-pix_fmt','yuv420p',file])
 const metadata=execFileSync('ffprobe',['-v','error','-show_entries','format=duration:stream=width,height,codec_name','-of','json',file])
 const {format,streams:[video]}=JSON.parse(metadata)
 assert.equal(Number(format.duration),5)
 assert.equal(video.width,768)
 assert.equal(video.height,432)
 console.log(file,video)
}
