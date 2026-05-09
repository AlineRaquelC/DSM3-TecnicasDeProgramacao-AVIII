import Cliente from "./cliente";
import Acomodacao from "./acomodacao";

export default class Hospedagem {

    private cliente: Cliente
    private acomodacao: Acomodacao
    private dataEntrada: Date
    private dataSaida!: Date

    constructor (cliente: Cliente, acomodacao: Acomodacao) {
        this.cliente = cliente
        this.acomodacao = acomodacao
        this.dataEntrada = new Date()
    }

    public get Cliente() { return this.cliente }
    public get Acomodacao() { return this.acomodacao }
    public get DataEntrada() { return this.dataEntrada }
    public get DataSaida() { return this.dataSaida }

    public set DataSaida(dataSaida: Date) {
        this.dataSaida = dataSaida
    }
}

