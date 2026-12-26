import {Batch,Frame,segment,edge,up} from './mesh.js'
import {pi,TAU,cos,sin,hypot,abs,min,max,clamp,round,floor,atan2,rng,tint,blend,M,cream,gold,coal,brick,rail,hex} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
const brass=0xd0a462,shale=0x494539,chalk=0xf5ecd8
const trimColors=[0x1d4440,0x363234,0x364749,0x402c26,0x434139,0x312c29,0x7b3c2d,0x5c463b,0x503a33,0x395149,0x393931,0x292d2c]
const fabrics=[0x1f4741,0x252e30,0x8e2f23,0x346857,0x344856,0x9d4835,0x48584c,0x34383b]
const blocks=[
 [-146,'Coupa Café',0],[-133,'Palo Alto Books',2],[-114,'New York Sandwiches',1],[-101,'NATURAL MATTRESS',6],[-68,'STARBUCKS',0],[-52,'T-Mobile',6],[-44,'T4',4],[-33,'Palo Alto Bicycles',5],[-16,'PHỞ HÀ NỘI',7],
 [13,'ARAKI',7],[18.7,'SCOOP',4],[24.3,'Oklava',1],[33.8,'STEAM',7],[42.3,'UNIVERSITY BOOKS',2],[58,'THE HOME SHOP',6],[68.7,'THE TAP ROOM',3],
 [101,'Fidelity',6],[111,'ARNOLDI',6],[120,'Oren’s Hummus',3],[133.9,'LOCAL UNION 271',3],[147.5,'MINISO',6],[157,'CAFÉ',0],
 [192,'WELLS FARGO',6],[215,'Color Me Mine',6],[222,'BRANDY MELVILLE',5],[233,'BEVRI',3],[245,'KHAZANA',5],[276,'MEDALLION',6],[289,'DESIGN WITHIN REACH',6],[298,'CREPEVINE',1],[308,'Visual Comfort',6],[323,'PENINSULA',5],
 [355,'YAYOI',7],[361,'PHO BANH MI',7],[368,'PENINSULA OPTICAL',6],[377,'Café Venetia',0],[385,'Taste',3],[404,'COWPER',5],[441,'Peet’s Coffee',0],[454,'OLIVE',3],[464,'ROOH',3],[478,'CIELO',5],[495,'Bellini',3],[550,'BLUE BOTTLE COFFEE',0],[617,'TOWN & COUNTRY',5],[637,'PAPER SOURCE',6],[664,'WELLS FARGO',6]
]
const blocksS=[[-136,'Peninsula Creamery',4],[-107,'ARYA',3],[-69,'Sweet Maple',1],[-59,'VERVE COFFEE',0],[-44,'Sprout',3],[-36,'YUMMY FUTURE',0],[-28,'VIZAVOO',6],[-18,'NODE',6],
 [37,'PIZZA MY HEART',3],[45,'ZINGSTERS',5],[53,'Verizon',6],[61,'FJÄLLRÄVEN',5],[71,'JUUT',6],
 [102,'THE SHADE STORE',6],[114,'Salt & Straw',4],[134,'LENSCRAFTERS',6],[151,'KEEN',5],
 [187,'Arts & Crafts',6],[201,'J.P. MORGAN',6],[215,'Curry Pizza House',3],[224,'SLIDERBAR',3],[235,'BURMA RUBY',7],[245,'QUALIA',6],[279,'CVS pharmacy',6],[297,'AVOCADO',6],[306,'STARBUCKS',0],[315,'DOLMA',5],[322,'Letter Perfect',2],[329,'CHICO’S',5],[365,'UNION BANK',6],[382,'Peninsula Coffee',0],[397,'KIPLING',5],[413,'SOMISOMI',4],[421,'Chantal Guillon',1],[426,'SUSHIRRITO',7],[444,'Cleaners',5],[452,'G V PALO ALTO',5],[459,'AT&T',6],[472,'Hemingway’s',0],[489,'PRESIDENT BARBER',6],[530,'JOE & THE JUICE',4],[550,'Ground Floor',6],[574,'Simply Be',5],[589,'PALO ALTO EYES',6],[604,'TAMARINE',7],[620,'BAY BOOKS',2],[635,'NEW GROVE',6],[662,'WEBSTER',6]]
const others=[['COFFEE BAR',0],['CEDAR',6],['Bread & Butter',1],['COMMON ROOM',3],['LOOP',5],['The Paper Shop',2],['SUSHI',7],['BAY OPTICAL',6],['Creamery',4],['SOBA',7],['EAST WEST',5],['Botanica',6],['HOUSE',6],['PIAZZA',3],['FRAME',6],['Juniper',5],['ORCHARD',1],['Garden Café',0]]
export function upperWindow(f,x,y,w,h,frame,style,level,color=0xaabad0){
 const a=style===2&&w>.83&&h>1.3,k=level===2
 const glass=style===3?0x82949b:color
 if(level<1){f.front(x,y,.034,w,h,glass,M.WINDOW,[0,0,1,1]);return}
 if(a){
  f.arch(x,y-h/2-.09,.052,w+.16,h+.16,frame)
  f.arch(x,y-h/2,.069,w,h,0x40545c,M.GLASS)
  f.ring(x,y+h/2-w/2,.082,w/2,w/2,.107,frame)
  f.front(x,y-w*.234,.096,w,.048,0x4e4230)
  if(k)for(let j=1;j<6;j++)f.pipe([x,y+h/2-w/2,.098],[x+.487*w*cos(j*pi/6),y+h/2-w/2+.487*w*sin(j*pi/6),.098],.018,frame,0,.018,4,false)
  f.front(x,y-w*.25,.083,w,h-w*.5,glass,M.WINDOW,[0,0,1,1])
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
function hanging(f,x,y,c,letter,level){
 if(level<2)return
 f.pipe([x,y,0],[x,y,1.12],.034,coal,M.METAL,.034,6)
 f.pipe([x,y+.36,0],[x,y,.62],.022,coal,M.METAL,.022,5)
 f.ball(x,y,1.15,.053,brass,M.METAL)
 for(let z of [.435,.93])f.pipe([x,y,z],[x,y-.256,z],.009,coal,M.METAL,.009,5)
 f.box(x,y-.509,.69,.084,.578,.76,c)
 for(let s of [-1,1]){
  let t=f.sub(x,.69,s*pi/2)
  t.front(0,y-.51,.045,.707,.524,brass)
  t.front(0,y-.51,.048,.677,.494,c)
  sign(t,0,y-.51,.052,.587,.382,letter,cream,'Fraunces',640,5,false)
 }
}
function shop(f,w,h,name,type,style,r,level,brickC){
 const near=level===2
 const mid=level>=1
 const c=style===3?0x37454a:r.pick(trimColors),trim=r.pick([c,0x2d302e,0x5e4833,0x293227])
 const typeface=r.pick(['Narrow','Sans','Fraunces','Sans','Narrow'])
 const size=Math.max(1.85,min(w-.3,name.length*.385+.5))
 const aw=r()>.48||name==='Oklava'||name==='STEAM'
 const cloth=r.pick(fabrics),pattern=r()<.34?2:1
 const pale=r()<.27&&style!==3
 const signbar=pale?0xf1e5d0:c
 const signC=pale?0x372e27:r.pick([0xf7eac7,0xffe6ac,0xf4e5c7,0xfff8e5])
 const transom=h>4.2
 let mullions=max(2,round(w/1.57)),doorIndex=r.pick([0,mullions-1,floor(mullions/2)])
 const dx=(w-.28)/mullions,doorX=(doorIndex-(mullions-1)/2)*dx
 const bar=h-.62
 const top=bar-.57,bot=.32
 if(!mid){f.front(0,top*.5+.1,.012,w-.16,top-.32,0x64564d,M.GLASS);f.front(0,bar,.017,w-.17,.84,c);return}
 f.box(0,.257,.092,w,.232,.209,0x8b7b66,M.STONE,29)
 f.front(0,(top+bot)*.5,.119,w-.24,top-bot,0xf0ebe1,50+type,[0,0,1,1])
 for(let j=0;j<=mullions;j++){
  let x=(j-mullions*.5)*dx
  f.box(x,top/2+.176,.148,j===0||j===mullions?.113:.062,top-.267,.122,trim,M.METAL,29)
  if(j<mullions&&j!==doorIndex)f.box(x+dx*.5,bot+.064,.208,dx,.137,.142,c,M.PLANK,29)
 }
 f.box(0,bar,.151,w-.055,1.07,.31,signbar,M.STUCCO,61)
 if(near){
  for(let s of [-1,1]){
   f.box(s*(w/2-.121),h*.5,.143,.236,h-.21,.28,brickC,M.STONE,29)
   f.box(s*(w/2-.121),.44,.19,.308,.594,.342,tint(brickC,.78),M.STONE,29)
  }
  let th=2.54
  if(transom)f.box(0,th+.13,.189,w-.2,.071,.104,trim,0,29)
  f.box(doorX,1.39,.235,1.155,2.486,.089,trim,M.PLANK,29)
  f.front(doorX,1.524,.286,.963,2.007,0xe7ded3,50+type,[.37,0,.661,.766])
  for(let y of [.414,2.551])f.box(doorX,y,.284,1.107,.14,.05,c,M.METAL,29)
  f.box(doorX+.417,1.31,.357,.033,.56,.104,brass,M.METAL,29)
  f.front(doorX,1.862,.294,.411,.224,0x17463c)
  sign(f,doorX,1.862,.299,.344,.173,'OPEN',chalk,'Narrow',540,13)
  f.flat(doorX,.159,.603,1.268,.776,0x514239,M.FABRIC)
 }
 for(let j of [-.491,.48])f.box(0,bar+j,.325,w-.119,.045,.081,pale?0xb39760:brass,0,29)
 if(name){
  sign(f,0,bar,.344,min(w-.464,size),.664,name,signC,name.includes('é')?'Fraunces':typeface,620,typeface==='Narrow'?7:5,!pale,true)
 }
 if(aw&&h>=4.15&&w>3.55){
  let span=w>8.4?2:1
  for(let j=0;j<span;j++)awning(f,(w/span)*(j-(span-1)/2),bar-.543,.236,w/span-.294,1.24,cloth,pattern,level)
 }else if(near&&w>3.96){
  if(w<13.2&&r()>.3)hanging(f,-w*.5+.28,3.56,c,name.split(' ')[0].slice(0,name.length>6?1:5),level)
  let lamps=max(1,round(w/3.2))
  for(let j=0;j<lamps;j++){
   let x=w*.8*((j+.5)/lamps-.5),y=bar+.52
   f.pipe([x,y-.08,.36],[x,y+.27,.723],.025,rail,M.METAL,.025,6)
   f.pole(x,.722,y+.083,.211,.172,rail,M.METAL,.055,7)
   f.pole(x,.722,y+.061,.032,.14,0xffdb91,M.GLOW,.131,7)
  }
 }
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
 const rr=rng(id+round(f.x*17+f.z*18))
 const a=abs(e.cz)>10&&abs(e.cz)<17&&abs(sin(e.a))<.3&&e.cx>-154&&e.cx<681
 const mid=level>0,near=level===2
 f.front(0,h*.5,0,w+.006,h,color,red?M.BRICK:M.STUCCO,null,[.743,.743,.994,.994])
 if(w<.65)return
 if(w>1.4&&h>3){
  f.box(0,h-.075,.016,w+.09,.218,.3,trim,M.STONE,61)
  f.box(0,.36,.04,w,.46,.14,tint(color,.677),M.STONE,29)
 }
 if(w<1.98)return
 if(mid||w>3.5){
  if(kind===2&&front){
   f.box(0,yBase+.041,.085,w,.199,.27,trim,M.STONE,61)
   f.box(0,yBase+.201,.09,w+.055,.113,.383,trim,M.STONE,61)
   let arr
   if(a){
    let list=e.cz>0?blocksS:blocks
    arr=list.filter(([x])=>x>=e.cx-w/2-.12&&x<e.cx+w/2+.12)
    if(e.dx<0)arr.reverse()
   }
   let n=arr?.length||max(1,Math.round(w/8.5))
   if(w/n<3.21)n=Math.max(1,floor(w/3.21))
   for(let j=0;j<n;j++){
    let [name,type]=arr?.[j]?.slice(1)||rr.pick(others)
    if(abs(f.x+9.3)<3.2&&abs(f.z-77.7)<8){name='BELL’S BOOKS';type=2}
    if(tag==='ramona'&&abs(e.a)>1){name=['LA STRADA','BISTRO','PALO ALTO'][j%3];type=3}
    shop(f.sub((j-(n-1)/2)*w/n,0),w/n,yBase,name,type,style,rr,level,trim)
   }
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
