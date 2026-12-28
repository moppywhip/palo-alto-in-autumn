// All positions here refer to the vertical face at the back of a
// landing, in metres. A person's feet follow the centres of the treads.
import {Frame} from './mesh.js'
import {M,pi,tint,clamp,abs} from './palette.js'
import {transomDoor,sconce} from './woodwork.js'
import {sign} from './atlas.js'

export const half=pi/2, pair=[-1,1], white=0xf2efe7, pale=0xe3dece, iron=0x433d38
const foot=.136
export const steps={
 // [x,z,outward angle,width,deck depth,deck level,rises,run]
 north:[711.137,154.314,pi,1.44,1.061,1.026,5,.288],
 blue:[699.27,173.11,half,1.625,1.526,1.175,6,.289],
 left:[701.901,185.11,half,1.581,1.417,1.109,6,.311],
 right:[701.901,192.172,half,1.578,1.417,1.109,6,.311],
 shingle:[703.094,205.318,half,1.398,2.471,.892,4,.309],
 white:[698.165,219.651,half,1.638,.884,1.146,6,.276],
 cottage:[699.03,234.18,half,1.474,1.054,1.09,5,.317],
 // South frontage along Hamilton past the carriage house.
 h620:[731.973,157.948,pi,1.498,.924,.641,3,.326],
 h626:[749.238,159.024,pi,1.418,.95,1.011,5,.29],
 h644:[775.697,159.435,pi,1.536,.864,.416,2,.337],
}
const sites=Object.values(steps).map(([x,z,a,w,d,y,n,t])=>
 ({x,z,c:Math.cos(a),s:Math.sin(a),r:w*.5,d,y,n,t}))
export function websterGrade(x,z){
 if(x<693.54||x>777||z<148.1||z>243.4||(x>714&&z>162))return null
 for(const p of sites){
  const dx=x-p.x,dz=z-p.z
  if(abs(dx*p.c+dz*p.s)>p.r+.091)continue
  const v=dz*p.c-dx*p.s
  if(v<-.15||v>p.d+p.t*p.n)continue
  const u=clamp((v-p.d)/p.t+.5,0,p.n)
  return p.y+(foot-p.y)*u/p.n
 }
 return null
}
export function railingWalls(nav,names){
 for(let k of names){
  const [x,z,a,w,d,,n,t]=steps[k],q=new Frame(null,x,z,a)
  for(const s of pair){
   const X=w*.5+.038
   const [u,,v]=q.p(X*s,0,-.01),[U,,V]=q.p(X*s,0,d+(n-.23)*t)
   nav.wall(u,v,U,V,.048)
  }
 }
}
export function porch(b,l,key,stain,trim,hand,door,number=null){
 const [x,z,a,w,d,level,n,t]=steps[key]
 const q=new Frame(b,x,z,a)
 const delta=(level-foot)/n,paint=hand!==iron
 q.box(0,(level+.037)*.5,d*.5,w+.106,level-.039,d,0x928470,M.STUCCO,29)
 q.box(0,level-.044,d*.5,w+.149,.088,d+.022,stain,M.STONE,31)
 for(let i=0;i<n;i++){
  const y=level-delta*(i+1),v=d+t*(i+.5)
  if(i===n-1){
   // A low apron continues under the return posts, into the paving.
   q.box(0,.107,v,w+.227,.061,t+.041,stain,M.CONCRETE,29)
   continue
  }
  q.box(0,(y+.09)*.5,v,w,y-.09,t+.004,stain,M.STONE,29)
  if(l){
   q.box(0,y-.029,v+.011,w+.047,.058,t+.036,tint(stain,1.137),M.STONE,29)
   q.front(0,y-.073,v+t*.5+.008,w,.028,tint(stain,.797),M.STONE)
  }
 }
 transomDoor(q,0,level,door,trim,l,3)
 sconce(q,.664,level+1.718,.123,l)
 if(l===2){
  q.flat(-.022,level+.008,.394,.814,.432,0x504234,M.MATTE)
  q.flat(-.022,level+.012,.394,.752,.367,0x826b52,M.MATTE)
  q.box(-.622,level+1.364,.102,.076,.153,.045,0x574c43,M.METAL)
  q.ball(-.622,level+1.393,.128,.019,0xe3d6b4,M.METAL)
 }
 if(number&&l)sign(q,0,level+2.426,.157,.321,.125,number,iron,'Serif',646,4)
 for(const s of pair){
  const u=s*(w/2+.026),D=d-.061,H=level+.857,E=d+(n-.59)*t
  if(l){
   for(const [v,y] of [[.051,level],[D,level],[E,foot]]){
    if(paint){
     q.box(u,y+.428,v,.105,.881,.104,hand,M.PLANK)
     q.box(u,y+.899,v,.141,.052,.141,trim,M.PLANK)
    }else{
     q.pole(u,v,y-.049,.917,.024,hand,M.METAL,.024,8)
     q.pole(u,v,y-.008,.038,.049,hand,M.METAL,.045,9)
     if(l===2)for(let side of pair)q.pole(u+.036*side,v,y+.029,.009,.006,0x928779,M.METAL,.006,6)
    }
   }
   if(paint){
    q.box(u,H,D/2,.088,.087,D,hand,M.PLANK)
    q.beam([u,H,D],[u,foot+.857,E],.089,.086,hand,M.PLANK)
    if(l===2){
     let count=Math.ceil(D/.152)
     for(let i=1;i<count;i++)q.box(u,level+.419,D*i/count,.036,.827,.04,hand,M.PLANK)
     for(let i=1;i<n;i++){
      let v=d+t*(i-.48)
      q.box(u,level+.433-i*delta,v,.042,.973,.042,hand,M.PLANK)
     }
    }
   }else{
    if(l===2&&n>=5){
     const i=Math.floor(n/2),v=d+t*(i-.456)
     const at=level-i*delta,top=H-(level-foot)*(v-D)/(E-D)
     q.pole(u,v,at-.067,top-at+.072,.019,hand,M.METAL,.019,7)
     q.box(u-s*.027,at+.012,v,.105,.027,.079,hand,M.METAL)
    }
    q.pipe([u,H,.022],[u,H,D+.036],.029,hand,M.METAL)
    q.pipe([u,H,D],[u,foot+.857,E],.029,hand,M.METAL)
    q.pipe([u,foot+.857,E],[u,foot+.833,E+.111],.029,hand,M.METAL)
   }
  }
 }
}
