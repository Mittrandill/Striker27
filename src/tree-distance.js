import * as T from 'three'

// Use the same crossed, wind-driven crowns as the hillside. Stop submitting
// separate bark, leaf and contact draws once a tree fits in about 45 pixels.
// Position, rotation, growth and species come from the actual planted tree.
const crowns={
 plane:[0,3.55,6.53,0x98ad57],
 cypress:[3,1.084,7.32,0x58764a],
 olive:[5,3.48,5.62,0xa8bb8d]
}

export function distantTrees(scene,roots,quality){
 if(!roots.length)return
 const {canopy,foliage}=scene.userData.treetops
 const scale=new T.Vector3(),density=[61,91,141][quality]
 const species=[],transforms=[],tints=[]
 for(const tree of roots){
  const {root}=tree
  const [kind,r,h,tint]=crowns[root.userData.species]
  const world=root.matrixWorld
  const a=world.elements
  scale.setFromMatrixScale(world)
  tree.eye=new T.Vector3().setFromMatrixPosition(world)
  tree.eye.y+=h*scale.y*.5
  tree.range=density*Math.max(.721,scale.y)
  tree.box=new T.Box3().setFromObject(root).expandByScalar(.27)
  const pose=world.clone().scale(new T.Vector3(r,h,r))
  pose.elements[13]-=.052
  species.push([a[12],a[13],a[14],r,h,r,tint,a[14],kind])
  transforms.push(pose)
  tints.push(new T.Color(tint))
 }
 const geometry=canopy(species)
 const variety=geometry.getAttribute('variety')
 // Keep the master list immutable when compacting visible instances.
 const reference=variety.clone()
 const batch=new T.InstancedMesh(geometry,foliage,roots.length)
 batch.name='Distant street trees'
 batch.count=0
 batch.frustumCulled=false
 batch.setColorAt(0,tints[0])
 for(const a of [variety,batch.instanceColor,batch.instanceMatrix])a.setUsage(T.DynamicDrawUsage)
 scene.add(batch)
 const order=new Int32Array(roots.length).fill(-1)
 return (cam,zoom,frustum,shop,horizon)=>{
  let count=0,dirty=false
  for(let i=0;i<roots.length;i++){
   const tree=roots[i]
   const threshold=tree.range*zoom*(tree.far?1:1.097)
   tree.far=cam.distanceToSquared(tree.eye)>threshold*threshold
   if(!tree.far)continue
   const b=tree.box
   if(!frustum.intersectsBox(b)||shop.blocked(b.min,b.max)||horizon.hidden(b.min,b.max))continue
   let root=tree.root
   while(root&&root.visible)root=root.parent
   if(root)continue
   if(order[count]!==i){
    order[count]=i
    batch.setMatrixAt(count,transforms[i])
    batch.setColorAt(count,tints[i])
    variety.copyAt(count,reference,i)
    dirty=true
   }
   count++
  }
  batch.count=count
  batch.visible=!!count
  if(dirty){
   variety.needsUpdate=true
   batch.instanceColor.needsUpdate=true
   batch.instanceMatrix.needsUpdate=true
  }
 }
}
