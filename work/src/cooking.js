// Shared by the actors and the teaching kitchen. A student stands 345 mm
// from the near edge of the worktop. Work in metres in the student's frame.
export const workHeight=.918,reach=.498
// Use the same unit-scale cooks for both sides of the arcade. Anchor
// work surfaces and tools in the actor’s frame to preserve hand contact.
export const mixingPlace=[2.919,-7.912,0,7,96,1,0xe7e6de,true]
export const pastryPlace=[-1.501,-6.954,0,8,100,1,0xf6f3e9,true]
export const benches=[-5.662,-.643],line=-16.322,station=1.141
export const lesson=[
 // bench, place, side, model, shirt, handling a whisk
 [0,-1,1,94,0xf6f4ed,true],[0,0,1,99,0x866c51],[0,1,1,96,0x547674,true],
 [0,-1,-1,46,0xeeeae1],[0,0,-1,95,0x883236,true],[0,1,-1,100,0xa28574],
 [1,-1,1,101,0x354751],[1,.62,1,97,0x61516a,true],
 [1,-.55,-1,98,0xe9dfc0,true],[1,1,-1,44,0x324857]
].map(([j,k,s,id,c,beat])=>[
 benches[j]+k*1.036,line+s*station,-s*Math.PI*.5,beat?7:id>=99?8:id===46?2:0,id,1,c
])
