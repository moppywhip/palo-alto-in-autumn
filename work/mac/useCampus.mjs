// Read before importing the shared scene compiler. The browser preview
// still uses the compact city data alone.
import {existsSync} from 'node:fs'
globalThis.stanfordDistrict=existsSync((process.env.AUTUMN_READY||'build/ready')+'/campus.bin')
