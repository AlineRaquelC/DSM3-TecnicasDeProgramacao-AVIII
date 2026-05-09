"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Hospedagem {
    constructor(cliente, acomodacao) {
        this.cliente = cliente;
        this.acomodacao = acomodacao;
        this.dataEntrada = new Date();
    }
    get Cliente() { return this.cliente; }
    get Acomodacao() { return this.acomodacao; }
    get DataEntrada() { return this.dataEntrada; }
    get DataSaida() { return this.dataSaida; }
    set DataSaida(dataSaida) {
        this.dataSaida = dataSaida;
    }
}
exports.default = Hospedagem;
