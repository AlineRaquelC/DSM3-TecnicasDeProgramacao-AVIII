"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const processo_1 = __importDefault(require("../abstracoes/processo"));
const armazem_1 = __importDefault(require("../dominio/armazem"));
const hospedagem_1 = __importDefault(require("../modelos/hospedagem"));
class CadastroHospedagem extends processo_1.default {
    processar() {
        console.log('Iniciando cadastro de hospedagem...');
        let armazem = armazem_1.default.InstanciaUnica;
        let clientes = armazem.Clientes;
        let acomodacoes = armazem.Acomodacoes;
        if (clientes.length == 0) {
            console.log('Nenhum cliente cadastrado!');
            return;
        }
        if (acomodacoes.length == 0) {
            console.log('Nenhuma acomodação cadastrada!');
            return;
        }
        console.log('\nClientes disponíveis:');
        clientes.forEach((cliente, index) => {
            console.log(`${index + 1} - ${cliente.Nome}`);
        });
        let indiceCliente = this.entrada.receberNumero('Selecione o cliente:') - 1;
        let cliente = clientes[indiceCliente];
        console.log('\nAcomodações disponíveis:');
        acomodacoes.forEach((acomodacao, index) => {
            console.log(`${index + 1} - ${acomodacao.NomeAcomadacao}`);
        });
        let indiceAcomodacao = this.entrada.receberNumero('Selecione a acomodação:') - 1;
        let acomodacao = acomodacoes[indiceAcomodacao];
        let hospedagem = new hospedagem_1.default(cliente, acomodacao);
        armazem.Hospedagens.push(hospedagem);
        console.log('Hospedagem cadastrada com sucesso!');
    }
}
exports.default = CadastroHospedagem;
