import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {garageQ,garageQWall} from './westLotQ.js'

// 130 and the adjacent public deck share the street wall and the walk
// into the office court. Survey coordinates differ from the roof trace
// by several metres. The combination matters for block culling as well.
const face=0x974e40,edgeBrick=0x81432f,slab=0xaca79c,linen=0xe1dfd7,sash=0x858986
const creamAl=0xc4bfb4,fawn=0x937966,dark=0x49483f,turquoise=0x86a7a1
const Y=15.246,base=3.467
const grid=[[-126.51,-130.265],[-127.876,-131.31],[-153.135,-131.31],[-159.436,-124.989],
 [-148.033,-113.448],[-153.438,-106.051],[-153.423,-102.39],[-156.425,-99.379],
 [-156.425,-91.536],[-144.129,-91.536],[-144.129,-94.259],[-140.108,-94.259],
 [-140.108,-87.744],[-127.144,-87.744],[-127.144,-95.17],[-128.638,-95.17],
 [-128.638,-98.861],[-127.075,-98.861],[-127.075,-102.275],[-123.419,-102.275],
 [-123.419,-103.193],[-124.569,-103.193],[-124.569,-109.829],[-126.51,-111.44],
 [-126.51,-118.531],[-123.692,-121.264],[-126.51,-124.213]]
function skin(q,w,y,h,c=face){
 q.box(0,y,.009,w+.043,h,.214,c,M.BRICK)
}
function saw(b,l){
 // Seven equally spaced projecting brick fins break up the three
 // uninterrupted upper floors on Lytton. Deep silver spandrels behind.
 const x0=-126.812,x1=-153.099,dx=(x0-x1)/7,q=segment(b,x0,-131.312,x1,-131.312)
 const w=q.len
 skin(q,w,14.528,1.487)
 cap(q,w,Y,edgeBrick,M.METAL,.393)
 q.box(0,3.617,-.079,w,.532,1.173,face,M.BRICK)
 q.box(0,3.409,.083,w,.081,1.066,0xa39f94,M.STUCCO)
 for(let j=0;j<7;j++){
  let p=q.sub((j-3)*dx,0)
  for(let i=0;i<3;i++){
   const y=3.915+3.544*i
   pane(p,0,dx-.383,y,y+2.638,2,sash,(i+j)%3?23:41,l,-.861,y+1.792,.049,i!==0?0xa3aeab:0x757f76)
   if(i<2)p.box(0,y+3.129,-.913,dx-.411,.982,.186,i===0?0xc4c2be:0xb1b2b0,M.METAL)
  }
  let u=p.sub(-dx*.5,0)
  u.box(0,8.964,-.491,.496,10.889,.976,face,M.BRICK)
  for(let s of [-1,1]){
   u.sub(.276*s,-.416,s>0?-pi/2:pi/2).front(0,8.897,0,.884,9.956,linen,M.METAL)
   if(l)u.box(.22*s,8.78,.018,.047,9.874,.068,0x9d7155,M.STONE)
  }
  if(j===6)u.box(dx,8.964,-.57,.534,10.889,1.163,face,M.BRICK)
  if(l){
   p.box(0,13.81,-.306,dx-.433,.069,1.185,creamAl,M.METAL)
   for(let side of [-1,1])p.beam([0,13.749,.041],[side*dx*.5,13.749,-.871],.059,.043,0x767874,M.METAL)
   p.box(0,3.38,-.013,.241,.047,.268,0x6b6b68,M.METAL)
   p.pole(0,0,3.319,.066,.062,0xffeed3,M.GLOW)
  }
 }
 q.box(0,14.127,-.476,w,1.156,1.089,face,M.BRICK)
 const p=q.sub(1.323,-.826),W=w-2.623
 skin(p,W,.579,1.158)
 skin(p,W,3.14,.62)
 pane(p,0,W,1.142,2.961,14,sash,M.BLINDS,l,.024,0,.049,turquoise)
 p.box(0,1.071,.096,W,.123,.291,linen,M.STONE)
 p.box(0,2.934,.099,W,.136,.379,linen,M.METAL)
 q.box(-11.587,1.684,-.846,1.276,3.369,.429,0x743e30,M.BRICK)
 if(l){
  const v=q.sub(.012,0)
  v.box(0,.115,-.193,W-.136,.059,1.076,0x694a37,M.SOIL)
  const R=rng(130)
  for(let j=0;j<17;j++){
   const x=-10.36+1.324*j
   bush(v,x,.171,-.279,.407,R.b(.284,.636),R.pick([0x546844,0x728744,0x68714a]),R,l)
  }
  let a=p.sub(11.062,.224)
  for(let dx of [0,.667])a.pole(dx,.038,.138,.942,.06,silver,M.CHROME)
  a.pipe([-.046,1.061,.069],[.763,1.061,.069],.063,silver,M.CHROME)
  a.box(.137,.883,.079,.406,.359,.192,silver,M.METAL)
  a.disk(.137,.883,.19,.122,.122,dark,M.GLASS)
  a.disk(.137,.883,.191,.079,.079,paper,M.STONE)
 }
}
// The segmented silver arch and frosted roof mark the smaller passage
// into the public lobby, northeast of the long row of windows.
function entry130(b,l){
 const p=new Frame(b,-124.933,-131.071,pi),cold=0xb6b2b0,orange=0xd96d19
 room(p.sub(0,-3.797),3.777,3.623,5.581,0xdbc7a5,0xb2ada4,0xf5ebdf,.146)
 p.box(0,1.848,-9.293,3.729,3.371,.092,orange,M.STUCCO)
 p.box(0,2.145,-9.226,3.205,.489,.095,dark,M.METAL)
 p.front(0,2.145,-9.173,3.124,.429,0x50b48f,M.GLOW)
 counter(p.sub(-.458,-7.229),2.465,1.333,.814,0x544c46,0x796f6d,M.TERRAZZO)
 if(l){
  p.box(.576,.393,-5.341,.989,.473,.994,orange,M.FABRIC)
  for(let j=0;j<5;j++)p.box(0,3.611,-4.437-j*1.143,2.493,.064,.078,paper,M.GLOW)
  tablet(p,-.958,-7.385,1.344,l)
 }
 const t=p.sub(0,-3.762)
 entry(t,0,.001,2.124,3.35,sash,l,'',true,2.511)
 for(let s of [-1,1]){
  glazing(t,s*1.449,.814,.131,3.349,1,sash,l)
  p.box(s*1.782,1.814,-2.196,.141,3.621,3.369,face,M.BRICK)
  let a=p.sub(s*1.437,.023)
  a.box(0,1.637,-.264,.939,3.274,.778,cold,M.METAL)
  if(l)for(let j=1;j<=4;j++)a.box(0,.679*j,.129,.954,.016,.013,0x746d61,M.METAL)
  a.beam([-.391*s,1.846,.111],[-.499*s,4.012,.982],.123,.167,sash,M.METAL)
  p.box(s*1.085,3.626,-1.762,.126,.146,5.866,dark,M.METAL)
 }
 p.box(0,3.84,-1.818,2.33,.172,5.667,0xe8e3cc,M.GLOW)
 p.box(0,4.093,1.191,2.513,.471,.161,cold,M.METAL)
 sign(p,0,4.093,1.286,2.316,.372,'130 LYTTON',0x353635,'Sans',760,4)
 if(l)for(let j=0;j<7;j++){
  let a=p.sub(0,1.079-j*.776)
  a.box(0,3.736,0,2.313,.061,.07,dark,M.METAL)
  a.ring(0,3.957,0,1.189,.395,.064,sash,M.METAL,18)
 }
 p.box(0,.092,-1.799,3.712,.123,4.112,0xad9b89,M.LIMESTONE)
 // Adjacent brick rises behind the entry roof.
 p.box(0,9.312,-4.569,3.311,11.389,.459,face,M.BRICK)
 p.box(-1.597,4.006,-2.539,1.209,1.102,4.977,face,M.BRICK)
}
function terraces(b,l){
 b.poly([grid.flat()],Y-.168,0xa1978c,M.GRAVEL)
 for(let j=0;j<grid.length;j++){
  if(j===1)continue
  let q=segment(b,...grid[j],...grid[(j+1)%grid.length]),w=q.len
  q.front(0,Y/2,.001,w+.009,Y,face,M.BRICK)
  cap(q,w,Y,edgeBrick,M.METAL,.237)
  if(w<2.54)continue
  if(j===2){
   // Blank corner wall turns from the Lytton fins toward Alma.
   pane(q,.088,w-1.598,.97,2.862,5,sash,M.BLINDS,l,.016,0,.041,turquoise)
   q.box(w*.24,2.321,.064,.987,4.641,.341,linen,M.METAL)
   for(let k=0;k<6;k++)q.box(w*.24,.677+k*.692,.242,.989,.019,.011,sash,M.METAL)
   for(let k=0;k<4;k++){
    const x=-2.135+k*1.346
    q.box(x,9.162,.041,.277,10.946,.149,edgeBrick,M.BRICK)
   }
   continue
  }
  if(j===4||j===5||j===13||j===14||j===23||j===26)continue
  const L=j>=3&&j<=8,small=w<5
  if(L){
   const width=w-(small?.978:1.466),n=round(width/1.576)
   for(let k=0;k<4;k++){
    const Z=.857+3.447*k
    pane(q,0,width,Z,Z+2.16,n,sash,(j+k)%3===2?M.BLINDS:M.WINDOW,l,.02,k>0?Z+1.866:0,.058,k===0?0xaab9a9:0x9ba69d)
    q.box(0,Z-.009,.089,width+.089,.094,.206,sash,M.METAL)
   }
   if(j===3||j===8)for(let k=1;k<=2;k++)q.box(0,3.59+k*3.431,.047,width+.048,1.314,.147,0xc1c0be,M.METAL)
  }else{
   const n=max(1,round(w/3.384))
   for(let i=0;i<n;i++)for(let k=0;k<3;k++){
    let x=((i+.5)/n-.5)*w
    pane(q,x,w/n*(small?.377:.698),4.582+3.463*k,6.719+3.463*k,2,zinc,k%2?M.BLINDS:M.WINDOW,l,.034,0,.052,0x9fa39d)
   }
  }
 }
 const q=new Frame(b)
 q.box(-155.14,4.147,-118.481,4.328,8.291,5.267,face,M.BRICK)
 for(let j=0;j<4;j++)q.box(-157.402,4.236,-118.461+j*.914,.24,8.447,.303,edgeBrick,M.BRICK)
 for(let [x,z,w,d,h] of [[-140.12,-121.569,7.817,5.654,2.484],[-138.556,-114.797,7.997,2.846,1.491],[-134.47,-109.21,8.567,2.641,1.486]]){
  let p=q.sub(x,z,0,Y-.17)
  p.box(0,h/2,0,w,h,d,0x918d82,M.METAL)
  p.box(0,h,0,w+.191,.102,d+.158,0xc4beb3,M.METAL)
  if(l){
   for(let i=0;i<5;i++)p.box(0,.27+i*.211,0,w+.108,.099,d+.102,0x655e58,M.METAL)
   for(let i of [-1,1])p.pole(w*.274*i,0,h+.023,.163,1.034,0x676967,M.METAL)
  }
 }
 if(!l)return
 const r=rng(130)
 for(let j=0;j<16;j++){
  let z=-123.847+j*1.599
  if(z> -109.1&&z< -102.1)continue
  bush(q,-159.416,.139,z,.813,r.b(.588,.971),0x597044,r,l)
 }
 for(let j=0;j<2;j++)gardenTree(q,-155.5+j*.638,-113.439+j*8.336,r.b(5.29,7.545),2.282,0x617744,130+j,l)
}
const zinc=0x777770
function facade(b,r,l){
 saw(b,l)
 terraces(b,l)
 entry130(b,l)
 garageQ(b,l)
}
export const south130={67645:facade}
export function measure130(g,r){
 if(r[0]!==67645)return false
 r[4]=[...grid.slice(1,14).flat(),-93.411,-87.744,-93.411,-125.496,-98.774,-131.163,-126.51,-131.163]
 g.poly(grid.flat(),.146)
 const q=new Frame(null,-124.933,-131.071,pi)
 g.rect(q,0,-4.596,3.397,1.617)
 for(let s of [-1,1])g.rect(q,s*1.473,-.266,.879,.795)
 for(let j=0;j<2;j++)g.disc(-155.5+j*.638,-113.439+j*8.336,.218)
 garageQWall(g)
 return true
}
export function seats130(dine,stand){
 stand(new Frame(null,-124.973,-128.249,3.123),33)
}

