import {Batch,Frame,sub,add,normal,unit,mul,up,segment} from './mesh.js'
import {M,TAU,pi,abs,tint,blend,rng,round,min,max,cos,sin,hypot,smooth,mix,clamp} from './palette.js'
import {driver} from './drivers.js'
import {textFit,pic} from './atlas.js'
// Shared collision and parking dimensions in metres, plus parameters for
// the browser silhouettes. Front is local +X.
// length, width, height, wheelbase, tire radius, shoulder, rear glass starts,
// roof starts, roof ends, front glass ends, profile, spoke count
export const specs=[
 [4.698,1.85,1.44,2.866,.332,.876,-.825,-.382,.086,.564,0,10],
 [4.176,1.779,1.484,2.568,.312,.902,-.951,-.651,.111,.594,1,6],
 [4.695,1.936,1.677,2.852,.358,1.017,-.924,-.619,.165,.576,2,7],
 [4.828,1.831,1.463,2.783,.332,.885,-.756,-.376,.119,.545,0,5],
 [4.844,1.891,1.822,2.818,.393,1.104,-.934,-.751,.184,.547,2,6],
 [4.472,1.842,1.311,2.611,.326,.811,-.817,-.289,.096,.546,3,5],
 [4.652,1.822,1.567,2.75,.346,.973,-.946,-.733,.174,.561,1,8],
 [5.404,2.01,1.856,3.215,.406,1.169,-.317,-.253,.264,.565,4,6],
 [4.788,1.915,1.646,2.883,.361,.962,-.869,-.461,.091,.577,0,9],
 [5.081,1.965,1.808,3.048,.372,1.034,-.949,-.793,.254,.665,1,7],
 [4.668,1.83,1.427,2.866,.345,.921,-.789,-.35,.115,.538,3,8],
 [4.023,1.75,1.504,2.51,.315,.932,-.926,-.678,.118,.568,1,6]
]
export const paint=[0xf4f0e7,0xecebe4,0xf5f7fa,0xe6e4db,0x23252b,0x272c34,0x2e333a,0x444348,0x63666b,0x71797c,0xaeb5b8,0xb2b4b6,0xc6c6c3,0x9ca9ae,0x37516c,0x1d3656,0x263f70,0x8b2326,0xb33128,0x466059,0x707951,0x907057,0xc2b3a3]
const white=0xffffff,black=0x191d21,shadow=0x15171a,chrome=0xd4d5d3,silver=0x9fa5a9
const body=58,glazing=59,steel=M.METAL,trim=M.CHROME,red=0x9b1013
export function plate(id){
 return pic('state'+id,137,66,(g,w,h)=>{
  g.fillStyle='#eeeae5';g.fillRect(0,0,w,h)
  g.lineWidth=2;g.strokeStyle='#969b97';g.strokeRect(1,1,w-2,h-2)
  textFit(g,'California',w/2,12,70,18,'Script',400,'#c53b35')
  // Fictional registration with nonstandard length.
  textFit(g,['BAY · 24','TW 183','EV 914','CY 331','PA 940','CAL 68','CA 317','PEN 14','AL 634','SF 147','NC 812','SJ 824'][id],w/2,39,w-29,33,'Narrow',600,'#273b50',4)
  g.fillStyle='#813f49';g.fillRect(6,5,16,9)
  g.fillStyle=id%2?'#9ba44a':'#d38154';g.fillRect(w-23,5,16,9)
  g.fillStyle='#373431'
  for(let x of [25,w-25])for(let y of [8,h-8]){g.beginPath();g.arc(x,y,2,0,TAU);g.fill()}
 })
}
function wheels(f,x,R,W,lv,type,count){
 const tire=0x242629,large=type===4||type===7
 const rim=large?.615*R:.708*R,side=lv===2?30:lv===1?16:9
 for(let s of [-1,1]){
  const Z=W-.016,ox=Z-.098,ii=type%3===2
  const first=f.b.vi
  let a=f.sub(x,s*ox,s===1?0:pi)
  let c=ii?0x5a6268:0xc8cbcc
  a.pipe([0,R,-.104],[0,R,.087],R,tire,0,R,side)
  a.disk(0,R,.088,rim,rim,c,steel,side)
  if(lv>0){
   a.pipe([0,R,.077],[0,R,.106],R,tire,0,R*.911,side)
   a.disk(0,R,.107,rim,rim,0x25272b,steel,side)
   a.ring(0,R,.109,rim*.906,rim*.906,rim*.094,ii?0x72757a:0xdbdedd,trim,side,0,TAU)
   a.ring(0,R,.111,rim*1.095,rim*1.095,.011,0x353638,0,side,0,TAU)
   a.disk(0,R,.113,rim*.322,rim*.322,c,steel,16)
   if(lv===2){
    a.disk(0,R,.108,rim*.783,rim*.783,0x707074,steel,side)
    a.ring(0,R,.109,rim*.45,rim*.45,rim*.056,0x393a3e,0,22,0,TAU)
    a.box(rim*.618,R,.11,rim*.243,rim*.651,.009,type===5?0xcc3027:0x333031)
    a.disk(0,R,.119,.037,.037,0x313638,0,14)
    a.ring(0,R,.121,.016,.016,.004,chrome,trim,12,0,TAU)
    for(let j=0;j<5;j++)a.disk(.046*cos(j*TAU/5),R+.046*sin(j*TAU/5),.118,.0071,.0071,0x474947,0,6)
   }
   for(let j=0;j<count;j++){
    let angle=(j+.24)*TAU/count
    const p=(q,r,z)=>a.p(rim*r*cos(angle+q),R+rim*r*sin(angle+q),z)
    let width=count<7?.23:.163
    a.b.quad(p(-width,.241,.115),p(-.076,.94,.11),p(.121,.94,.11),p(width,.241,.115),c,steel,[0,.2,s*.98])
    if(lv===2){
     a.b.quad(p(-width,.241,.116),p(-.076,.94,.113),p(-.017,.94,.113),p(.001,.241,.116),ii?0x8f989b:0xe7e7e6,trim,[0,.12,s*.98])
     if(count<7)a.b.quad(p(.13,.279,.116),p(.239,.936,.115),p(.322,.937,.115),p(.24,.314,.117),c,steel,[0,.11,s*.99])
    }
   }
  }
  // The wheel material has no texture. Store the local axle in the two spare
  // UV channels so the vehicle shader can spin the tire, spokes and hub.
  for(let i=first;i<f.b.vi;i++){f.b.v[i*5+3]=64+x;f.b.v[i*5+4]=R}
 }
}
// A smoothed skin through a set of open section curves. Compressing the corners
// along each section gives the glazing a separate normal from the metal lip.
export function skin(b,lattice,side,mat,tint,orientation=1){
 let n=lattice.length,m=lattice[0].length,start=b.vi
 b.space(n*m,(n-1)*(m-1)*6)
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  let p=lattice[i][j]
  let t=sub(lattice[min(n-1,i+1)][j],lattice[max(0,i-1)][j])
  let q=sub(lattice[i][min(m-1,j+1)],lattice[i][max(0,j-1)])
  let N=mul(normal(t,q),side*orientation)
  let h=b.vert(p,N,tint,mat,i/(n-1),j/(m-1),mat===body?clamp(.62+p[1]*.611,.62,1):1)
  if(i&&j){b.idx(h-m-1,h-1,h);b.idx(h-m-1,h,h-m)}
 }
}
// Attachment points on the individual bumper and trunk surfaces.
const mounts=[
 [2.322,.734,2.352,.421],[1.984,.775,2.09,.468],[2.318,.786,2.344,.494],
 [2.337,.783,2.411,.474],[2.164,.709,2.371,.551],[2.224,.463,2.211,.397],
 [2.202,.767,2.331,.464],[2.628,.791,2.624,.545],[2.387,.798,2.398,.445],
 [2.543,.595,2.532,.582],[2.22,.747,2.31,.491],[1.934,.512,1.934,.443]
]
export function carTrim(type,lv){
 const b=new Batch(160),f=new Frame(b)
 const [rear,rh,nose,nh]=mounts[type]
 if(lv)for(let side of [-1,1]){
  const q=f.sub(side*(side<0?rear:nose),0,-side*pi/2),y=side<0?rh:nh
  const offset=type===4&&side<0?.534:0
  q.box(offset,y,-.012,.325,.169,.035,0x25282a,steel)
  q.front(offset,y,.007,.305,.152,white,M.SIGN,plate(type))
 }
 driver(b,type,lv)
 return b
}
export function carModel(type,lv){
 let b=new Batch(1800),f=new Frame(b)
 const [L,width,H,wheelBase,R,S,backTop,r0,r1,frontTop,style,count]=specs[type]
 const W=width/2,X=L/2,ra=-wheelBase/2+.027,fa=wheelBase/2+.047
 const SUV=style===2||type===8,ev=[0,2,8].includes(type),pickup=style===4,sport=style===3
 const base=pickup?.254:SUV?.212:.157,lip=pickup?.316:base+.067
 const finish=type%3===0||ev?0x23262b:0xddddda
 let well=R+.034,frontHeight=H*.33,bt=S-.04
 function wid(u){return W*(1-.022*u*u-.184*smooth(.833,1.025,abs(u))**2-.041*smooth(.88,.999,abs(u)))}
 function belt(u){return S+.028-.066*u+.039*cos((u+.75)*2.12)-.049*smooth(.765,.993,abs(u))-.034*smooth(.92,.995,u)}
 function bonnet(u){return belt(u)+.056+.035*(1-u*u)+.037*smooth(.43,.721,abs(u))}
 let xs=[-1,-.992,-.964,-.91,-.83,-.169,.131,.884,.95,.987,1]
 for(let x of [ra,fa])for(let j=0,N=lv===2?13:lv===1?8:4;j<=N;j++)xs.push((x-cos(j*pi/N)*well)/X)
 xs=[...new Set(xs)].sort((a,b)=>a-b)
 // Tapered fenders, wheel wells and rocker panels.
 for(let s of [-1,1]){
  let rings=[],deck=[]
  for(let u of xs){
   let x=u*X,w=wid(u),y=belt(u)
   let dx=Math.min(abs(x-ra),abs(x-fa))
   let arch=dx<=well+.002
   let low=arch?R+Math.sqrt(max(0,well*well-dx*dx)):base+.026*abs(u)
   let rim=Math.min(low+.066,y-.087)
   rings.push([[x,low,s*(w-(arch?.021:.101))],[x,rim,s*(w-(arch?.002:.034))],[x,mix(rim,y,.35),s*w],[x,mix(rim,y,.84),s*(w+.003)],[x,y,s*(w-.013)],[x,y+.048,s*(w-.048)],[x,bonnet(u)-.015,s*(w-.145)],[x,bonnet(u)-.007,s*(w-.22)]])
   deck.push([[x,bonnet(u)-.008,s*(w-.221)],[x,bonnet(u),s*(w-.39)],[x,bonnet(u)+.007,0]])
  }
  skin(b,rings,s,body,white)
  skin(b,deck,s,body,white)
  const q=f.sub(0,0,s>0?0:pi)
  if(lv>0)for(let A of [fa,ra]){
   q.disk(s*A,R,W-.106,well+.043,well+.052,0x13161b,0,19)
   q.ring(s*A,R,W+.004,well+.001,well+.001,SUV||pickup?.031:.017,SUV||pickup?black:0xf8f8f6,SUV||pickup?0:body,lv===2?19:9)
   if(lv===2)q.ring(s*A,R,W+.005,well-.012,well-.012,.013,0x27272a,0,19)
  }
  q.box(.045*s,base+.059,W-.089,wheelBase-2*well+.05,.109,.139,SUV?black:0xe5e4e4,SUV?0:body)
  if(lv===2)q.box(.033*s,base+.048,W-.01,wheelBase-2*well+.09,.026,.037,0x64686b,steel)
 }
 f.box(0,base+.14,0,L-.479,.252,width-.391,0x1e2022)
 // Smooth compound curvature over the roof, windscreen and rear glass.
 const a=backTop*X,c=r0*X,d=r1*X,e=frontTop*X,divider=(c+d)*.5+.067
 const U=W*(pickup?.883:SUV?.821:.788)
 const lower=x=>bonnet(x/X)-.009
 const top=x=>H-.022*smooth(0,1,abs((x-(c+d)*.5)/((d-c)*.5)))**2
 for(let s of [-1,1]){
  let roof=[]
  for(let j=0;j<=4;j++){
   let x=mix(c,d,j/4),y=top(x)
   roof.push([[x,y-.058,U*s],[x,y-.022,(U-.041)*s],[x,y-.006,(U-.132)*s],[x,y,.34*s],[x,y,0]])
  }
  skin(b,roof,s,type===0||type===8?glazing:body,type===0||type===8?0x18242c:white)
  for(let end of [-1,1]){
   let x=end===1?e:a,u=end===1?d:c
   const wind=pickup&&end<0
   let panel=[]
   let n=lv===2?6:3
   for(let j=0;j<=n;j++){
    let k=j/n,X1=mix(u,x,k),y=mix(top(u)-.006,lower(x)+.012,k)+.041*sin(pi*k),w=mix(U-.011,wid(x/X)-.099,k)
    let line=[]
    for(let i=0;i<=4;i++){
     let z=i/4,delta=(1-z*z)*k*.093
     line.push([X1+end*delta,y-z*z*(.038+.011*k),s*z*w])
    }
    panel.push(line.reverse())
   }
   if(end<0)panel.reverse()
   skin(b,panel,s,glazing,wind?0x161f21:0x304149)
   let endY=lower(x)
   let p=[x,endY-.023,s*(wid(x/X)-.084)],t=[u,top(u)-.035,U*s]
   f.beam(p,t,end===-1&&style!==0?.108:.061,.069,white,body)
   if(lv===2&&end===1){
    f.pipe([x+.001,endY+.002,s*.719],[x+.054,endY+.043,s*.177],.013,black,0,.008,5)
   }
  }
  const rearW=wid(backTop)-.047,frontW=wid(frontTop)-.045
  const rear=[a,lower(a)-.047,s*rearW],front=[e,lower(e)-.054,s*frontW]
  const back=[c,top(c)-.071,U*s],brim=[d,top(d)-.073,U*s]
  const down=[divider,lower(divider)-.044,s*(W-.053)],upper=[divider-.087,H-.062,U*s]
  const col=type%2?0x263339:0x293e47
  const n=unit(.04,.31,s*.947)
  b.quad(rear,down,upper,back,0x222d35,glazing,n,null,.84)
  b.quad(down,front,brim,upper,col,glazing,n)
  b.quad([a,lower(a)-.083,s*rearW],[e,lower(e)-.084,s*frontW],front,rear,white,body,n)
  if(lv>0){
   const edge=(u,v,w,color,m,offset=.012)=>{
    f.pipe(add(u,[0,0,s*offset]),add(v,[0,0,s*offset]),w,color,m,w,5)
   }
   edge(rear,back,style===1||SUV?.123:.081,white,body,-.024)
   edge(brim,front,.054,white,body,-.012)
   edge(down,upper,.054,black,0)
   edge(brim,upper,.033,black,0);edge(upper,back,.032,black,0)
   edge(rear,down,.025,finish,finish===black?0:trim);edge(down,front,.026,finish,trim)
   if(!sport&&!pickup){
    const start=mix(a,c,.797),u=[start,lower(start)-.061,s*(rearW+.01)],v=[c+.096,top(c)-.094,U*s]
    edge(u,v,.022,black,0,.012)
   }
   let end=fa-well-.038
   for(let x of sport?[divider-.24,end]:[ra+well+.049,divider-.046,end]){
    const z=wid(x/X)
    if(lv===2){
     f.pipe([x,base+.124,s*(z-.012)],[x,S-.067,s*(z+.008)],.005,0x363536,0,.006,4)
     f.pipe([x,S-.067,s*(z+.008)],[x,lower(x)-.033,s*(z-.053)],.006,0x383534,0,.006,4)
    }
    if(x===end)continue
    const hy=belt(x/X)-.088
    f.ball(x+.142,hy,s*z,.107,0x403f3e,0,.032,.008,6)
    f.box(x+.146,hy,s*(z+.013),.177,.037,.031,ev?0x3d4243:0xd8d9d8,ev?0:trim)
   }
   let mx=front[0]-.23,my=front[1]+.094
   f.beam([mx+.017,my-.047,s*(W-.125)],[mx-.011,my,s*(W+.104)],.055,.058,black)
   f.ball(mx,my+.037,s*(W+.071),.089,ev?0x292c30:white,ev?steel:body,.071,.137,lv===2?10:6)
   if(lv===2)f.ball(mx-.069,my+.041,s*(W+.081),.017,0xc8d7dc,trim,.048,.093,8)
   if(SUV||type===6){
    f.pipe([c+.01,H+.02,s*U*.83],[d-.085,H+.027,s*U*.83],.027,finish,steel,.033,7)
    for(let x of [c+.06,d-.1])f.box(x,H+.002,s*U*.83,.127,.046,.073,black)
   }
  }
 }
 if(pickup){
  f.box((a-X)*.5,S+.033,0,X+a-.07,.061,width-.29,0x1d2126)
  for(let s of [-1,1])f.box((a-X)*.5,S+.086,s*(W-.087),X+a,.062,.113,0x2d3032)
 }else if((style===1||SUV)&&lv)f.box(c-.069,H-.049,0,.197,.062,U*1.99,white,body)
 // Lenses wrap onto the front and rear quarter panels.
 for(let end of [1,-1]){
  const head=end===1,q=f.sub(end*X,0,-end*pi/2)
  const nose=wid(1),high=bonnet(end),cy=high-(head?.093:.121),lower=lip+.125
  let bumper=[]
  const arch=(t,d)=>.107*(1-t*t)*d
  for(let j=0;j<=12;j++){
   let t=j/6-1
   bumper.push([[t*(nose-.091),base,arch(t,.49)],
    [t*(nose-.057),base+.069,arch(t,1)],
    [t*(nose-.009),base+.122,arch(t,1.14)],
    [t*(nose-.006),high-.245,arch(t,.962)],
    [t*(nose-.017),high-.081,arch(t,.774)],
    [t*(nose-.028),high-.024,arch(t,.39)],
    [t*(nose-.048),high-.016,-.09]])
  }
  const curved=bumper.map(line=>line.map(p=>q.p(...p)))
  skin(b,curved,1,body,white)
  for(let side of [-1,1]){
   const row=curved[side===1?12:0]
   for(let j=0;j<6;j++){
    let a=row[j],b0=row[j+1],c=add(b0,[-end*.077,0,.069*side]),d=add(a,[-end*.077,0,.069*side])
    b.quad(a,b0,c,d,white,body,unit(end*.626,0,side*.714))
   }
  }
  const grilleH=pickup?.312:ev?.129:.226,span=nose*(head?.739:.657)
  function stripe(x0,x1,y,h,off,k,col,m,steps=8,slant=0){
   for(let j=0;j<steps;j++){
    const v=(s,t)=>{let a=mix(x0,x1,s)
     return q.p(a*(1+slant*(t-.5)),y+t*h,arch(a/nose,k)+off)}
    b.quad(v(j/steps,0),v((j+1)/steps,0),v((j+1)/steps,1),v(j/steps,1),col,m,unit(end,0,(j/steps*2-1)*.19))
   }
  }
  stripe(-nose+.058,nose-.058,base+.006,.067,.019,.786,black,0)
  stripe(-span,span,base+.107,grilleH,.013,1.152,head?shadow:0xd8d8d7,head?0:body,10,-.146)
  stripe(-nose+.056,nose-.056,base+.085,.019,.019,1.193,SUV||pickup?silver:0xd9d9d9,SUV||pickup?trim:body)
  if(lv){
   if(head&&!ev){
    for(let j=0;j<4;j++)stripe(-span*.905,span*.905,base+.126+j*.051,.011,.018,1.174,j===3?0x85878a:0x3f4142,steel)
    if(!sport&&lv===2)stripe(-.45,.45,cy-.069,.12,.013,.89,black,0)
   }
   let y=head?base+.209:cy-.184
   q.box(0,y,.146,.351,.189,.024,0x353638)
   q.front(0,y,.159,.312,.153,white,M.SIGN,plate(type))
   q.disk(0,cy-.023,.119,.044,.035,chrome,trim,11)
   if(!head&&lv===2){
    stripe(-nose*.851,nose*.851,cy+.047,.016,.058,.771,finish,trim)
    if(ev||type===11)stripe(-nose*.871,nose*.871,cy-.008,.026,.027,.874,0xb33534,61)
   }
  }
  for(let side of [-1,1]){
   const lens=head?(ev?0xfbf8db:0xd4e0e2):red
   const X0=side*(nose-.153),ht=head?.072:.106,mat=head?60:61
   let y=cy+.031
   const ribbon=(x,offset,yk,w)=>q.p(side*x,cy+yk+w*ht,offset)
   let row=[[nose-.298,.083,-.028,.32],[nose-.195,.093,-.012,.548],[nose-.017,.052,0,.624],[W-.123,-.086,.029,.621],[W-.032,-.222,.046,.311],[W-.024,-.314,.078,.11]]
   for(let j=0;j<row.length-1;j++){
    let col=head?0x26292b:0x661119,d=j/row.length
    let n=unit(end*(1-d),.194,side*d)
    const at=(k,t,h)=>{
     let [x,z,v,a]=row[k]
     return ribbon(x+h*d,z+h*(1-d),v,a*t)
    }
    b.quad(at(j,-1.49,0),at(j+1,-1.49,0),at(j+1,1.49,0),at(j,1.49,0),col,steel,n)
    b.quad(at(j,-.96,.003),at(j+1,-.96,.003),at(j+1,.843,.003),at(j,.843,.003),lens,mat,n)
    if(lv===2)b.quad(at(j,.394,.006),at(j+1,.394,.006),at(j+1,.922,.006),at(j,.922,.006),head?0xfefdea:0xee3132,mat,n)
   }
   if(lv>0){
    if(!head)q.front(X0+.047*side,cy-.021,.099,.074,.022,0xf9eaca,60)
    if(head){
     q.front(side*(nose-.092),base+.197,.051,.103,.101,black)
     q.front(side*(nose-.092),base+.222,.052,.073,.023,0xe4dbbb,steel)
    }else q.front(side*(nose-.127),base+.149,.064,.111,.023,0xc11d14,61)
    if(lv===2){
     if(head&&!ev)q.disk(side*(nose-.14),cy,.105,.033,.026,0xf9fafd,M.CHROME,10)
     if(!head&&!ev)q.pipe([side*.49,base+.037,-.1],[side*.49,base+.037,.074],.047,0x656566,trim,.056,8)
    }
   }
  }
 }
 for(let x of [ra,fa])wheels(f,x,R,W,lv,type,count)
 // Ground contact treatment follows the chassis, independent of the sun.
 f.flat(0,.031,0,L+.647,width+.68,white,62,[0,0,1,1])
 return b
}
