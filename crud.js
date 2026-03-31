// Importando FileSystem & Prompt-Sync

const fs = require("fs");

const prompt = require("prompt-sync")({ sigint: true });

// Menu da aplicação

function menu() {
  console.log("\n==========================");
  console.log("| Menu de Contatos:      |");
  console.log("| 1. Adicionar Contato   |");
  console.log("| 2. Listar Contatos     |");
  console.log("| 3. Atualizar Contatos  |");
  console.log("| 4. Excluir Contatos    |");
  console.log("| 5. Sair do Sistema     |");
  console.log("==========================");
}

// Main com CRUD

function main() {
  do {
    menu();
    console.log("\n\nEscolha uma opção válida (1-5): ");
    opcao = parseInt(Number(prompt("")));

    switch (opcao) {
      case 1:
        createCrud();
        break;
      case 2:
        readCrud();
        break;
      case 3:
        updateCrud();
        break;
      case 4:
        deleteCrud();
        break;
      case 5:
        console.log("\n\n [SAINDO...]");
        break;
      default:
        console.log("\n\n[OPÇÃO INVÁLIDA... TENTE NOVAMENTE]");
        break;
    }
  } while (opcao != 5);
}

// Funções do CRUD

function createCrud() {
  // Criar
  console.log("\n\nDigite o nome do contato:");
  const nome = prompt("");
  console.log("\n\nDigite o telefone do contato:");
  const telefone = prompt("");

  const contatos = lerDados(); // Pega a array do JSON

  contatos.push({ nome, telefone }); // Concatena os novos dados na array

  salvarDados(contatos); // Salva os dados

  console.log("\n\nContato adicionado com sucesso!");
}

function readCrud() {
  // Ler
  const contatos = lerDados(); // Pega a array do JSON
  console.log("\n\nContatos: ");
  console.log("\n\n| ID | Nome | Telefone |");
  let registros = 0;

  // Pra cada índice do array, printa seu índice, seu nome e seu telefone
  contatos.forEach((contato, index) => {
    console.log(`${index + 1}. ${contato.nome} - ${contato.telefone}`);
    registros = index;
  });

  console.log(`\n\nFim da lista. Total de registros: ${registros + 1}`);
}

function updateCrud() {
  console.log("\n\nDigite o ID do contato a ser atualizado:");
  const indexAtualizacao = parseInt(Number(prompt(""))) - 1;

  const contatos = lerDados();

  if (indexAtualizacao >= 0 && indexAtualizacao < contatos.length) {
    const contato = contatos[indexAtualizacao];

    console.log("\n\nContato encontrado:");
    console.log(
      `${indexAtualizacao + 1}. ${contato.nome} - ${contato.telefone}`,
    );

    // CONFIRMAÇÃO
    console.log("\nDeseja realmente atualizar este contato? (S/N)");
    const confirmacao = prompt("").toLowerCase();

    if (confirmacao !== "s") {
      console.log("\n\n[ATUALIZAÇÃO CANCELADA]");
      return;
    }

    console.log("\n\nDigite o novo nome do contato:");
    const novoNome = prompt("");

    console.log("\n\nDigite o novo telefone do contato:");
    const novoTelefone = prompt("");

    contatos[indexAtualizacao] = { nome: novoNome, telefone: novoTelefone };

    salvarDados(contatos);

    console.log("\n\nContato atualizado com sucesso!");
  } else {
    console.log("\n\n [ERRO! ÍNDICE INVÁLIDO, NÃO ENCONTRADO NA LISTA...]");
  }
}

function deleteCrud() {
  console.log("\n\nDigite o ID do contato a ser excluido:");
  const indexExclusao = parseInt(Number(prompt(""))) - 1;

  const contatos = lerDados();

  if (indexExclusao >= 0 && indexExclusao < contatos.length) {
    const contato = contatos[indexExclusao];

    console.log("\n\nContato encontrado:");
    console.log(`${indexExclusao + 1}. ${contato.nome} - ${contato.telefone}`);

    // CONFIRMAÇÃO
    console.log("\nDeseja realmente excluir este contato? (S/N)");
    const confirmacao = prompt("").toLowerCase();

    if (confirmacao !== "s") {
      console.log("\n\n[EXCLUSÃO CANCELADA]");
      return;
    }

    contatos.splice(indexExclusao, 1);

    salvarDados(contatos);

    console.log("\n\nContato excluído com sucesso!");
  } else {
    console.log("\n\n [ERRO! ÍNDICE INVÁLIDO, NÃO ENCONTRADO NA LISTA...]");
  }
}

// Funções auxiliares
function lerDados() {
  const dados = fs.readFileSync("contatos.json", "utf-8");
  return JSON.parse(dados || "[]"); // Transforma o nosso JSON em uma array. Caso o JSON esteja vazio, retorna um array vazio
}

function salvarDados(contatos) {
  fs.writeFileSync("contatos.json", JSON.stringify(contatos, null, 2));
}

// Executa o main

main();