// ri5_uml.js - Implementação baseada no diagrama UML

// Classe Telefone
class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
}

// Classe Endereco
class Endereco {
    constructor(numero, rua, bairro, cidade) {
        this.numero = numero;
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
    }
}

// Classe Funcionario
class Funcionario {
    constructor(nome, matricula, cpf, endereco, telefone) {
        this.nome = nome;
        this.matricula = matricula;
        this.cpf = cpf;
        this.endereco = endereco;
        this.telefone = telefone;
    }
}

// Classe Empresa
class Empresa {
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.cnpj = cnpj;
        this.endereco = endereco;
        this.funcionarios = [];
        this.telefones = [];
    }

    adicionarFuncionario(funcionario) {
        this.funcionarios.push(funcionario);
    }

    adicionarTelefone(telefone) {
        this.telefones.push(telefone);
    }
}

// Classe Descritor para imprimir informações
class DescritorEmpresa {
    descrever(empresa) {
        let output = "";
        output += "Razão social: " + empresa.razaoSocial + "\n";
        output += "Nome fantasia: " + empresa.nomeFantasia + "\n";
        output += "cnpj: " + empresa.cnpj + "\n";
        output += "Endereço\n";
        output += "Rua: " + empresa.endereco.rua + " Bairro: " + empresa.endereco.bairro +
            " Cidade: " + empresa.endereco.cidade + " numero: " + empresa.endereco.numero + "\n";
        output += "\n";

        output += "funcionários:\n";
        empresa.funcionarios.forEach(func => {
            output += "Nome: " + func.nome + "\n";
            output += "matricula: " + func.matricula + "\n";
            output += "cpf: " + func.cpf + "\n";
            output += "Rua: " + func.endereco.rua + " Bairro: " + func.endereco.bairro +
                " Cidade: " + func.endereco.cidade + " numero: " + func.endereco.numero + "\n";
            output += "\n";
        });

        return output;
    }
}

// Testando o código
console.log("=== IMPLEMENTAÇÃO BASEADA NO DIAGRAMA UML ===\n");

// Criar endereço da empresa
let enderecoEmpresa = new Endereco(123, 'Av. Paulista', 'Jardim Paulista', 'São Paulo');

// Criar telefone da empresa
let telefoneEmpresa = new Telefone('011', '9-9999-9999');

// Criar a empresa
let empresa = new Empresa('ABC LTDA', 'Mercado online', '999-999-999-999-99', enderecoEmpresa);
empresa.adicionarTelefone(telefoneEmpresa);

// Criar endereço e telefone do funcionário
let enderecoFuncionario = new Endereco(123, 'Av. Paulista', 'Jardim Paulista', 'São Paulo');
let telefoneFuncionario = new Telefone('011', '9-9999-9999');

// Criar funcionário
let funcionario = new Funcionario('Tony Stark', '123456789', '999.999.999-99', enderecoFuncionario, telefoneFuncionario);

// Adicionar funcionário à empresa
empresa.adicionarFuncionario(funcionario);

// Criar descritor e imprimir
let descritor = new DescritorEmpresa();
console.log(descritor.descrever(empresa));