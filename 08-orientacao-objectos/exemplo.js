class Transporte {
    constructor(nome, capacidade) {
        this.nome = nome;
        this.capacidade = capacidade;
    }

    descrever() {
        return `${this.nome} pode transportar até ${this.capacidade}kg.`;
    }
}

class Terrestre extends Transporte {
    constructor(nome, capacidade, rodas) {
        super(nome, capacidade);
        this.rodas = rodas;
    }

    descrever() {
        return `${super.descrever()} Ele tem ${this.rodas} rodas.`;
    }
}

class Aereo extends Transporte {
    constructor(nome, capacidade, altitudeMaxima) {
        super(nome, capacidade);
        this.altitudeMaxima = altitudeMaxima;
    }

    voar() {
        console.log(`${this.nome} está voando.`);
    }
}

const caminhao = new Terrestre('Caminhão', 5000, 6);
const aviaoCarga = new Aereo('Avião de Carga', 20000, 41000);

console.log(caminhao.descrever());
console.log(aviaoCarga.descrever());
aviaoCarga.voar();