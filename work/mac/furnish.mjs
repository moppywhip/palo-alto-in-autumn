// Keep navigation, the dynamic visitor and the camera on exactly the
// same coordinates as the wind screens, benches and sign posts.
import './useCampus.mjs'
import {writeFileSync} from 'node:fs'
import {stopBounds} from '../src/ovalStop.js'
const walls=[]
stopBounds((...v)=>walls.push(v.map(t=>Math.round(t*1e4)/1e4)))
writeFileSync(process.argv[2],JSON.stringify(walls))
