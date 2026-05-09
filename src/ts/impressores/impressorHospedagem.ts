import Impressor from "../interfaces/impressor";
import Hospedagem from "../modelos/hospedagem";

export default class ImpressorHospedagem implements Impressor {

    private hospedagem: Hospedagem

    constructor(hospedagem: Hospedagem) {
        this.hospedagem = hospedagem
    }

    imprimir(): string {

        let descricao =
            `Cliente: ${this.hospedagem.Cliente.Nome}\n`
            + `-- Acomodação: ${this.hospedagem.Acomodacao.NomeAcomadacao.toString()}\n`
            + `-- Data de entrada: ${this.hospedagem.DataEntrada.toLocaleDateString()}\n`

        if (this.hospedagem.DataSaida) {
            descricao += `-- Data de saída: ${this.hospedagem.DataSaida.toLocaleDateString()}\n`
        } else {
            descricao += `-- Hospedagem ativa\n`
        }

        return descricao
    }
}