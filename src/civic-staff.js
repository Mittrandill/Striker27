import {liftOperator} from './civic-sites.js'
import {civicCast} from './residents.js'

const {PI}=Math
export function cityPerson(w,id,x,z,angle=0){
 const prior=w.walkers.find(o=>o.id===id)
 if(prior)return prior
 const [key]=civicCast[id]
 w.npc(x,z,id%6,angle,key)
 const o=w.walkers.at(-1)
 o.staff={angle}
 return o
}

export function dutyPosts(w){
 cityPerson(w,192,27.14,-2.61,-.727)
 cityPerson(w,193,30.486,-2.613,-1.29)
 cityPerson(w,194,29.66,-1.676,-2.86)
 cityPerson(w,664,31.83,1.852,-2.58)
 cityPerson(w,665,22.518,2.168,.26)
 cityPerson(w,666,23.545,2.818,-2.378)
 cityPerson(w,667,33.074,1.451,-1.761)
 cityPerson(w,817,-74.623,-42.17,-.28)
 cityPerson(w,820,-34.832,-52.126,-1.86)
 cityPerson(w,821,1.017,-124.71,1.57)
 cityPerson(w,818,36.706,-4.079,PI/2)
 cityPerson(w,810,2.994,5.451,-.45)
 cityPerson(w,811,39.08,-11.576,-.263)
 cityPerson(w,819,116.252,-34.031,.039)
 cityPerson(w,812,108.519,-33.828,.79)
 cityPerson(w,813,111.05,-33.11,-.84)
 cityPerson(w,814,104.442,-30.367,1.317)
 cityPerson(w,816,liftOperator.x,liftOperator.z,1.5)
}
