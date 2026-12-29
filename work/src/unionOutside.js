// Every outdoor place has a chair transform shared by furniture, diners,
// the table setting, service and the seated camera. +Z leads to University.
import {Frame} from './mesh.js'
import {pi,sin,min,max,smooth} from './palette.js'
import {room} from './unionTables.js'

export const sidewalk=.148,windowIndex=3,curbIndex=7
const rowX=[-2.679,-1.981,-1.146,1.285,2.076,2.772]
const guests=[[0,0],[0,0],[28,23],[0,0],[24,31],[0,0]]
export function windowTables(b,table,seat){
 const q=room(b,sidewalk)
 for(const [i,x]of rowX.entries()){
  let p=q.sub(x,i===2?.476:i===windowIndex?.484:.412)
  table?.(p,i)
  if(!seat)continue
  for(const s of [-1,1]){
   const k=guests[i][s>0?1:0],guest=i===windowIndex&&s===1
   const t=s<0?-.487:guest?.558:k?.588:.496
   const offset=s<0&&(i===0||i===5)?-Math.sign(x)*.156:0
   const a=(s>0?pi:0)+(guest?0:.068*sin(i*5.18+s))
   seat(p.sub(offset,t,a),i,s,k)
  }
 }
}
export const occupiedWindow=(i,d)=>guests[i][d>0?1:0]
export const patioDepth=2.423
const patioZ=-6.372,walkEdge=patioZ-patioDepth/2
export const canopies=[[114.571,125.827],[128.811,145.129]]
// On University the canopies sit across the sidewalk from the windows.
// The orbit can fit between two posts with a brace still crossing the
// view. Move clear of that row when looking into either storefront.
export function acrossPatio(x,z,heading){
 if(z>patioZ||z<walkEdge-4.84||x<canopies[0][0]-3||x>canopies[1][1]+3)return 0
 let side=3
 for(const [l,r]of canopies)side=min(side,max(l-x,x-r))
 const margin=max(side,z-patioZ+3,(walkEdge-2.74-z)*1.43)
 return (1-smooth(0,3,margin))*smooth(.046,.891,-sin(heading))
}
export const patio=(b,j)=>new Frame(b,(canopies[j][0]+canopies[j][1])/2,patioZ,0,.152)
// Keep the order, the cutlery and the guest in the same chair at every detail level.
export const curbDiner=(id,s,k)=>id!==2&&id!==curbIndex&&id!==9&&(id%4!==1||k>0)&&(id%4!==3||s>0)
export const servedCurb=(id,s,k)=>id===curbIndex&&s===1&&k===-1
export function curbSeats(b,table,person){
 for(let n of [0,1]){
  const [L,R]=canopies[n],width=R-L
  for(let j=0;j<(n?7:5);j++){
   const id=n*5+j,B=(width-.207)/(n?7:5),v=patio(b,n).sub(B*(j-(n?3:2)),.167)
   table?.(v,id)
   if(!person)continue
   for(let s of [-1,1])for(let k of [-1,1]){
    const p=v.sub(s*.611,k*.321,s*pi/2+(servedCurb(id,s,k)?0:.059*sin(1.37*id+k)))
    person(p,id,s,k)
   }
  }
 }
}
export function outsideSeats(){
 const a=[]
 windowTables(null,null,(chair,i,s)=>{
  if(i!==windowIndex||s!==1)return
  const plate=chair.sub(0,.397,pi,.770)
  a.push({id:'271-window',outside:true,chair,plate,top:.464,approach:[chair.x,-9.641]})
 })
 curbSeats(null,null,(chair,i,s,k)=>{
  if(!servedCurb(i,s,k))return
  const plate=chair.sub(0,.406,pi,.772)
  a.push({id:'271-curb',outside:true,chair,plate,top:.464,approach:[chair.x-.189,-8.228]})
 })
 return a
}

export const patioBottle=(q,id)=>q.sub(0,.096,.041*id,.773)

// One votive on selected tables. The tiny lights in the parklet have
// their own falloff so they don't illuminate the whole dining room.
export const patioCandle=(q,id)=>[5,7,10].includes(id)?q.sub(.106,.048,1.283,.772):null
export const pavilionLights={x:136.97,z:-5.22,y:.152,half:8.157,depth:2.416,ceiling:2.963,lights:[]}
curbSeats(null,(q,id)=>{
 const t=patioCandle(q,id)
 if(t)pavilionLights.lights.push([...t.p(.0017,.058,0),.317,.248,0xff9941])
})
