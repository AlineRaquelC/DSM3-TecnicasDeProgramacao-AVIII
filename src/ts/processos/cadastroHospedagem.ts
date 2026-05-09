import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Hospedagem from "../modelos/hospedagem";
import Cliente from "../modelos/cliente";
import Acomodacao from "../modelos/acomodacao";

export default class CadastroHospedagem extends Processo {

    processar(): void {

        console.log('Iniciando cadastro de hospedagem...')

        let armazem = Armazem.InstanciaUnica

        let clientes = armazem.Clientes
        let acomodacoes = armazem.Acomodacoes

        if (clientes.length == 0) {
            console.log('Nenhum cliente cadastrado!')
            return
        }

        if (acomodacoes.length == 0) {
            console.log('Nenhuma acomodação cadastrada!')
            return
        }

        console.log('\nClientes disponíveis:')

        clientes.forEach((cliente, index) => {
            console.log(`${index + 1} - ${cliente.Nome}`)
        })

        let indiceCliente = this.entrada.receberNumero('Selecione o cliente:') - 1

        let cliente: Cliente = clientes[indiceCliente]

        console.log('\nAcomodações disponíveis:')

        acomodacoes.forEach((acomodacao, index) => {
            console.log(`${index + 1} - ${acomodacao.NomeAcomadacao}`)
        })

        let indiceAcomodacao = this.entrada.receberNumero('Selecione a acomodação:') - 1

        let acomodacao: Acomodacao = acomodacoes[indiceAcomodacao]

        let hospedagem = new Hospedagem(cliente, acomodacao)

        armazem.Hospedagens.push(hospedagem)

        console.log('Hospedagem cadastrada com sucesso!')
    }
}