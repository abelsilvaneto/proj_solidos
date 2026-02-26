const Cone = require('../models/Cone')

describe('Testes da versão 1.0.0 - sólidos Geométricos', () => {
    test('Teste unítario da Área da Base', () => {
        // Ab = pi.r²
        const cone = new Cone(2, 2)
        const resultado = 12.566
        expect(cone.calcularAreabase()).toBecloseto(resultado, 3)
    })
    test('Teste unítario da Geratriz', () => {
        // g² = h² + r²
        const cone = new Cone(2, 2)
        const resultado = 2.828
        expect(cone.calcularGeratriz()).toBecloseto(resultado, 3)
    })
    test('Teste unítario da área Lateral', () => {
        // Al = pi . r . g
        const cone = new Cone(2, 2)
        const resultado = 17.772
        expect(cone.calcularAreaLateral()).toBecloseto(resultado, 3)
    })
    test('Teste unítario da área Total', () => {
        // Al = pi . r . (g + r)
        const cone = new Cone(2, 2)
        const resultado = 30.338
        expect(cone.calcularAreaTotal()).toBecloseto(resultado, 3)
    })
    test('Teste unítario do Volume', () => {
        // Al = pi . r . (g + r)
        const cone = new Cone(2, 2)
        const resultado = 8.378
        expect(cone.calcularVolume()).toBecloseto(resultado, 3)
    })
})
// cubo, esfera