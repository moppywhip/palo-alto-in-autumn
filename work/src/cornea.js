// Low seven bits of the fourth colour byte give the eye centre in .05 mm
// steps. The high bit selects the lower eyelid pivot on the player.
export const cornea=146-256
export const skin=176-256,ink=177-256
export const eyeSpace=(mm,player)=>(Math.round((mm-30)*20)+(player?128:0))/222
// One shared closing motion preserves the thickness of the drawn line
// through the full blink. See features() in pose.js.
export const strokeDrop=.016
