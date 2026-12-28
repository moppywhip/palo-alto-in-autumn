// Two glazed entrances sharing the masonry wall, including Hamilton's
// narrow recessed optician and the diagonal vestibule under the clock.
import assert from 'node:assert/strict'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {g,walk,report} from './eastWalks.js'
import {eyeGuests,eyeSeats,eyeRoom,frontEye,doorW} from '../src/hamilton220Plan.js'

import {guests200,seats200,room200,front200,width} from '../src/hamilton200Plan.js'
const hinges=(front,w)=>[-1,1].map(s=>front().sub(s*w/2,0))
const guest220=checkGuests(eyeGuests,seat=>eyeSeats(null,seat))
assert.deepEqual(guest220,[8,7,3])
const face220=checkShop(59270,[28.823,152.121,40.612,165.241],hinges(frontEye,doorW),
 ['PALO ALTO EYES','OPTOMETRY','220','OAKLEY','PRODESIGN','BURBERRY','MASUNAGA','Hamilton dusk 0'])
const entry220=[[38.842,150.456],[38.842,154.731]]
const portal220=[...entry220,[37.779,155.433],[35.679,155.433],[32.754,155.216]]
const paths220=checkExits(eyeRoom,[
 [...entry220,[38.008,156.904],[37.931,160.919],[37.896,163.203]],
 [...portal220,[30.579,154.976],[29.848,156.044],[29.848,159.005]],
 [...portal220,[32.699,158.541],[32.134,160.598],[32.298,161.786]],
 [...entry220,[38.071,156.931],[37.865,160.376],[37.747,161.491],[35.448,161.484]]
],3750)
const guest200=checkGuests(guests200,seat=>seats200(null,seat))
assert.deepEqual(guest200,[15,2,1])
const face200=checkShop(59270,[9.11,152.148,28.715,168.644],hinges(front200,width),[
 'SEPHORA','200','MERIT','SOL DE JANEIRO','HOURGLASS','OUAI','SUMMER FRIDAYS',
 'CHARLOTTE TILBURY','SEPHORA COLLECTION','MAKE UP FOR EVER','KIEHL’S SINCE 1851',
 'BEAUTY STUDIO','MINIS & MORE','Hamilton palette 0','Hamilton palette 5'])
const entry200=[[11.714,154.676],[14.424,157.386]]
const middle=[...entry200,[14.637,159.399],[14.396,161.821]]
const frontRun=[...entry200,[14.972,156.654],[16.425,156.699],[21.577,157.01],[25.155,157.159]]
const paths200=checkExits(room200,[
 [...middle,[10.978,161.766],[11.037,164.309],[11.592,165.618],[14.832,165.531]],
 [...middle,[15.511,161.883],[15.554,164.507],[18.661,164.631],[20.969,165.456]],
 [...middle,[18.425,161.629],[21.982,161.323],[22.002,164.347],[24.549,164.416]],
 [...frontRun,[26.581,157.228],[27.084,158.133],[27.223,163.771],[26.011,164.381]],
 [...frontRun,[26.583,157.048],[26.699,155.612],[26.721,154.066],[23.129,154.041]],
 [...entry200,[14.831,157.912],[16.207,157.978],[18.191,157.609],[18.723,160.724]]
],7000)
for(let [x,z]of [[20.469,159.238],[28.646,157.614],[22.611,166.291],[31.053,157.104],[36.536,157.903],[38.997,158.823]])assert(g.inside(x,z))
walk([[11.714,149.852],[11.714,154.676],[13.449,156.411],[14.434,157.396]])
walk([[8.011,154.676],[11.714,154.676],[13.493,156.455],[14.383,157.345]])
console.log({guest220,face220,paths220,guest200,face200,paths200})
report()
