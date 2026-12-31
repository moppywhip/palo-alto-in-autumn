import {pi,cos,sin,abs,min,max,round,rng,tint,M,coal} from './palette.js'
import {sign} from './atlas.js'
export function upperWindow(f,x,y,w,h,frame,style,level,color=0xaabad0){
 const a=style===2&&w>.83&&h>1.3,k=level===2
 const glass=style===3?0x82949b:color
 if(level<1){
  if(a)f.arch(x,y-h/2,.069,w,h,glass,M.WINDOW,6)
  else f.front(x,y,.071,w,h,glass,M.WINDOW,[0,0,1,1])
  return
 }
 if(a){
  f.arch(x,y-h/2-.09,.052,w+.16,h+.16,frame)
  f.arch(x,y-h/2,.069,w,h,glass,M.WINDOW)
  f.ring(x,y+h/2-w/2,.082,w/2,w/2,.107,frame)
  f.front(x,y-w*.234,.096,w,.048,0x4e4230)
  if(k)for(let j=1;j<6;j++)f.pipe([x,y+h/2-w/2,.098],[x+.487*w*cos(j*pi/6),y+h/2-w/2+.487*w*sin(j*pi/6),.098],.018,frame,0,.018,4,false)
 }else{
  f.front(x,y,.039,w+.18,h+.19,frame)
  f.front(x,y,.063,w+.057,h+.072,0x383330)
  f.front(x,y,.071,w,h,glass,M.WINDOW,[0,0,1,1])
  if(style!==3)f.box(x,y+h/2+.104,.108,w+.31,.126,.227,frame,M.STUCCO,61)
 }
 let grid=style===3?0x334044:frame
 if(k&&style!==3){
  for(let side of [-1,1])f.box(x+side*(w*.5+.049),y-(a?w*.25:0),.083,.076,h-(a?w*.5:0),.144,frame,0,29)
 }
 f.front(x,y+.04,.111,w,.055,grid)
 if(w>1.03||a)f.front(x,y-(a?w*.23:0),.116,.05,h-(a?w*.46:0),grid)
 if(style===0&&w>1.18&&k){
  f.front(x,y+h*.255,.118,w,.038,grid)
  for(let s of [-.25,.25])f.front(x+w*s,y+h*.277,.121,.038,h*.455,grid)
 }
 if(style!==3)f.box(x,y-h*.5-.079,.11,w+.29,.132,.304,frame,M.STONE,61)
}
export function awning(f,x,y,z,w,d,c,style,level){
 let a=f.sub(x,z)
 let h=d*.42
 let A=a.p(-w/2,y-h,d),B=a.p(w/2,y-h,d),C=a.p(w/2,y,0),D=a.p(-w/2,y,0)
 let stripes=style===2?max(7,round(w/.26)|1):1
 if(stripes===1)a.b.quad(A,B,C,D,c,M.FABRIC)
 for(let j=0;j<stripes;j++){
  let col=j%2===1?0xf2dbb2:c,t=w/stripes,i=j*t-w/2
  if(stripes>1)a.b.quad(a.p(i,y-h,d),a.p(i+t,y-h,d),a.p(i+t,y,0),a.p(i,y,0),col,M.FABRIC)
  a.front(i+t/2,y-h-.127,d,t,.26,col,M.FABRIC)
  if(level===2&&stripes>1)a.disk(i+t/2,y-h-.245,d+.001,t/2,.059,col,M.FABRIC,8)
 }
 for(let s of [-1,1]){
  let q=s*w/2
  a.b.tri(a.p(q,y,0),a.p(q,y-h,d),a.p(q,y-h,0),tint(c,.88),M.FABRIC)
  if(level===2)a.pipe([q,y-h,-.062],[q,y-h,d],.024,coal,M.METAL,.024,5)
 }
 if(style!==2)a.front(0,y-h-.208,d+.006,w,.019,0xf3dbad)
}
// Unsurveyed shells keep their mapped outline and glazing. A label or
// retail interior is attached only in the building's own address model.
function frontage(f,w,h,trim,glass,level){
 const top=min(3.649,h-.169)
 if(top<1.02)return
 const n=max(1,round((w-.562)/1.566)),pitch=(w-.561)/n,frame=0x534e44
 f.front(0,(top+.367)/2,.056,w-.439,top-.367,frame,M.METAL)
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*pitch
  f.front(x,(top+.484)/2,.062,pitch-.067,top-.536,glass,M.GLASS)
  if(level===2)f.box(x-pitch/2,top*.5+.192,.091,.062,top-.306,.096,frame,M.METAL)
 }
 if(level>0){
  f.box(0,.339,.098,w-.331,.357,.198,trim,M.STONE)
  f.box(0,top+.024,.105,w-.296,.126,.206,frame,M.METAL)
  if(top>2.92)f.box(0,2.511,.112,w-.511,.067,.107,frame,M.METAL)
 }
}
// Stone water table with the upper edge falling away from the wall.
// Slightly staggered party walls often meet at a shallow angle. A flat
// cap on both ledges made their entire intersection flash as you passed.
function waterTable(f,width,c){
 const w=width/2-.035
 const a=f.p(-w,.548,.113),b=f.p(w,.548,.113)
 const p=f.p(-w,.573,.005),q=f.p(w,.573,.005)
 f.front(0,.339,.113,2*w,.418,c,M.STONE)
 f.b.quad(a,b,q,p,c,M.STONE)
 f.b.quad(f.p(-w,.13,.005),f.p(-w,.13,.113),a,p,c,M.STONE)
 f.b.quad(f.p(w,.13,.113),f.p(w,.13,.005),q,b,c,M.STONE)
}
export function facade(f,e,record,level,front){
 const [id,kind,h,rise,p,index,ds,sides,tag]=record
 const r=rng(id*22.71),w=e.w,modern=kind===3||tag==='highrise'
 let style=modern?r.pick([1,3,3]):r.pick([0,2,1,0,3,2,1,1,0])
 if(tag==='gothic'||tag==='ramona'||tag==='hotel')style=2
 const red=style!==3&&r()<.44&&!tag
 const stucco=r.pick([0xe9d9bd,0xf0dfbc,0xe6c5a2,0xe2cfb9,0xe5d4b0,0xc49b7a,0xd8c8b2,0xe7ddcb,0xbabeac,0xd6d1be,0xd5b594,0xe0b99a])
 const color=red?r.pick([0xa65a42,0xb36d53,0x9a5840,0xba8057]):tag==='hotel'?0xdfc89e:tag==='ramona'?0xe0c8a8:tag==='gothic'?0xcda981:stucco
 const trim=style===3?0xaaa399:r.pick([0xddd3ba,0xebdcc4,0xe8d3b1,0xf0e3cb,0xd4c1a3])
 let glass=style===3?0x91acbd:r.pick([0xa4a7a6,0xc9c3b7,0xcdd1c6,0x948f86])
 const yBase=kind===2&&front?min(h-.26,4.48):.47
 const floors=max(0,round((h-yBase-.28)/(modern?3.5:3.63)))
 const ribbons=(style===3&&floors>0)
 const protrude=style===3?.19:.321
 const a=abs(e.cz)>10&&abs(e.cz)<17&&abs(sin(e.a))<.3&&e.cx>-154&&e.cx<681
 const mid=level>0,near=level===2
 f.front(0,h*.5,0,w,h,color,red?M.BRICK:M.STUCCO,null,[.743,.743,.994,.994])
 if(w<.65)return
 if(w>1.4&&h>3){
  f.box(0,h-.075,.016,w+.09,.218,.3,trim,M.STONE,61)
  waterTable(f,w,tint(color,.677))
 }
 if(w<1.98)return
 if(mid||w>3.5){
  if(kind===2&&front){
   f.box(0,yBase+.041,.085,w,.199,.27,trim,M.STONE,61)
   f.box(0,yBase+.201,.09,w+.055,.113,.383,trim,M.STONE,61)
   frontage(f,w,yBase,trim,glass,level)
  }
  if(floors>0&&w>=2.04){
   const pitch=(h-yBase-.38)/floors
   let col=max(1,round(w/(style===2?2.63:style===3?2.47:2.52)))
   let ww=(w-.39)/col, bw=ww*(ribbons?.915:style===0?.68:.582)
   let hh=pitch*(style===2?.643:ribbons?.68:.57)
   for(let j=0;j<floors;j++){
    let y=yBase+(j+.48)*pitch
    if(ribbons)f.front(0,y,.029,w-.3,hh+.18,0x353b39)
    for(let i=0;i<col;i++){
     let x=(i-(col-1)/2)*ww
     upperWindow(f,x,y,bw,hh,trim,(style===2&&j<floors-1)?0:style,(front&&j<6?level:0),glass)
     if(near&&front&&style===2&&j===0&&w<24&&i%2===0){
      f.box(x,y-.73,.32,bw+.26,.127,.75,trim,M.STUCCO)
      f.box(x,y+.02,.692,bw+.177,.064,.062,coal,M.METAL)
      for(let u=-4;u<=4;u++)f.box(x+u*bw/8,y-.368,.69,.025,.795,.028,coal,M.METAL)
     }
    }
    if(mid&&(ribbons||style===1))f.box(0,y-.46*pitch,.025,w,.126,.259,trim,M.STONE,61)
   }
  }
  if(!floors&&h>5.3&&front&&mid){
   f.box(0,h-.39,.095,w,.112,.222,trim,M.STONE,61)
   if(w>2.5&&style!==3){
    let n=round(w/1.36),pw=w/n
    for(let i=0;i<n;i++)f.front((i-(n-1)/2)*pw,(h+yBase)/2,.036,pw*.794,max(.192,h-yBase-.94),tint(color,.789),M.STUCCO)
   }
  }
 }
 if(mid&&style!==3){
  f.box(0,h+.065,.083,w+.207,.108,protrude+.28,trim,M.STONE,61)
  f.box(0,h-.39,.09,w+.1,.126,.31,trim,M.STONE,61)
  if(near&&front){
   let n=round(w/.38)
   for(let j=0;j<n;j++)f.box(w*((j+.5)/n-.5),h-.244,.196,.151,.218,.158,tint(trim,.94),0,45)
  }
  for(let s of [-1,1])f.box(s*(w/2-.158),(h+yBase)*.5,.04,.249,max(h-yBase,.15),.166,trim,M.STUCCO,29)
 }
 if(tag==='hotel'&&a&&mid){
  f.box(0,h+.581,.022,15.1,1.5,.17,0x2a423d)
  sign(f,0,h+.562,.126,14.89,1.246,'HOTEL PRESIDENT',0xffce86,'Narrow',540,17,true,true)
 }
}
