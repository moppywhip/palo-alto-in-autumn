import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {roomAt,rooms} from '../src/rooms.js'
import {plan} from '../src/stanfordMall/index.js'
import {pos,local,point} from '../src/stanfordMall/axis.js'
import {appleFrame,macys,K,westDoor,southDoor,northDoor,eastDoor,anchors} from '../src/stanfordCenter/anchors.js'
import {atrium} from '../src/stanfordCenter/atrium.js'
import {tour} from './sidewalkTour.mjs'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,q=macys(null)
const at=(x,z)=>point(q,x,z)
for(const [seat,p]of plan.guests)assert(world.life.crowd.static.some(t=>t.x===p.x&&t.z===p.z),'unplaced visitor at '+local(p.x,p.z))
for(const {name,grid,arrival}of anchors){
 const [x,z,w,h,i,j]=grid
 assert(!g.occupied(...arrival.slice(0,2),.32),'entrance to '+name)
 const u=x+(i+.5)*.125,v=z+(j+.5)*.125
 assert(rooms[roomAt(u,v)]?.name===name&&!g.occupied(u,v,.314),'door to '+name)
}
const {x,z,dx,rise,run}=atrium
for(const s of [-1,1])for(let j=0;j<=200;j++){
 const [X,Z]=at(x+s*dx,z+run*(.5-j/200))
 assert(Math.abs(g.floor({x:X,z:Z})-(.162+rise*j/200))<.009,'gallery elevation '+[X,Z,j,g.floor({x:X,z:Z})])
}
const n=K.w-northDoor
const paths={
 macysWest:[[-5.914,westDoor],[8.326,westDoor],[31.115,westDoor],[southDoor,westDoor],[n,westDoor],[n,9.754],[n,-4.927]],
 macysEast:[[K.w+3.814,K.d-eastDoor],[70.602,K.d-eastDoor],[southDoor,K.d-eastDoor],[southDoor,60.894]],
 macysSouth:[[southDoor,94.974],[southDoor,88.845],[southDoor,60.894],[southDoor,westDoor]],
 landing:[[southDoor,60.894],[x+dx,60.894],[x+dx,56.544],[x+dx,42.652],[x+dx,40.911],[x-dx,40.911],[x-dx,42.652],[x-dx,56.544],[x-dx,60.894],[29.974,60.894],[29.974,westDoor]],
 counters:[[9.358,westDoor],[9.358,31.388],[16.994,31.388],[16.994,westDoor]]
}
const routes=Object.fromEntries(Object.entries(paths).map(([key,path])=>[key,path.map(p=>at(...p))]))
const ap=appleFrame(null)
const apple={
 fromWest:[[-27,15.87],[-18.726,15.644],[-15.41,14.683],[10.183,14.62],[19.007,15.575],[23.374,15.663],[29.138,17.996],[39.367,28.123]],
 star:[[0,-4.572],[0,9.491],[18.957,9.551],[18.997,15.53],[23.674,15.83],[29.138,17.996],[37.864,26.417]],
 clarion:[[13.698,-15.762],[13.698,-7.668],[13.698,-4.572],[20.017,-4.572],[20.016,.649],[53.129,.561],[61.126,.182]],
 appleArc:[[-19.939,-4.612],[-20.017,8.401],[-17.355,9.333],[-2.076,9.558],[-1.631,15.29]],
 appleFront:[[0,9.771],[0,-1.856],[0,-4.572],[0,-7.659],[-13.699,-7.659],[-13.699,-12.867],[-13.699,-15.245]],
 appleSides:[[-17.838,-4.572],[17.845,-4.572]],
 appleSkylight:[[13.699,-7.663],[13.699,-15.246],[0,-15.246],[-13.699,-15.246]],
 appleGenius:[[0,-7.669],[13.699,-7.669],[13.699,-12.304],[0,-12.304],[-13.699,-12.304]]
}
for(let [key,row]of Object.entries(apple))routes[key]=row.map(t=>point(ap,...t))
console.log('Department stores, gallery, and cross aisles',tour(world,routes))
