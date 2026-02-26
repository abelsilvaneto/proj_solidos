const Cone = require('./models/Cone')

const cone = new Cone(2,2)

const areaBase = cone.calcularAreabase()
const areaLateral = cone.calcularAreaLateral()

console.log(`area da base = ${areaBase.toFixed(3)}`)
console.log(`area da lateral = ${areaLateral.toFixed(3)}`)
