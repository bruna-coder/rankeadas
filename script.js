function calcularSaldo (vitorias, derrotas){
    return vitorias - derrotas
}

function rankeada(vitorias) {
    if (vitorias <= 10) {
        return "Ferro";
    } else if (vitorias <= 20) {
        return "Bronze";
    } else if (vitorias <= 50) {
        return "Prata";
    } else if (vitorias <= 80) {
        return "Ouro";
    } else if (vitorias <= 90) {
        return "Diamante";
    } else if (vitorias <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}

// Exemplo o herói ganhou 90 partidas e perdeu 15
let vitorias = 90;
let derrotas = 15;

let saldoVitoria = calcularSaldo(vitorias, derrotas) // primeiro define o saldo
let rank = rankeada(saldoVitoria); // depois chama a função

console.log("O herói tem um saldo de " + saldoVitoria + " vitórias e está no nível de " + rank);
