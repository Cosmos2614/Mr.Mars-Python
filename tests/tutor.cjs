// Desde la raíz del proyecto, ejecutar node tests/tutor.cjs
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const {lessons} = JSON.parse(fs.readFileSync('index.html','utf8').match(/id="data".*?>(.*?)<\/script>/s)[1])
const tutor = vm.createContext({})
vm.runInContext(fs.readFileSync('consola.js','utf8'), tutor)
const lookup = question => tutor.lookupTutor(lessons, question)?.[1]
const cases = [
 ['¿Qué función permite obtener el valor absoluto de un número negativo?', /abs/],
 ['¿Cómo puedo repetir una acción tres veces en Python?', /range/],
 ['¿Cómo puedo calcular el área de un círculo en Python?', /math.pi/],
 ['¿Cómo funciona range?', /range\(inicio/],
 ['IndexError: list index out of range', /índices/],
 ['NameError: name x is not defined', /asignación/],
 ['TypeError: unsupported operand', /tipos/],
 ['¿Cómo sumar dos números?', /2 \+ 3/],
 ['lista y tupla', /tupla/],
 ['bucle', /repite/],
 ['while', /condición/],
 ['for', /iterable/],
 ['int', /entero/],
 ['string', /texto/],
 ['len', /cuenta/],
 ['append', /append/],
 ['is y ==', /mismo objeto/],
 ['==', /True/],
 ['ordenar lista', /sorted/],
 ['¿Cómo copiar una lista?', /superficial/]
]
for(const [query, pattern] of cases) assert.match(lookup(query), pattern, query)
for(const query of ['no funciona','diferencia entre','OtroError: range','planeta desconocido azul lista']) assert.equal(lookup(query), undefined,query)
vm.runInContext('imported = exampleModel.examples.map(x=>[x.question,x.answer,x.lesson-1])', tutor)
assert.match(lookup('¿Cuántas lunas tiene Marte?'), /Fobos/)
vm.runInContext('imported = []', tutor)
assert.equal(lookup('¿Cuántas lunas tiene Marte?'), undefined)
console.log('Tutor OK')
