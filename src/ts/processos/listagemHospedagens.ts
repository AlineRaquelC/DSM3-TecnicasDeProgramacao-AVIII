import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Hospedagem from "../modelos/hospedagem";
import Impressor from "../interfaces/impressor";
import ImpressorHospedagem from "../impressores/impressorHospedagem";

export default class ListagemHospedagens extends Processo {

    private hospedagens: Hospedagem[]
    private impressor!: Impressor

    constructor() {
        super()
        this.hospedagens = Armazem.InstanciaUnica.Hospedagens
    }

    processar(): void {

        console.clear()

        console.log('Iniciando listagem de hospedagens...')
        console.log(`-----------------------------------`)

        this.hospedagens.forEach(hospedagem => {

            this.impressor = new ImpressorHospedagem(hospedagem)

            console.log(this.impressor.imprimir())

            console.log(`-----------------------------------`)
        })
        this.entrada.receberTexto('Pressione ENTER para continuar...')
    }
}