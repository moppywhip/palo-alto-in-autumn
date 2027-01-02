// Window and entrance dimensions are measured on the plane of that
// face. On the steep roofs the upstairs frames sit on the dormer face.
import {M,pi,sin,cos,tint,min,max,round} from './palette.js'
import {sash} from './carpentry.js'
import {sign} from './atlas.js'
import {both} from './bryantNeighborsRoof.js'

export const cream=0xe8e1cc,white=0xf1ede2,dark=0x343837,iron=0x46463e,wood=0x926040
const glass=0x85969a,gold=0xab8747
export function lights(q,l,x,y,w,h,n=1,panes=1,c=cream,shutter=0,glazing=glass){
 sash(q,x,y,.009,w,h,n,c,l,panes,glazing)
 if(!shutter)return
 const pitch=min(.421,w*.319)
 for(const t of both){
  const u=x+t*(w/2+pitch/2+.103)
  q.box(u,y,.046,pitch,h+.104,.081,shutter,M.PLANK,31)
  if(!l)continue
  for(const j of [-1,0,1])q.box(u,y+j*(h/2+.012),.097,pitch+.009,.081,.048,tint(shutter,1.187),M.PLANK,29)
  if(l===2)for(let z=-h/2+.078;z<h/2-.06;z+=.059)q.front(u,y+z,.09,pitch-.072,.013,tint(shutter,.621))
 }
}
export function fan(q,l,x,y,w,h,c,panes=0){
 const n=l===2?18:10,r=w*.5
 const center=q.p(x,y,.039)
 for(let i=0;i<n;i++){
  const t=i*pi/n,u=t+pi/n,X=x+cos(t)*r,Y=y+sin(t)*h,U=x+cos(u)*r,V=y+sin(u)*h
  q.b.tri(center,q.p(X,Y,.039),q.p(U,V,.039),0x647d86,M.GLASS,[-q.v,0,q.u])
  q.beam([X,Y,.086],[U,V,.086],.072,.091,c,M.PLANK)
 }
 q.box(x,y,.091,w+.136,.085,.134,c,M.PLANK,29)
 if(l)for(let j=1;j<=panes;j++){
  const a=j*pi/(panes+1)
  q.beam([x,y,.074],[x+cos(a)*r,y+sin(a)*h,.074],.027,.034,c,M.PLANK)
 }
}
export function porchLight(q,l,x,y,c=dark){
 q.box(x,y,.088,.141,.277,.117,c,M.IRON,29)
 q.box(x,y,.169,.132,.199,.129,0xf6d49d,M.GLOW,29)
 for(let j of both)q.box(x,y+j*.113,.154,.184,.036,.2,c,M.IRON)
 if(!l)return
 for(let j of both)q.box(x+j*.062,y,.235,.016,.213,.016,c,M.IRON)
 q.box(x,y+.146,.159,.127,.041,.134,c,M.IRON)
 if(l===2)q.ball(x,y+.179,.156,.031,gold,M.METAL,.036,.031,6)
}
export function number(q,l,x,y,text,c=dark){
 if(l)sign(q,x,y,.149,.079*String(text).length,.127,String(text),c,'Serif',670,1)
}
export function entry(q,l,y,c,trim=cream,w=.969,h=2.094,glazed=0){
 const Y=y+h*.5,t=y+h
 q.box(0,Y,.037,w+.087,h+.028,.069,tint(c,.477),M.PLANK,29)
 q.front(0,Y,.076,w,h,c,M.PLANK)
 for(const j of both)q.box(j*(w/2+.077),Y,.085,.133,h+.106,.151,trim,M.PLANK,29)
 q.box(0,t+.088,.097,w+.331,.181,.177,trim,M.PLANK,31)
 q.box(0,y+.022,.084,w+.062,.043,.17,tint(trim,.693),M.METAL,29)
 if(glazed){
  q.front(0,y+h*.713,.081,w-.226,h*.397,glass,M.WINDOW)
  for(let k=1;k<glazed;k++)q.front((w-.226)*(k/glazed-.5),y+h*.713,.093,.026,h*.397,c)
  if(glazed>1)for(let k of both)q.front(0,y+h*(.713+k*.064),.092,w-.216,.024,c)
 }
 if(!l)return
 q.box(0,t+.201,.111,w+.39,.058,.223,tint(trim,1.035),M.PLANK)
 for(let j of both){
  q.front(j*(w/2-.023),Y,.083,.017,h-.02,tint(c,.739),M.PLANK)
  for(let [u,v]of [[.281,.35],...glazed?[]:[[.71,.419]]]){
   q.front(j*w*.218,y+h*u,.084,w*.343,h*v,tint(c,.676),M.PLANK)
   q.front(j*w*.218,y+h*u-.004,.087,w*.343-.041,h*v-.043,tint(c,1.123),M.PLANK)
   q.front(j*w*.218,y+h*u,.09,w*.343-.086,h*v-.089,c,M.PLANK)
  }
 }
 const x=w*.397
 q.box(x,y+1.009,.103,.063,.212,.036,gold,M.METAL)
 q.pipe([x,y+.981,.111],[x,y+.981,.156],.021,gold,M.METAL,.022,6,false)
 q.ball(x,y+.981,.166,.038,gold,M.METAL,.038,.037,l===2?8:5)
 if(l===2)q.disk(x,y+1.071,.124,.021,.021,dark,M.METAL,8)
}

// The apron and door meet at .146 above the street datum. Distinguish
// flush timber doors with offset ribbon lights from panelled carriage
// doors, which have a row of small windows across the top.
export function garage(q,l,w,h,c,trim,lights=0,flush=false){
 q.b.observeGarage?.(q,w)
 const y=.146+h/2
 q.box(0,y,.026,w+.083,h+.051,.04,tint(c,.506),M.PLANK,29)
 for(const j of both)q.box(j*(w*.5+.08),y,.092,.142,h+.018,.174,trim,M.PLANK,29)
 q.box(0,.223+h,.092,w+.302,.162,.181,trim,M.PLANK,31)
 for(let j=0;j<4;j++){
  const v=y+(j-1.5)*h/4
  q.box(0,v,.064,w-.04,h/4-.016,.032,tint(c,1-.014*j),M.PLANK,49)
  if(lights<0){
   q.front(w*.313,v,.087,w*.234,.132,dark,M.GLASS)
   continue
  }
  if(flush)continue
  const n=lights||round(w/.837),d=(w-.104)/n
  for(let k=0;k<n;k++){
   const u=(k+.5-n*.5)*d
   if(lights&&j===3){
    q.front(u,v,.086,d-.088,h*.161,0x455358,M.GLASS)
    for(let i of [-1,0,1])q.front(u+d*i*.226,v,.091,.024,h*.163,trim)
    q.front(u,v,.092,d-.085,.029,trim)
   }else if(l){
    q.front(u,v,.083,d-.099,h/4-.098,tint(c,.754),M.PLANK)
    q.front(u,v-.006,.088,d-.138,h/4-.147,tint(c,1.025),M.PLANK)
    if(l===2)q.front(u,v+.005,.092,d-.172,h/4-.197,tint(c,.977),M.PLANK)
   }
  }
 }
 if(l)q.box(0,.167,.102,w,.033,.039,dark,M.METAL,29)
 if(l===2&&flush)for(let i=1;i<16;i++)q.front(0,.146+h*i/16,.082,w-.059,.008,tint(c,.763),M.PLANK)
}

export function column(f,l,x,z,base,top,d,c){
 f.box(x,(base+top)/2,z,d,top-base,d,c,M.PLANK,15)
 for(const [y,j]of [[base,1],[top,-1]]){
  f.box(x,y+j*.063,z,d+.076,.126,d+.076,c,M.PLANK)
  if(l)f.box(x,y+j*.149,z,d+.043,.043,d+.043,tint(c,.925),M.PLANK)
 }
}
export function vent(q,l,x,y,w,h,c){
 q.front(x,y,.013,w+.09,h+.082,c,M.PLANK)
 q.front(x,y,.023,w,h,0x48493d)
 if(l)for(let v=-h*.5+.025;v<h*.5;v+=.053)q.front(x,y+v,.036,w,.022,tint(c,.796),M.PLANK)
}
export function planks(q,l,w,h,base,c){
 if(l!==2)return
 for(let v=base+.16;v<h;v+=.16)q.front(0,v,.007,w,.012,tint(c,.791),M.PLANK)
}
export function drain(q,l,x,h,c){
 if(!l)return
 q.box(x,h/2+.06,.113,.084,h-.12,.116,c,M.METAL)
 q.beam([x,.209,.102],[x,.133,.387],.087,.109,c,M.METAL)
 if(l===2)for(let y of [.416,h-.418])q.box(x,y,.137,.118,.031,.094,tint(c,.778),M.METAL)
}

// The return follows the soffit from jamb to jamb. A small radius gives
// square shoulders, a half-width radius gives a round opening.
export function reveal(q,l,w,spring,cap,depth,c,r=w/2,trim=0){
 const n=l===2?9:l?6:4,D=w/2-r
 const top=typeof cap==='function'?cap:()=>cap
 const profile=[]
 for(const side of both)for(let i=0;i<=n;i++){
  if(!D&&side>0&&!i)continue
  const a=(side<0?n-i:i)*pi/(2*n)
  profile.push([side*(D+r*sin(a)),spring+r*cos(a)])
 }
 for(let j=0;j+1<profile.length;j++){
  const [x,y]=profile[j],[X,Y]=profile[j+1]
  q.b.quad(q.p(x,y,0),q.p(X,Y,0),q.p(X,top(X),0),q.p(x,top(x),0),c,M.STUCCO)
  q.b.quad(q.p(X,Y,-depth),q.p(x,y,-depth),q.p(x,top(x),-depth),q.p(X,top(X),-depth),tint(c,.823),M.STUCCO)
  q.b.quad(q.p(x,y,-depth),q.p(X,Y,-depth),q.p(X,Y,0),q.p(x,y,0),tint(c,.857),M.STUCCO)
  if(trim&&l)q.beam([x,y+.037,.028],[X,Y+.037,.028],.079,.061,trim,M.STUCCO)
 }
 if(typeof cap==='number')q.flat(0,cap,-depth/2,w,depth,c,M.STUCCO)
}

export function balustrade(q,l,w,bottom,top,c,d=.089,metal=false){
 const m=metal?M.IRON:M.PLANK
 for(let y of [bottom+.107,top-.037])q.box(0,y,0,w,d*.721,d,c,m)
 if(!l){q.front(0,(bottom+top)/2,0,w,top-bottom,c,M.FENCE);return}
 const n=Math.max(1,Math.round(w/(metal?.115:.141)))
 for(let i=0;i<n;i++)q.box(w*((i+.5)/n-.5),(bottom+top+.077)/2,0,d*.394,top-bottom-.188,d*.423,c,m,15)
 if(l===2)q.box(0,top+.008,0,w+.025,.033,d+.048,tint(c,1.121),m)
}
