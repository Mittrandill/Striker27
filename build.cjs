const {buildSync}=require('esbuild')
buildSync({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',outfile:'striker.js',loader:{'.jpg':'dataurl'},target:'es2020',legalComments:'eof'})
