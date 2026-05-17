let listaSorteados = [];
let numeroSorteado = 0;
let quantidadeNumeros = document.getElementById("quantidade");
let numMaximo = document.getElementById("ate");
let numMinimo = document.getElementById("de");
let resultado = document.getElementById("resultado");
let botaoReiniciar = document.getElementById("btn-reiniciar");
let botaoSortear = document.getElementById("btn-sortear")

function trocarTexto(texto) {
    resultado.innerHTML = texto;
    resultado.classList.add("texto__paragrafo");
}

function trocarStatusBotao(status, botao) {
    if (status == "ativo") {
        botao.classList.replace("container__botao-desabilitado", "container__botao");
    }
    else if (status == "desativo") {
        botao.classList.replace("container__botao", "container__botao-desabilitado");
    }
}

function validarCampos() {
    let maximo = parseInt(numMaximo.value);
    let minimo = parseInt(numMinimo.value);
    let quantidade = parseInt(quantidadeNumeros.value);

    if (numMaximo.value == "" || numMinimo.value == "" || quantidadeNumeros.value == "") {
        trocarTexto("Preencha todos os campos corretamente!");
        return true;
    }

    else if (numMaximo.value < numMinimo.value) {
        trocarTexto("O primeiro campo deve ser maior que o segundo");
        return true;
    }

    else if (quantidade > maximo) {

        trocarTexto("A quantidade de números é maior que o intervalo máximo!");
        return true;
    }
    return false;
}

function reiniciarJogo() {
    trocarTexto("Números sorteados:  nenhum até agora");
    trocarStatusBotao("ativo", botaoSortear);
    trocarStatusBotao("desativo", botaoReiniciar);
}

function limparDados() {
    listaSorteados = [];
    numeroSorteado = 0;
    numMaximo.value = "";
    numMinimo.value = "";
    quantidadeNumeros.value = "";
}

function sortearNumero() {
    if (validarCampos() == true) {
        return;
    }

    for (i = 1; i <= quantidadeNumeros.value; i++) {
        numeroSorteado = 0;
        while (numeroSorteado < numMinimo.value || listaSorteados.includes(numeroSorteado)) {
            numeroSorteado = parseInt(Math.random() * numMaximo.value) + 1;

        }
        listaSorteados.push(numeroSorteado);

    }

    console.log(listaSorteados.length);
    trocarTexto(`Os números são: ${listaSorteados}`);

    //Habilitando o botão Reiniciar
    if (listaSorteados.length == quantidadeNumeros.value) {
        trocarStatusBotao("ativo", botaoReiniciar);
        trocarStatusBotao("desativo", botaoSortear);

    }
    limparDados();
}

