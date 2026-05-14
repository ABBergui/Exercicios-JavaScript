function verificarClassificação() {
let classificação = Number(document.getElementById("classificação").value);
let div = document.getElementById("resultado");

switch (classificação) {
    case 1:
        div.innerText = "Medalha de Ouro";
        div.style.color = "gold";
        break;
    case 2:
        div.innerText = "Medalha de Prata";
        div.style.color = "silver";
        break;
    case 3:
        div.innerText = "Medalha de Bronze";
        div.style.color = "brown";
        break;
    default:
        div.innerText = "Sem medalha";
        div.style.color = "white";
}
}

function verificarEstacao() {
    let mes = Number(document.getElementById("mes").value);
    let resultado = document.getElementById("resultado");

    switch(mes){
        case 1:
        case 2:
        case 12:
            resultado.innerText = "Verão";
            break;
        
        case 3:
        case 4:
        case 5:
            resultado.innerText = "Outono";
            break;
            
        case 6:
        case 7:
        case 8:
            resultado.innerText = "Inverno";
            break;

        case 9:
        case 10:
        case 11:
            resultado.innerText = "Primavera";
            break;

        default:
            resultado.innerText = "Mês inválido";
    }
}

function verificarPrato() {
    let opcao = Number(document.getElementById("opcao").value);
    let prato = "";
    let preco = 0;
    let resultado = document.getElementById("resultado");

    switch(opcao){
        case 1:
            prato = "Pizza";
            preco = 60.00;
            resultado.innerText = `${prato}. Valor: R$ ${preco.toFixed(2)}`;
            break;
        case 2:
            prato = "Parmegiana";
            preco = 35.00;
            resultado.innerText = `${prato}. Valor: R$ ${preco.toFixed(2)}`;
            break;
        case 3:
            prato = "Lasanha";
            preco = 30.00;
            resultado.innerText = `${prato}. Valor: R$ ${preco.toFixed(2)}`;
            break;
        case 4:
            prato = "Strogonoff";
            preco = 25.00;
            resultado.innerText = `${prato}. Valor: R$ ${preco.toFixed(2)}`;
            break;
        case 5:
            prato = "Peixe grelhado";
            preco = 35.00;
            resultado.innerText = ` ${prato}. Valor: R$ ${preco.toFixed(2)}`;
            break;
        default:
            prato = "Opção inválida";
            preco = 0;
            resultado.innerText = prato;
    }
}

function verificarJogada(){
    let jogador1 = Number(document.getElementById("jogador1").value);
    let jogador2 = Number(document.getElementById("jogador2").value);
    let resultado = document.getElementById("resultado");

    switch(true){
        case (jogador1 === jogador2):
            resultado.innerText = "Empate";
            break;
        case (jogador1 === 1 && jogador2 === 3) || (jogador1 === 2 && jogador2 === 1) || (jogador1 === 3 && jogador2 === 2):
            resultado.innerText = "Você venceu!";
            break;
        case (jogador2 === 1 && jogador1 === 3) || (jogador2 === 2 && jogador1 === 1) || (jogador2 === 3 && jogador1 === 2):
            resultado.innerText = "Adversário venceu!";
            break;
        default:
            resultado.innerText = "Jogada inválida";
    }
}