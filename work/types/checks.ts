// Compile-only examples. Each expected error fails the check if the API
// ever widens to allow the call, including through an implicit any.
import {Batch,Frame,segment} from '../src/mesh.js'
import {M,rng} from '../src/palette.js'
import {bush,tuft,gardenTree} from '../src/garden.js'
import {Obstacles} from '../src/obstacles.js'
import {Grounds} from '../src/grounding.js'
import {diningSeat,seatApproach} from '../src/benches.js'
import {patio} from '../src/calAshPatios.js'
import {seatPlan,italian} from '../src/calBirchSeats.js'
import type {Patio,PatioGround} from './patios.js'
import type {Point} from './geometry.js'

const b=new Batch(),f=new Frame(b),position=new Frame(null)
const a:Point=position.p(1,2,3)
const rail=segment(b,0,0,3,4)
rail.pipe(a,[0,1,rail.len],.02,0x81918c,M.METAL,.01,8,'start')
const seed=rng(18)
tuft(f,0,.14,2,.62,.46,0x4d6035,seed)
bush(f,0,.16,1,.53,.77,0x5a7434,seed,2,0xffcc64)
gardenTree(f,-3,4,6,3.2,0xc77237,102,1)
// @ts-expect-error The seed must support a bounded range, not only random floats.
tuft(f,0,.14,2,.62,.46,0x4d6035,Math.random)
// @ts-expect-error A tuft always emits four fans. A detail argument would be ignored.
tuft(f,0,.14,2,.62,.46,0x4d6035,seed,2)
// @ts-expect-error Shrub detail tops out at level two.
bush(f,0,.16,1,.53,.77,0x5a7434,seed,3)
const material=rng(1).pick([M.METAL,M.HEARTWOOD])
f.box(0,1,0,1,2,1,0x444433,material)
// @ts-expect-error A navigation frame has no mesh, including after .sub().
position.sub(0,0).box(0,1,0,1,2,1,0x444433)
// @ts-expect-error Tube tips must include height.
f.pipe([0,0],a,.2,0)
// @ts-expect-error Unknown material code.
f.flat(0,1,0,1,1,0,300)
// @ts-expect-error Only start, end or a boolean selects caps.
f.pipe(a,a,.1,0,M.GLASS,.2,7,'both')
// @ts-expect-error A triangle needs three UV pairs.
b.tri(a,a,a,0,M.PLANK,null,[0,0,1,1])

const ground=new Obstacles()
ground.rect(position,0,0,2,1)
ground.wall(0,0,2,0,.05,-1)
// @ts-expect-error A point is not a transformation.
ground.rect(a,0,0,2,1)
// @ts-expect-error The deck index is distinct from the relative collision level.
ground.disc(2,5,.3,4)
declare const nav: Grounds
// @ts-expect-error Main game navigation inherits the checked collision API.
nav.wall(0,0,2,'3')

const registry:PatioGround=ground
const seat=diningSeat(registry,position,'Café',-1)
seatApproach(seat,1)
// @ts-expect-error The seating registry takes a frame and a name, in that order.
diningSeat(registry,'Café',position,1)
// @ts-expect-error The aisle needs a direction.
seatApproach(seat,0)
const plan:Patio={name:'Café',rows:[[1,2,.4,15,3]]}
patio(plan,f,2)
seatPlan(position,0,registry,italian)
// @ts-expect-error Chair masks have four bits.
plan.rows.push([1,2,0,16,0])
// @ts-expect-error Each Birch table includes its occupied seats.
italian.tables.push([1,2,0,15])
// @ts-expect-error There are exactly three detail tiers.
seatPlan(f,3,null,italian)

// Matching occupancy to the actual chairs prevents invisible guests.
plan.rows.push([2,3,0,5,4])
// @ts-expect-error There is no chair facing left at this two-top.
plan.rows.push([2,3,0,5,2])
// @ts-expect-error Omitting chairs defaults to the front and back pair.
plan.rows.push([2,3,0,undefined,8])
// @ts-expect-error A corner table is missing the fourth chair.
italian.tables.push([3,2,0,7,8])

import {townGrid,streetGrid} from '../src/streetGrid.js'
import {southernPhotos} from '../src/outings.js'
const id: `walk:${string}`=southernPhotos[0].id
const focus:number=southernPhotos[0].fx
const [x,z]=townGrid.point(0)
streetGrid({oldPaloAlto:true}).index(x,z)
// @ts-expect-error Grid positions only have two components.
townGrid.point(0)[2]
// @ts-expect-error The guide's border operates on byte cells.
townGrid.border(new Uint32Array(512))
