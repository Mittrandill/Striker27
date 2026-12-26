import {food} from './data.js'

export const espresso=7
export const taps=['Sıcak su','Espresso','Süt']
export const coffees=[
 {name:food[espresso][0],price:food[espresso][1],minutes:15,recipe:[0,55,0],effect:food[espresso][3],label:'Yoğun, ince kremalı'},
 {name:'Americano',price:90,minutes:15,recipe:[100,55,0],effect:{energy:18,water:15,mood:5},label:'Uzun, sıcak suyla'},
 {name:'Sütlü kahve',price:105,minutes:15,recipe:[0,45,115],effect:{energy:16,food:12,water:11,mood:6},label:'Yumuşak, süt köpüklü'}
]
