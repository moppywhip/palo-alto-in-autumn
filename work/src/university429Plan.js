// University Avenue, Kipling Street and Lane 30. The base polygon was
// surveyed with scaffolding up, before the outer skin and upper floors.
export const origin429=[388.76,-11.43],W=30.405,D=32.576,core=26.666
export const floors=[0,4.572,8.23,11.735,15.24]
export function kiplingSurvey(data){
 const r=data.b.find(v=>v[0]===65774)
 if(!r)return
 const [x,z]=origin429
 r[2]=floors[4]
 r[4]=[389.12,z-D,389.12,-38.85,x,z,x+W,z,x+W,z-D+.978,
  x+core,z-D+.978,x+core,z-D]
 r[5]=2
 r[6]=3.81
 r[7]=[2,3]
}
