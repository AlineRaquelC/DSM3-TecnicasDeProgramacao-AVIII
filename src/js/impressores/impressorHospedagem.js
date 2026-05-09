"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ImpressorHospedagem {
    constructor(hospedagem) {
        this.hospedagem = hospedagem;
    }
    imprimir() {
        let descricao = `Cliente: ${this.hospedagem.Cliente.Nome}\n`
            + `-- Acomodação: ${this.hospedagem.Acomodacao.NomeAcomadacao.toString()}\n`
            + `-- Data de entrada: ${this.hospedagem.DataEntrada.toLocaleDateString()}\n`;
        if (this.hospedagem.DataSaida) {
            descricao += `-- Data de saída: ${this.hospedagem.DataSaida.toLocaleDateString()}\n`;
        }
        else {
            descricao += `-- Hospedagem ativa\n`;
        }
        return descricao;
    }
}
exports.default = ImpressorHospedagem;
