// @ts-check
// Texture array layers. All surface maps repeat in world units.
export const M=/** @type {const} */({PLA:0,STUCCO:1,ROAD:2,CONCRETE:3,GRASS:4,BRICK:5,CLAP:6,SHAKE:7,TILE:8,ROOF:9,BARK:10,PLANE:11,PLANK:12,GRAVEL:13,STONE:14,FABRIC:15,GLASS:16,METAL:17,MATTE:18,CHROME:19,GLOW:20,SIGN:21,LIT:22,WINDOW:23,LEAF:25,ORANGE:26,OAK:27,PINE:28,PALM:29,SHRUB:30,FLOWER:31,WEED:32,SINGLE:33,RED:34,LITTER:35,MOSS:36,SLATE:37,BRICKWALK:38,IRON:39,INSET:40,BLINDS:41,GLINT:42,SHADOW:43,SOIL:44,POSTER:45,WHITELINE:46,FENCE:47,CREEK_WATER:48,CROSS:49,VEHICLE_PAINT:58,VEHICLE_GLASS:59,HEADLIGHT:60,TAILLIGHT:61,COATED_GLASS:78,LIMESTONE:79,MAPLE:80,CHANNEL:81,SPLITFACE:82,PEBBLE:83,TRAVERTINE:84,AGGREGATE:85,HERRINGBONE:86,HILLS:87,SPHERE:88,CURRENT:89,ORCHARD:90,EPHEMERIS:91,CHARCOAL:92,DIAGONAL:93,TERRAZZO:94,STAINED:95,CHECKS:96,VINYL:97,TIN:98,GLAZE:-128,FUR:-127,PENNY:-93,BLACK_TERRAZZO:-92,GINGHAM:-91,CARDINAL_TILE:-90,FRENCH_TILE:-89,MIRROR:-88,CUT_STONE:-87,EGGSHELL:-86,GRIDIRON:-85,COURT:-84,PARQUET:-83,JADE_CHECKS:-80,FLUTED_METAL:-79,MILLPOND:-78,SPILLWAY:-77,PATINA:-76,STRIP_OAK:-112,VERTICAL_SIDING:-65,BOARD_SCREEN:-64,GROUND_FACE:-63,PLAY_MAT:-62,MAYFIELD:-49,WEATHERING_STEEL:-48,HEARTWOOD:-47,TIMBER:-46,CABIN:-45,SEAT_LEATHER:-44,RAIL_FLOOR:-43,HEADLINER:-42,CABLE:-41});
export const pi=Math.PI, TAU=2*pi, {sin,cos,abs,hypot,atan2,max,min,floor,ceil,sqrt,pow,round,random}=Math
/** @param {number} v */
export const clamp=(v,a=0,b=1)=>min(b,max(a,v))
/** @param {number} a @param {number} b @param {number} t */
export const mix=(a,b,t)=>a+(b-a)*t
/** @param {number} a @param {number} b @param {number} v */
export const smooth=(a,b,v)=>{let x=clamp((v-a)/(b-a));return x*x*(3-2*x)}
/** @typedef {ReturnType<typeof rng>} Random */
/** @param {number} n @param {number} [offset] Starting position in this sequence. */
export function rng(n,offset=0){
 const step=0x6D2B79F5
 let u=(n*47231869+20383189+Math.imul(offset,step))|0
 const r=()=>{u|=0;u=u+step|0;let t=Math.imul(u^u>>>15,1|u);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
 /** @template T @param {readonly T[]} a @returns {T} */
 r.pick=a=>a[floor(r()*a.length)]
 /** @param {number} a @param {number} b */
 r.b=(a,b)=>mix(a,b,r())
 return r
}
/** @param {number} r @param {number} g @param {number} b */
export const rgb=(r,g,b)=>(clamp(round(r),0,255)<<16)|(clamp(round(g),0,255)<<8)|clamp(round(b),0,255);
/** @param {number} n */
export const tint=(n,t=1)=>rgb((n>>>16)*t,(n>>>8&255)*t,(n&255)*t);
/** @param {number} a @param {number} b @param {number} k */
export const blend=(a,b,k)=>rgb(mix(a>>>16,b>>>16,k),mix(a>>>8&255,b>>>8&255,k),mix(a&255,b&255,k))
/** @param {number} n */
export const hex=n=>'#'+n.toString(16).padStart(6,'0')
export const rail=0x343f3b, cream=0xf2e5ce, gold=0xd8aa62, coal=0x29373b, brick=0xb36648, windowColor=0x65848a;
export const autumn=[
 [0xe2a13d,0xdc9030,0xc96b2f,0xebad47,0xc87933,0xd69842,0xecc15d,0xd4a838,0xdea433],
 [0xbd4126,0xe06527,0xe38828,0xc12d1f,0xce5525,0xcf7328,0xb2432b,0xd4892d],
 [0xe7bd37,0xeacc4e,0xf2c654,0xc3b445,0xe2ae38,0xdac343,0xe9c749],
 [0x6c7b39,0x757539,0x6c763d,0x859546,0x757d37,0x908937],
 [0x40634a,0x395b40,0x3e6148,0x4c663e,0x556c43],
 [0x648140,0x566c3b,0x89913f,0x6e7936,0x8e923e,0x75803c,0x96923e],
 [0xda3524,0xb53520,0xe05a21,0xc0411c,0xda6c26,0xda4e20,0xbf3926],
 [0x628244,0x78923d,0x567442]
]
