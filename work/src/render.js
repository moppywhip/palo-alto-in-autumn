import {T} from './mesh.js'
import {clamp,mix,pi,sin,cos,abs,hypot,min,max,floor,smooth} from './palette.js'
import * as shader from './shaders.js'
import {loadAssets} from './atlas.js'
const v3=(...x)=>new T.Vector3(...x),v2=(...x)=>new T.Vector2(...x),mat=()=>new T.Matrix4()
const floatTarget=(w,h,options={})=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer:false,...options})
const raw=(v,f,uniforms,opts={})=>new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:v,fragmentShader:f,uniforms,...opts})
function shadowTarget(dim){
 const depthTexture=new T.DepthTexture(dim,dim,T.UnsignedIntType)
 depthTexture.compareFunction=T.LessEqualCompare
 depthTexture.minFilter=depthTexture.magFilter=T.LinearFilter
 return new T.WebGLRenderTarget(dim,dim,{depthTexture,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
}
const sunModes=[
 {name:'Clear morning',dir:[.63,.83,.52],zen:[.22,.53,.814],horizon:[1,.971,.884],sky:[.513,.59,.716],sun:[.894,.787,.562],fog:[.767,.817,.887],gold:.08,dusk:0,glow:.099},
 {name:'Late afternoon',dir:[-.754,.574,.608],zen:[.255,.584,.843],horizon:[1.06,.914,.722],sky:[.465,.522,.658],sun:[1.07,.82,.486],fog:[.886,.819,.741],gold:.49,dusk:0,glow:.126},
 {name:'Golden hour',dir:[-.914,.324,.314],zen:[.314,.514,.726],horizon:[1.21,.799,.507],sky:[.451,.414,.483],sun:[1.25,.657,.257],fog:[.947,.721,.541],gold:1,dusk:0,glow:.197},
 {name:'Blue hour',dir:[-.81,.112,.31],zen:[.082,.147,.336],horizon:[.962,.537,.413],sky:[.208,.24,.408],sun:[.206,.088,.04],fog:[.507,.487,.59],gold:.77,dusk:1,glow:.243}
]
export class View{
 constructor(canvas){
  const r=this.r=new T.WebGLRenderer({canvas,alpha:false,powerPreference:'high-performance',antialias:false,preserveDrawingBuffer:false})
  r.autoClear=false;r.info.autoReset=false;r.setPixelRatio(1)
  this.float=r.extensions.has('EXT_color_buffer_float')
  this.mobile=matchMedia('(pointer:coarse)').matches&&min(innerWidth,innerHeight)<900
  this.quality=this.mobile?0:1;this.targetScale=1
  this.scene=new T.Scene();this.cam=new T.PerspectiveCamera(61,1,.065,298)
  this.cam.rotation.order='YXZ'
  this.shadowCam=new T.OrthographicCamera(-45,45,45,-45,1,306)
  this.origin=[v3(1e4,0,1e4),v3(1e4,0,1e4)]
  this.plate=new T.Mesh(new T.PlaneGeometry(2,2))
  this.plate.frustumCulled=false
  this.ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  this.screen=new T.Scene();this.screen.add(this.plate)
  this.sun=v3();this.sunScreen=v3()
  this.custom={wind:1}
  this.uniform={}
  for(const [key,value] of Object.entries({
   sunDir:this.sun,bounceTx:null,bounceCenter:v2(),clockT:0,breeze:1,tex:null,printTex:null,interiorTx:null,shadowPass:false,texel:v2(),
   horizon:v3(),zenith:v3(),skyLight:v3(),sunLight:v3(),fogShade:v3(),goldHour:.5,evening:0,warmWindows:.3,
   toA:mat(),toB:mat(),shadowA:null,shadowB:null,rayView:mat(),glowTx:null,
   sceneTx:null,depthTx:null,clipAB:v2(),sunScreen:v2(),lens:v2(),pixel:v2(),contrast:1.113,softness:.12,glare:0,ssao:1,
   direction:v2(),extract:0
  }))this.uniform[key]={value}
  const U=this.uniform
  this.sky=raw(shader.screenVs,shader.skyFs,U,{depthTest:false,depthWrite:false})
  this.bloom=raw(shader.screenVs,shader.bloomFs,U,{depthWrite:false,depthTest:false})
  this.post=raw(shader.screenVs,shader.filmFs,U,{depthWrite:false,depthTest:false})
  const opts={side:T.DoubleSide,forceSinglePass:true}
  this.mat=raw(shader.vs,shader.fs,U,opts)
  this.inst=raw(shader.vs,shader.fs,U,{...opts,defines:{INSTANCE:1}})
  this.caster=raw(shader.vs,shader.depthFs,U,{...opts,colorWrite:false})
  this.instCaster=raw(shader.vs,shader.depthFs,U,{...opts,colorWrite:false,defines:{INSTANCE:1}})
  this.main=floatTarget(8,8,{type:this.float?T.HalfFloatType:T.UnsignedByteType,depthBuffer:true,depthTexture:new T.DepthTexture(8,8,T.UnsignedIntType)})
  this.soft=[0,1,2].map(()=>floatTarget(8,8,{type:this.float?T.HalfFloatType:T.UnsignedByteType}))
  this.setMode(1); this.setQuality(this.quality)
 }
 async init(tiles){
  let {texture,diffuse,interior}=await loadAssets(tiles)
  this.uniform.tex.value=diffuse;this.uniform.printTex.value=texture;this.uniform.interiorTx.value=interior
 }
 setMode(index){
  this.mode=index;const s=sunModes[index],U=this.uniform
  this.sun.set(...s.dir).normalize()
  for(const [u,f] of [['horizon','horizon'],['zenith','zen'],['skyLight','sky'],['sunLight','sun'],['fogShade','fog']])U[u].value.set(...s[f])
  U.evening.value=s.dusk;U.goldHour.value=s.gold;U.softness.value=s.glow;U.warmWindows.value=.12+s.gold*.18+s.dusk*.83
  this.invalidate()
 }
 get atmosphere(){return sunModes[this.mode].name}
 setQuality(index){
  this.quality=index
  this.mat.alphaToCoverage=this.inst.alphaToCoverage=index>0
  const dim=index===2?4096:index===1?3072:1792
  const far=index===2?3072:index===1?2048:1024
  if(this.shadows)for(let s of this.shadows)s.dispose()
  this.shadows=[shadowTarget(dim),shadowTarget(far)]
  this.uniform.texel.value.set(1/dim,1/far)
  this.uniform.ssao.value=index===0?.0:.96
  this.main.samples=index===0?0:4;this.main.dispose()
  this.invalidate();this.resize()
 }
 invalidate(){this.origin.forEach(o=>o.set(1e4,0,1e4))}
 resize(w=innerWidth,h=innerHeight,scale=0){
  const c=this.cam
  c.aspect=w/h;c.updateProjectionMatrix()
  const cap=[1.34e6,2.55e6,5.85e6][this.quality]
  const ratio=scale||min(devicePixelRatio*this.targetScale,Math.sqrt(cap/w/h))
  this.width=w;this.height=h
  this.w=w=max(4,Math.round(w*ratio));this.h=h=max(4,Math.round(h*ratio))
  this.r.setSize(w,h,false);this.main.setSize(w,h)
  this.uniform.pixel.value.set(1/w,1/h)
  this.soft[0].setSize(floor(w/4),floor(h/4))
  this.soft[1].setSize(floor(w/4),floor(h/4))
  this.soft[2].setSize(floor(w/4),floor(h/4))
 }
 cast(i){
  const a=this.cam.position,r=this.r,t=this.shadows[i],U=this.uniform
  const tag=i?'B':'A',cx=this.origin[i],s=i?124:46
  cx.set(Math.round(a.x/4)*4,5,Math.round(a.z/4)*4)
  const cam=this.shadowCam
  cam.left=cam.bottom=-s;cam.right=cam.top=s
  cam.position.copy(cx).addScaledVector(this.sun,150);cam.lookAt(cx)
  cam.updateMatrixWorld(true)
  cam.updateProjectionMatrix()
  // Snap the projection to whole texels to keep shadows fixed as the view travels.
  let vp=mat().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  let o=v3(0,0,0).applyMatrix4(vp).multiplyScalar(t.width*.5)
  cam.projectionMatrix.elements[12]+=(Math.round(o.x)-o.x)*2/t.width
  cam.projectionMatrix.elements[13]+=(Math.round(o.y)-o.y)*2/t.width
  U['to'+tag].value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  U['shadow'+tag].value=null
  U.shadowPass.value=true
  r.setRenderTarget(t);r.clear(true,true,false)
  this.scene.traverse(o=>{if(o.isMesh){o.userData.pass=o.material;o.material=o.isInstancedMesh?this.instCaster:this.caster}})
  r.render(this.scene,cam)
  this.scene.traverse(o=>{if(o.isMesh)o.material=o.userData.pass})
  U.shadowPass.value=false
  U['shadow'+tag].value=t.depthTexture
 }
 filter(m,t){
  this.plate.material=m
  this.r.setRenderTarget(t);this.r.render(this.screen,this.ortho)
 }
 render(t){
  const r=this.r,c=this.cam,U=this.uniform
  this.r.info.reset()
  U.clockT.value=t;U.breeze.value=this.custom.wind
  c.updateProjectionMatrix();c.updateMatrixWorld(true)
  let refresh=0
  for(let i=0;i<2;i++){
   const p=this.origin[i]
   if(hypot(c.position.x-p.x,c.position.z-p.z)>(i?14:5.5)){this.cast(i);refresh++}
  }
  this.shadowStats=refresh
  this.mainStart=r.info.render.triangles
  // Pure rotation inverse projection produces a direction on the sky for every pixel
  U.rayView.value.copy(c.matrixWorld).setPosition(0,0,0).multiply(c.projectionMatrixInverse)
  this.sunScreen.copy(c.position).addScaledVector(this.sun,100).project(c)
  U.sunScreen.value.set(.5+.5*this.sunScreen.x,.5+.5*this.sunScreen.y)
  const cs=1-Math.max(abs(this.sunScreen.x),abs(this.sunScreen.y))
  U.glare.value=(this.sunScreen.z<1&&cs>-.32)?smooth(-.32,.12,cs)*(1-U.evening.value):0
  const top=Math.tan(c.fov*pi/360)
  U.lens.value.set(top*c.aspect,top);U.clipAB.value.set(c.far*c.near/(c.far-c.near),c.far/(c.far-c.near))
  r.setRenderTarget(this.main);r.clear(true,true,false)
  this.filter(this.sky,this.main)
  r.render(this.scene,c)
  const [a,b,d]=this.soft
  U.sceneTx.value=this.main.texture
  U.direction.value.set(1.8/this.w,0);U.extract.value=1
  this.filter(this.bloom,a)
  U.sceneTx.value=a.texture;U.direction.value.set(0,6/this.h);U.extract.value=0
  this.filter(this.bloom,b)
  U.sceneTx.value=b.texture;U.direction.value.set(6/this.w,0)
  this.filter(this.bloom,d)
  U.sceneTx.value=this.main.texture;U.glowTx.value=d.texture;U.depthTx.value=this.main.depthTexture
  this.filter(this.post,null)
 }
}
