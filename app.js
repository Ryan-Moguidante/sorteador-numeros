listaSorteados = [];
numeroSorteado = 0;
quantidadeNumeros = document.getElementById("quantidade");
numMaximo = document.getElementById("ate");
numMinimo = document.getElementById("de");
resultado = document.getElementById("resultado");
botaoReiniciar = document.getElementById("btn-reiniciar");
botaoSortear = document.getElementById("btn-sortear")



function validarCampos() {
    let maximo = parseInt(numMaximo.value);
    let minimo = parseInt(numMinimo.value);
    let quantidade = parseInt(quantidadeNumeros.value);

    if(numMaximo.value == "" || numMinimo.value == "" || quantidadeNumeros.value == "") {
        resultado.innerHTML = "Preencha todos os campos corretamente!"
        return true;
    }

    if (numMaximo.value < numMinimo.value) {
        resultado.innerHTML = "O primeiro campo deve ser maior que o segundo"
        return true;
    }

    if (quantidade > maximo) {

        resultado.innerHTML = "A quantidade de números é maior que o intervalo máximo!";
        return true;
    }
    return false;
}

function reiniciarJogo(){
    resultado.innerHTML = "Números sorteados:  nenhum até agora"
    botaoSortear.classList.replace("container__botao-desabilitado", "container__botao");
    botaoReiniciar.classList.replace("container__botao", "container__botao-desabilitado");
}

function limparDados() {
    listaSorteados = []
    numeroSorteado = 0
    numMaximo.value = ""
    numMinimo.value = ""
    quantidadeNumeros.value = ""
}

function sortearNumero(){
    if (validarCampos() == true) {
        return; 
    }

    for(i = 1; i <= quantidadeNumeros.value; i++) {
        numeroSorteado = 0
        while(numeroSorteado < numMinimo.value || listaSorteados.includes(numeroSorteado)) {
            numeroSorteado = parseInt(Math.random() * numMaximo.value) + 1;
            
        }
        listaSorteados.push(numeroSorteado);
 
    }

    

    console.log(listaSorteados.length)
    resultado.innerHTML = `Os números são: ${listaSorteados}`;

    //Habilitando o botão Reiniciar
    if (listaSorteados.length == quantidadeNumeros.value) {
        botaoReiniciar.classList.replace("container__botao-desabilitado", "container__botao");
        botaoSortear.classList.replace("container__botao", "container__botao-desabilitado");

    }
    limparDados();
}

