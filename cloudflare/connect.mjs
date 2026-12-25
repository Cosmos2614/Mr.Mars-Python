// Run from the repository root with the public Worker URL after deployment.
import {readFileSync,writeFileSync} from 'node:fs'
const url=new URL(process.argv[2])
if(!/^https:\/\/mr-mars-tutor\.[a-z0-9-]+\.workers\.dev\/?$/.test(url.href))throw Error('URL de Worker no válida')
const js=readFileSync('consola.js','utf8'),html=readFileSync('index.html','utf8')
const newJS=js.replace(/^const cloudEndpoint=.*$/m,"const cloudEndpoint='"+url.origin+"/tutor'")
const newHTML=html.replace(/connect-src 'self'( https:\/\/mr-mars-tutor\.[a-z0-9-]+\.workers\.dev)?/,"connect-src 'self' "+url.origin)
if(!newJS.includes(url.origin+'/tutor')||!newHTML.includes(url.origin))throw Error('Falta configuración')
writeFileSync('consola.js',newJS)
writeFileSync('index.html',newHTML)
