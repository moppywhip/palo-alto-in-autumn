// The short blue-green house at 1925 Bryant has four east-west
// gables and a much lower, perpendicular porch roof carried on posts.
import {M,tint,TAU,cos,sin} from './palette.js'
import {parked} from './bryantApproachTile.js'
import {E,W,N,S,both,gableX,gableZ,hipX,chimney} from './bryantNeighborsRoof.js'
import {lights,garage,entry,column,drain,number,porchLight} from './bryantNeighborsTrim.js'
import {strip,grass,row,loam,stoop} from './bryantNeighborsYard.js'
import {property,drive} from './bryantRinconadaYard.js'

const trim=0xeeeae3,roof=0x625b50,color=0x838f7f,wood=0xaa6244,green=0x65723c
const siding={color,roof,trim,material:M.CLAP,skirt:.338}
const plan=[189.328,2002.404,189.328,2008.077,189.819,2008.077,
 189.819,2012.402,188.618,2012.402,188.618,2013.149,186.236,2013.149,
 186.236,2016.895,188.618,2016.895,188.618,2017.167,
 207.397,2017.167,207.397,2010.32,213.825,2010.32,
 213.825,2003.013,193.373,2003.013,193.373,2002.404]
const top=[2.658,3.264,3.518,3.455,3.728,3.131,3.124,3.283,3.328,3.182,3.047,
 2.682,2.668,2.695,2.991,2.699]
const bay=2015.106
function house(f,l){
 const s={...siding,spring:2.612,inset:.516}
 gableZ(f,l,{...s,spring:2.627,inset:.123},189.64,2002.777,206.269,2017.432,2.612,5.679,2003.01,2017.179)
 gableX(f,l,{...s,inset:.512},189.003,2001.813,198.021,2014.371,2.621,4.921,189.821,null)
 gableX(f,l,{...s,inset:.49},188.466,2001.884,192.836,2008.603,2.611,3.901,189.325,null)
 gableX(f,l,{...s,spring:3.104,inset:.518},188.018,2010.603,197.442,2017.801,3.043,4.37,188.616,null)
 gableX(f,l,{...s,spring:3.056,inset:.839},185.166,2012.427,189.817,2017.785,3.146,4.127,186.228,null)
 gableX(f,l,{...s,spring:2.611},197.971,2008.928,208.132,2017.611,2.988,4.511,null,207.398)
 hipX(f,l,siding,198.617,2002.576,214.094,2010.925,2.573,4.077,3.194,4.352)
 chimney(f,l,188.769,2017.079,.599,.642,4.889,0xb2aba3,M.STUCCO)
 // Gable outriggers extend just beyond the shadow line of each fascia.
 for(const [x,z,w,h,k]of [[188.467,2005.245,3.358,3.886,2.612],
   [189.003,2008.092,6.279,4.908,2.617],[188.016,2014.202,3.59,4.328,3.054],
   [185.164,bay,2.679,4.123,3.146]]){
  const q=f.sub(x,z,W)
  for(const t of [-.682,0,.682]){
   const y=h-(h-k)*Math.abs(t)
   q.box(w*t,y-.241,-.285,.142,.206,.897,trim,M.PLANK)
   if(l)q.beam([w*t,y-.545,-.477],[w*t,y-.26,.066],.087,.102,trim,M.PLANK)
  }
 }
 for(const [x,z,a,n]of [[195.939,2003.01,N,2],[202.432,2003.01,N,1],
  [209.976,2003.01,N,2],[213.83,2006.726,E,3],[207.402,2013.789,E,2],
  [204.43,2017.17,S,2],[195.562,2017.17,S,3],[191.891,2017.17,S,1]])
  lights(f.sub(x,z,a),l,0,1.813,n*.797,1.403,n,2,trim)
 entry(f.sub(210.58,2010.321,S),l,.239,0x8c664c,trim,.985,2.131,1)
}
const columns=[[186.741,2008.451],[186.741,2011.042],[186.741,2013.157],[189.159,2008.451]]
function front(f,l){
 garage(f.sub(189.322,2005.243,W),l,5.039,2.241,0xe7e3da,trim,4)
 const q=f.sub(186.229,bay,W)
 lights(q,l,0,1.729,1.756,1.862,2,2,trim)
 q.box(0,2.794,.076,2.154,.104,.193,trim,M.PLANK)
 for(const t of both){
  const x=185.817,z=bay+t*1.753
  column(f,l,x,z,.175,3.07,.174,trim)
  q.box(t*1.019,1.744,.105,.081,2.003,.18,trim,M.PLANK)
 }
 q.box(0,2.976,.409,3.994,.186,.21,trim,M.PLANK)
 if(l){
  q.box(0,3.331,.452,.116,.624,.126,trim,M.PLANK)
  q.box(0,.679,.079,2.199,.092,.278,trim,M.PLANK)
 }
 gableZ(f,l,{...siding,inset:.244,spring:2.654},186.337,2008.111,189.492,2013.368,
  2.758,3.186,2008.37,null)
 f.box(186.743,2.654,2010.784,.239,.233,5.234,trim,M.PLANK)
 f.box(187.969,2.708,2008.347,2.782,.238,.182,trim,M.PLANK)
 for(const [x,z]of columns)column(f,l,x,z,.169,2.64,.172,trim)
 const door=f.sub(189.813,2011.399,W)
 entry(door,l,.273,0x875335,trim,1.016,2.228,1)
 porchLight(door,l,-.828,2.057)
 number(door,l,-.846,1.757,1925)
 lights(f.sub(189.815,2009.421,W),l,0,1.794,1.17,1.353,2,2,trim)
 lights(f.sub(189.817,2012.29,W),l,0,1.793,.398,1.264,1,2,trim)
 for(const [x,z,h]of [[189.311,2002.473,2.671],[186.197,2016.873,3.095]])drain(f.sub(x,z,W),l,0,h,trim)
}
// The high screen has a narrow open band at the top, with square
// copper-coloured caps over each post along the entire sidewalk.
const fenceLine=179.138
const screens=[[2000.36,2002.32],[2008.155,2019.341]]
function screen(f,l){
 const shade=tint(wood,.73)
 for(const [a,b]of screens){
  const q=f.sub(fenceLine,a,W),length=b-a,n=Math.ceil(length/2.03)
  q.box(length*.5,.611,0,length,.898,.069,wood,M.PLANK,31)
  for(const y of [.207,1.056,1.243])q.box(length*.5,y,.01,length,.061,.106,wood,M.PLANK)
  for(let i=0;i<=n;i++){
   const x=.064+(length-.128)*i/n
   q.box(x,.724,0,.124,1.187,.143,wood,M.PLANK,31)
   q.box(x,1.347,0,.162,.066,.183,tint(wood,1.037),M.PLANK)
   if(l)q.box(x,1.298,0,.186,.037,.198,tint(wood,1.094),M.PLANK)
  }
  const pickets=Math.ceil(length/.147)
  for(let i=1;i<pickets;i++){
   const x=length*i/pickets
   q.box(x,1.151,.012,.042,.177,.053,tint(wood,.903),M.PLANK,15)
   if(l===2)q.front(x,.614,.036,.011,.791,shade,M.PLANK)
  }
 }
}
const driveCenter=2005.231
const suv=parked([184.618,2003.991,S-.004,8,0x59595a,.146])
export const craft=property({
 id:47855,plan,top,siding,extent:[176.367,2000.309,217.426,2019.431],
 grounds:[
  strip(178.883,2000.335,217.135,2019.391,grass,M.GRASS,.114),
  strip(180.244,2000.36,189.615,2002.253,loam,M.SOIL,.118),
  strip(179.283,2017.381,206.073,2019.336,loam,M.SOIL,.121),
  drive(true,189.355,driveCenter,5.048,0xbeb5a7,M.HERRINGBONE),
  strip(186.414,2008.168,189.838,2013.226,0xbdb19d,M.STONE,.159),
  strip(187.018,2007.693,188.94,2008.253,0xbdb19d,M.STONE,.148),
  ...stoop(189.829,2011.399,W,1.731,.694,.273,1.696,.29,0xc0b6a5,M.STONE),
  ...stoop(210.58,2010.321,S,1.676,.712,.239),
  strip(207.317,2010.327,213.778,2014.809,0xa69984,M.STONE,.142)
 ],
 posts:[...columns.map(([x,z])=>[x,z,.112]),[185.817,bay+1.753,.113],[185.817,bay-1.753,.113]],
 fences:[
  [179.194,2000.339,216.605,2000.339,1.779],
  [216.605,2000.352,217.246,2019.381,1.778],
  [187.764,2000.343,187.764,2002.386,1.975,'cedar',0x835639],
  [188.619,2017.159,188.619,2019.387,1.83,'cedar',0x845d41]
 ],
 extra:suv.extra,
 barriers(g){
  suv.barriers(g)
  for(const [a,b]of screens)g.wall(fenceLine,a,fenceLine,b,.089)
 },
 beds:[
  ...row(180.412,2001.36,186.971,2001.201,7,.867,1.628,green),
  ...row(179.963,2018.769,187.951,2018.443,10,.728,1.141,0x456832),
  ...row(188.985,2018.531,206.634,2018.297,16,.716,1.228,0x526928),
  [180.368,2016.948,.911,.724,0x964751],[182.131,2018.086,.979,1.123,0x8a4c54],
  [182.4,2001.163,.929,2.264,0x617234]
 ],
 build(f,l){
  house(f,l)
  front(f,l)
  screen(f,l)
  // The much younger street sapling sits in a watering ring.
  const p=f.sub(176.73,2010.04)
  for(let i=0;i<12;i++){
   const a=TAU*i/12,b=a+TAU/12
   const A=p.p(.245*cos(a),.103,.245*sin(a)),B=p.p(.245*cos(b),.103,.245*sin(b))
   const C=p.p(.261*cos(b),.277,.261*sin(b)),D=p.p(.261*cos(a),.277,.261*sin(a))
   f.b.quad(B,A,D,C,0x605c4a,M.MATTE)
   const u=p.p(.236*cos(a),.104,.236*sin(a)),v=p.p(.236*cos(b),.104,.236*sin(b))
   const V=p.p(.252*cos(b),.277,.252*sin(b)),U=p.p(.252*cos(a),.277,.252*sin(a))
   f.b.quad(u,v,V,U,0x443f36,M.MATTE)
   f.b.quad(C,D,U,V,0x9b9376,M.MATTE)
  }
 }
})
