class Cilindro{
    constructor(raio, altura){
        this.raio = raio
        this.altura = altura
    }

    calcularAreabase(){
        return Math.PI * this.raio * this.raio
    }
    calcularAreaLateral(){
        return 2 * Math.PI* this.raio * this.altura
    }
    calcularAreaTotal(){
        return 2 * this.calcularAreabase() + this.calcularAreaLateral()
    }
    calcularVolume(){
        return this.calcularAreabase() * this.altura
    }

}
module.exports = Cilindro