import {createRequire} from 'node:module'
import {readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const {GlobalFonts}=createRequire(import.meta.url)('@napi-rs/canvas')
export function printFaces(){
 const root=fileURLToPath(new URL('../vendor/',import.meta.url))
 const add=(file,alias)=>{
  if(!GlobalFonts.registerFromPath(root+file,alias))throw Error('Could not register '+file)
 }
 add('unifrakturmaguntia/unifrakturmaguntia-latin-400-normal.woff2','Blackletter')
 add('yellowtail/yellowtail-latin-400-normal.woff2','Script')
 // The static WOFF2s expose actual named weights to Skia, including light
 // labels, condensed theatre titles, and the serif faces on historic signs.
 for(let [family,alias] of [['oswald','Narrow'],['dm-sans','Sans'],['fraunces','Fraunces']]){
  const path='press/'+family+'/'
  for(let file of readdirSync(root+path).sort())if(file.endsWith('.woff2'))add(path+file,alias)
 }
}
