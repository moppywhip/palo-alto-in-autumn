// California Avenue from the boxing studio to the passage beside FedEx.
// Address numbers decrease as the local u coordinate increases. The front
// elevations here use a second frame facing out across the avenue.
import {M,pi,cos,sin,tint} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {site,solid,glass,plant,west,east,south} from './calParkFrame.js'

const white=0xedece4,slate=0x73777b,alu=0xbfc2bb,graphite=0x37383b,iron=0x302f30
const silver=0xa9adae,shadow=0x67635d,plaster=0xb78965,cabernet=0x9d493d

function boxing(q,l){
 const c=0x242832
 // Two recessed bays. Only the closer one has doors.
 for(let i=0;i<2;i++){
  const t=q.sub(3.271+i*6.657,.017)
  glass(t,l,0,1.749,.017,5.712,2.448,3,alu,0x868d8c,M.GLASS,.077,2.713)
  t.box(0,.421,.164,5.774,.66,.295,white,M.STUCCO,29)
  if(i){
   door(t,0,.241,1.934,2.744,alu,l,'',true,M.GLASS,false,.146)
   for(let s of [-1,1]){
    sign(t,s*1.881,1.847,.151,1.119,.266,'NITO BOXING',white,'Sans',760,1)
    t.front(s*1.881,1.626,.147,.673,.052,white)
   }
   t.flat(0,.158,.793,2.004,.611,graphite,M.FABRIC)
  }else if(l){
   for(let j=0;j<3;j++){
    const f=t.sub(-1.947+j*1.847,.058)
    f.pole(0,0,.932,1.194,.182,j===1?0x763d38:0x423736,M.FABRIC,.182,9)
    f.box(0,1.777,.158,.207,.169,.044,white,M.FABRIC)
    for(let s of [-1,1])f.pipe([0,2.13,.018],[.057*s,2.618,.019],.012,iron,M.METAL,.012,4)
   }
  }
  for(let x of [-2.849,2.849])t.box(x,1.677,.205,.071,2.54,.366,white,M.STUCCO)
  t.box(0,3.076,.228,5.831,.177,.391,white,M.STUCCO)
 }
 const f=q.sub(9.944,.561)
 sign(f,.024,4.229,.02,3.997,.841,'NITO BOXING',0x7b7770,'Sans',820,0,false,true)
 sign(f,0,4.272,.058,3.997,.841,'NITO BOXING',c,'Sans',820,0,false,true)
 sign(f,1.257,3.679,.065,1.057,.232,'RVCA',c,'Sans',750,3)
 f.beam([-1.796,3.891,.034],[1.804,3.789,.034],.039,.031,c)
 f.beam([-1.793,4.631,.034],[1.726,4.777,.034],.039,.031,c)
 if(l){
  for(let x of [-1.77,1.794])f.beam([x,3.83,.062],[x*.817,4.775,.062],.087,.049,c)
 }
}

function barre(q,l){
 const beam=0x667a8f,red=0xab3740
 for(let i=0;i<2;i++){
  const t=q.sub(i*6.509+3.252,0)
  glass(t,l,0,4.146,.006,6.394,2.229,7,alu,0x858d94,M.GLASS,.056)
  glass(t,l,0,1.693,.008,6.412,2.532,5,alu,0x76848b,i?M.BLINDS:M.GLASS,.047,2.436)
  t.box(0,.328,.185,6.411,.414,.391,white,M.STUCCO,29)
  t.box(0,2.996,.343,6.498,.317,.773,beam,M.METAL)
  t.box(0,2.807,.317,6.495,.076,.762,0x9d9c97,M.METAL)
  if(!i){
   door(t,-2.607,.181,1.137,2.724,alu,l,'',false,M.GLASS)
   door(t,.182,.192,1.037,2.7,alu,l,'265',false,M.GLASS)
   t.box(.686,3.254,.688,4.232,.513,.152,0x764444,M.METAL,60)
   sign(t,.68,3.226,.762,4.217,.578,'RAW SMOKE SHOP',0x6b3133,'Sans',780,1,false,true)
   sign(t,.636,3.268,.802,4.198,.573,'RAW SMOKE SHOP',0xd23f37,'Sans',760,1,true,true)
   if(l){
    const dark=0x40343a
    for(let j=0;j<3;j++){
     t.front(1.874,.852+.381*j,.064,1.916,.099,dark)
     for(let a=0;a<13;a++){
      t.front(1.041+a*.132,.981+.382*j,.072,.102,.139,[0x86684b,0x8b4a49,0x78866e,0xa6816a][(a+j)%4])
     }
    }
    for(let x of [-1.599,.857,2.951])t.box(x,1.747,.132,.025,2.022,.026,0x5e5bce,M.GLOW)
    t.front(.686,2.755,.153,4.536,.022,0x8367cf,M.GLOW)
    t.front(1.711,2.199,.155,1.031,.39,dark)
    sign(t,1.711,2.193,.161,.841,.281,'OPEN',0xfd4d52,'Sans',680,2,true)
   }
  }else{
   door(t,-.949,.185,1.971,2.58,alu,l,'267',true,M.GLASS,false,.116)
   t.disk(-1.988,3.158,.761,.341,.341,red,M.METAL,20)
   t.disk(-1.988,3.158,.77,.299,.299,white,M.METAL,20)
   t.disk(-1.988,3.158,.774,.273,.273,red,M.METAL,18)
   sign(t,-1.988,3.15,.779,.329,.416,'p',white,'Sans',480,0)
   sign(t,.609,3.207,.786,4.185,.702,'purebarre',0x753c42,'Sans',570,1,false,true)
   sign(t,.582,3.245,.823,4.185,.702,'purebarre',red,'Sans',560,1,false,true)
   if(l){
    for(let x of [1.037,2.357]){
     t.front(x,1.254,.107,1.302,.78,0x9d6761,M.FABRIC)
     sign(t,x,1.283,.112,1.197,.16,x<2?'purebarre':'PALO ALTO',white,'Sans',630)
    }
   }
  }
 }
 q.box(6.491,2.838,.723,.179,5.415,.247,white,M.STUCCO)
 q.box(6.465,5.669,.713,13.193,.787,1.786,white,M.STUCCO)
 q.box(6.483,5.873,1.583,13.199,.542,.063,beam,M.METAL)
}

function studios(f,l,g){
 solid(f,g,150.009,13.211,163.352,52.153,6.17,white)
 solid(f,g,163.357,12.728,176.996,52.183,6.244,white)
 if(g){
  for(const u of [163.231,169.974,176.814])g.rect(f,u,12.483,.644,.543,.061)
  g.rect(f,156.692,12.482,.198,.234,.04)
  return
 }
 const gym=f.sub(176.97,12.727,south)
 const studio=f.sub(163.198,13.206,south)
 for(let i=0;i<=2;i++)gym.box(.171+i*6.691,2.774,.232,.683,5.321,.571,white,M.STUCCO)
 gym.box(6.811,4.193,.286,13.684,2.094,.461,white,M.STUCCO)
 gym.box(6.813,5.755,.251,13.688,.975,.529,white,M.STUCCO)
 gym.box(6.819,5.91,.709,13.754,.619,.936,0x8190a2,M.METAL)
 boxing(gym,l)
 barre(studio,l)
 const rear=f.sub(163.499,52.189)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*6.48
  glass(rear,l,x,4.357,0,5.644,1.672,4,alu,0x919896,M.BLINDS)
  door(rear,x-.993,.012,1.324,2.605,shadow,l,['267','265','261',''][i],false,M.GLASS)
  rear.box(x-.993,2.739,.392,1.827,.143,.79,0x747d7c,M.METAL)
 }
 const flank=f.sub(176.999,32.466,east)
 flank.box(0,5.972,.043,39.556,.311,.184,0x78828b,M.METAL)
 for(let v of [-17.66,-9.243,.971,15.659])flank.pole(v,.041,.087,5.991,.056,silver,M.METAL,.056,6)
 door(flank,10.93,.024,1.011,2.427,slate,l,'',false,M.BLINDS)
 for(let x of [153.49,162.947,168.247,175.296])plant(f,l,x,22.866,6.244,1.13,1.39,.807)
 f.box(163.414,6.391,31.949,.275,.459,40.231,0xc1b9a9,M.METAL)
}

const indigo=0x3b3981,tile=0x83817b,cream=0xedd9bb,brick=0xae6f5e,navy=0x243553
function archedAwning(f,l,w){
 const n=l===2?9:5
 const p=(x,i,dim=0)=>f.p(x,2.96+(1.29+dim)*cos(i*pi/(2*n)),.035+(1.694+dim)*sin(i*pi/(2*n)))
 for(let i=1;i<=n;i++){
  f.b.quad(p(-w/2,i),p(w/2,i),p(w/2,i-1),p(-w/2,i-1),tint(indigo,1.04-.08*i/n),M.FABRIC)
  for(let s of [-w/2,w/2])f.b.tri(f.p(s,2.96,.035),p(s,i),p(s,i-1),0x302e68,M.FABRIC)
 }
 f.box(0,2.815,1.724,w,.301,.057,indigo,M.FABRIC)
 f.box(0,2.66,1.73,w+.023,.031,.064,0x716695,M.FABRIC)
 if(l){
  for(let d of [-.337,0,.337])for(let i=1;i<=n;i++){
   f.b.quad(p(d*w-.009,i,.006),p(d*w+.009,i,.006),p(d*w+.009,i-1,.006),p(d*w-.009,i-1,.006),0x534c8a,M.FABRIC)
  }
  f.box(0,3.088,.631,w-.073,.077,.082,iron,M.METAL)
 }
}
function flag(f,l){
 const n=l===2?12:7
 const a=0xb9413f,b=0xeee8d7,c=0x343a58
 f.pipe([.08,3.707,.268],[-1.179,4.348,1.815],.022,silver,M.METAL,.024,7)
 const p=(u,v,d=0)=>f.p(-1.179+u*.933+.149*sin(v*pi*1.77),4.348-v*1.461-.356*u,1.816-1.159*u+v*.398+.054*sin(u*17+v*4)+d)
 for(let j=0;j<n;j++){
  const u=j/n,v=(j+1)/n
  for(let i=0;i<13;i++)f.b.quad(p(u,i/13),p(u,(i+1)/13),p(v,(i+1)/13),p(v,i/13),i%2?b:a,M.FABRIC)
  if(u<.51)f.b.quad(p(u,0,.012),p(u,7/13,.012),p(v,7/13,.012),p(v,0,.012),c,M.FABRIC)
 }
 if(l===2)for(let i=0;i<9;i++)for(let j=0;j<(i%2?5:6);j++){
  const v=.037+i*.057,u=.036+j*.089+(i%2?.0445:0)
  f.b.quad(p(u-.01,v,.025),p(u,v+.012,.025),p(u+.01,v,.025),p(u,v-.012,.025),b,M.FABRIC)
 }
}
function hardware(f,l,g){
 const display=f.sub(-2.862,.98,-.068)
 if(g){
  g.rect(display,0,0,1.341,.631,.031)
  g.rect(f,3.686,.554,1.071,.471,.033)
  return
 }
 archedAwning(f,l,7.61)
 flag(f.sub(-2.914,.237),l)
 sign(f,-1.047,3.236,1.771,.856,.398,'251',white,'Sans',690,2,false,true)
 sign(f,.93,3.236,1.771,1.732,.398,'Nob  Hill',white,'Sans',650,2,false,true)
 sign(f,.012,2.859,1.777,4.529,.394,'California Ave Hardware',white,'Sans',640,1,false,true)
 glass(f,l,0,1.539,.014,7.419,2.378,6,alu,0x707571,M.GLASS,.044,2.346)
 door(f,.121,.111,1.876,2.536,alu,l,'251',true,M.GLASS)
 for(let s of [-1,1])f.box(2.304*s,.343,.148,2.519,.517,.304,plaster,M.BRICK)
 display.box(0,1.043,0,1.284,1.733,.47,0x86362b,M.METAL)
 if(!l)return
 for(let i=0;i<6;i++){
  for(let u of [-.311,.311]){
   const q=display.sub(u,.184,0,.432+i*.254)
   q.box(0,0,.061,.578,.187,.372,0xbd3b2f,M.METAL,15)
   q.flat(0,.064,.061,.567,.349,0x502f26,M.METAL)
   q.front(0,.016,.252,.168,.061,0xeee8d6)
   if(l===2)for(let j=-2;j<=2;j++)q.box(j*.098,.081,.063,.058,.114,.119,j%2?0x866752:0x765d46,M.METAL)
  }
 }
 display.box(0,1.986,.018,1.281,.302,.025,0xe1ac3f,M.METAL)
 sign(display,0,1.987,.036,1.152,.157,'HARDWARE',iron,'Sans',720,2)
 const rack=f.sub(3.666,.513,-.097)
 for(let i=0;i<3;i++){
  rack.box(0,.287+.251*i,0,1.037,.052,.465,iron,M.METAL)
  for(let j of [-1,0,1])rack.box(.323*j,.384+.252*i,0,.267,.149,.433,[0x989552,0x549284,cabernet][i],M.FABRIC)
 }
 for(let x of [-.488,.49])rack.box(x,.606,0,.048,.942,.395,iron,M.METAL)
 for(const u of [-2.974,-1.68,1.857,3.148]){
  for(let j=0;j<4;j++)f.front(u,.716+j*.403,.046,1.109,.064,0x544336,M.PLANK)
  if(l===2)for(let j=0;j<8;j++){
   const x=u+(j-3.5)*.122
   f.front(x,1.274+.37*(j%3),.068,.082,.244,[0x937560,0x909278,0x95815c,0x486758][j%4])
  }
 }
}
function printOffice(f,l){
 for(const i of [-1,1]){
  const q=f.sub(i*4.844,.04)
  archedAwning(q,l,8.776)
  for(const j of [-1,1]){
   const t=q.sub(j*2.379,.006)
   if(j===1&&i===1){
    door(t,0,-.369,1.947,2.599,alu,l,'249',true,M.GLASS)
    t.box(0,2.671,.391,2.192,.105,1.887,tile,M.METAL)
    for(let s of [-1,1]){
     const r=t.sub(1.481*s,-.29,s*.309)
     glass(r,l,0,1.652,.125,1.094,2.012,2,alu,0x848486,M.GLASS,.071)
     r.box(0,.394,.255,1.147,.578,.521,tile,M.TILE)
    }
    t.flat(0,.151,.178,2.089,1.27,shadow,M.FABRIC)
    continue
   }
   glass(t,l,0,1.668,.017,3.983,2.049,4,alu,0x939595,M.GLASS,.053)
   t.box(0,.364,.079,4.141,.601,.258,tile,M.TILE)
   t.box(0,.661,.099,4.164,.047,.292,alu,M.METAL)
   if(!l)continue
   for(let j=0;j<13;j++)t.front((j-6)*.302,.384,.213,.143,.154,navy,M.TILE)
   for(let n=0;n<4;n++){
    const x=n-1.5
    if(n===0||n===3)continue
    t.front(x,1.731,.058,.763,.889,0xcfcbc5,M.FABRIC)
    t.front(x,1.944,.064,.655,.238,i===1?0x725973:0x636e8a)
    t.front(x,1.548,.068,.552,.304,n===2?0xb88970:0x90916b)
    t.front(x,1.956,.077,.443,.037,cream)
   }
  }
 }
 const logo=f.sub(1.773,.04)
 sign(logo,-.751,2.996,1.773,.736,.468,'Fed',white,'Sans',790,-1,false,true)
 sign(logo,-.123,2.996,1.773,.511,.468,'Ex',white,'Sans',650,-1,false,true)
 sign(logo,.831,2.996,1.773,1.213,.468,'Office',white,'Sans',470,1,false,true)
}

function barrel(f,l){
 const n=l===2?18:12
 // Shallow barrel vault over the copy shop. The ridge falls into the
 // flat service roof behind the sales floor.
 const p=(i,z,h)=>f.p(188.266+(20.181*i/n),4.111+4*h*(i/n)*(1-i/n),z)
 let v=14.443,H=2.09
 for(const [z,h]of[[18,2.547],[22.685,2.657],[27.345,2.618],[28.747,2.394],[32.941,.054]]){
  for(let i=0;i<n;i++){
   f.b.quad(p(i,z,h),p(i+1,z,h),p(i+1,v,H),p(i,v,H),0xbdb6af,M.GRAVEL)
  }
  v=z;H=h
 }
 for(let i=0;i<n;i++){
  const a=p(i,14.443,2.09),b=p(i+1,14.443,2.09),c=p(i+1,14.443,-.211),d=p(i,14.443,-.211)
  if(!i)f.b.tri(a,b,c,plaster,M.STUCCO)
  else if(i===n-1)f.b.tri(a,b,d,plaster,M.STUCCO)
  else f.b.quad(a,b,c,d,plaster,M.STUCCO)
 }
}

// The two-storey east return is part of the hardware / print shop
// parcel. Its upper wall is visible from the neighboring Park court.
function serviceWing(f,l,g){
 solid(f,g,208.512,27.271,215.948,50.012,5.941,0xccbca5)
 if(g)return
 f.box(212.221,5.932,38.654,7.621,.188,22.879,0xa79782,M.METAL)
 f.flat(212.213,6.032,38.65,7.186,22.234,0xa8a196,M.GRAVEL)
 const back=f.sub(212.288,50.015)
 const eastWall=f.sub(215.955,38.622,east)
 for(const x of [-2.478,0,2.478])glass(back,l,x,4.549,.002,1.69,1.153,2,shadow,0x90908b,M.BLINDS)
 for(const x of [-2.231,.478])door(back,x,.024,1.118,2.593,shadow,l,'',false,M.GLASS)
 for(const x of [-9.527,-5.731,-1.934,1.864,5.662,9.463]){
  glass(eastWall,l,x,4.496,.001,2.571,1.34,3,shadow,0x8b8a81,M.BLINDS)
  if(x===-9.527||x===1.864||x===9.463)door(eastWall,x,.024,1.132,2.471,shadow,l,'',false,M.BLINDS)
 }
 for(const [x,z] of [[210.517,29.118],[213.059,30.612],[212.54,36.989],[212.92,41.427],[212.598,44.932],[211.113,46.297]])plant(f,l,x,z,6.021,1.401,1.211,1.012)
}
function trade(f,l,g){
 serviceWing(f,l,g)
 solid(f,g,179.166,14.134,189.611,46.283,4.109,plaster)
 solid(f,g,189.61,14.484,192.979,46.229,4.111,plaster)
 solid(f,g,192.974,14.134,208.511,46.193,4.11,plaster)
 const q=f.sub(183.866,14.122,south)
 hardware(q,l,g)
 if(g)return
 barrel(f,l)
 f.box(193.84,5.089,14.336,29.299,2.052,.417,plaster,M.STUCCO)
 f.box(193.838,6.131,14.349,29.343,.108,.467,0xae7e5e,M.METAL)
 for(let [x,w] of [[179.562,.811],[188.136,1.122],[198.329,.917],[208.013,.96]]){
  const p=f.sub(x,14.096,south)
  p.box(0,1.978,.101,w,3.867,.279,brick,M.BRICK)
  p.box(0,4.051,.107,w*.66,.32,.305,brick,M.BRICK)
  p.box(0,4.319,.113,w*.431,.244,.324,brick,M.BRICK)
  p.box(0,.742,.124,w+.029,1.346,.293,tile,M.TILE)
  p.box(0,2.948,.318,.221,.278,.176,iron,M.METAL)
  p.front(0,2.948,.411,.159,.161,0xffd4a1,M.GLOW)
 }
 printOffice(f.sub(198.319,14.132,south),l)
 for(let [u,v,w,d,h] of [[187.09,22.715,1.23,2.33,1.649],[187.193,29.522,1.893,2.408,1.582],[185.928,40.84,2.789,1.504,1.144],[204.22,36.99,1.978,2.097,1.291],[204.21,41.316,1.7,2.626,1.277]])plant(f,l,u,v,4.112,w,d,h)
 const end=f.sub(179.154,30.194,west)
 for(let j=-2;j<=2;j++)end.box(6.282*j,2.164,.053,.356,3.981,.278,brick,M.BRICK)
 door(end,7.33,.018,1.011,2.503,shadow,l,'',false,M.BLINDS)
 const back=f.sub(193.865,46.297)
 for(let [u,w] of [[-12.073,2.312],[-6.466,1.348],[4.457,1.229],[10.593,3.271]]){
  if(w>2){
   back.box(u,1.591,.109,w,3.11,.192,0x726d5f,M.METAL)
   if(l)for(let j=0;j<15;j++)back.front(u,.251+.192*j,.212,w-.157,.153,0x978c7e,M.METAL)
   back.box(u,3.319,.731,w+.499,.191,1.518,0x9b8d75,M.METAL)
  }else door(back,u,.028,w,2.615,shadow,l,'',false,M.GLASS)
 }
}

export const tradeSites=[site(43237,6.203,studios),site(43238,6.101,trade)]
