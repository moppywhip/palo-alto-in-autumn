// Set the district before importing the scene compiler.
import {existsSync} from 'node:fs'
globalThis.stanfordDistrict=existsSync((process.env.AUTUMN_READY||'build/ready')+'/campus.bin')
