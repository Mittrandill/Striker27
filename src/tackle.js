import {clamp} from './data.js'

const {sin,PI}=Math

export function easeInOut(a,b,x){
 const t=clamp((x-a)/(b-a),0,1)
 return t*t*(3-2*t)
}

// One timeline in seconds for the simulation and both mirrored poses.
// The end of the boot is in front of, and slightly outside, the ankle.
export function tacklePose(slide,t){
 const down=slide?easeInOut(0,.172,t)*(1-easeInOut(.48,.91,t)):0
 const stretch=sin(PI*.5*clamp((t-.022)/(slide?.129:.101),0,1))*
  (1-easeInOut(slide?.46:.181,slide?.84:.377,t))
 const reach=.145+stretch*(slide?.941:.658)
 const width=slide?.119:.106
 return {down,stretch,reach,width}
}
