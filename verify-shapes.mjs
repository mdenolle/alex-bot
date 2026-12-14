import {shapeNames,geometry,parseShape} from './shapes.js'
import assert from 'node:assert/strict'
for(const name of shapeNames){
 assert.equal(parseShape('make a '+name)?.name,name)
 const g=geometry(name)
 g.computeBoundingBox()
 assert(g.attributes.position.array.every(Number.isFinite),name)
 for(const k of ['x','y','z'])assert(g.boundingBox.max[k]>g.boundingBox.min[k],name)
 g.dispose()
}
console.log(shapeNames.length+' shapes verified')
