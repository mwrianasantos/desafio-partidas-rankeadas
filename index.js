let jogadores = [
    { vitorias: 5, derrotas: 2 },
    { vitorias: 18, derrotas: 7 },
    { vitorias: 45, derrotas: 10 },
    { vitorias: 102, derrotas: 20 }
]

for (let jogador of jogadores) {
    console.log(calcularRank(jogador.vitorias, jogador.derrotas))
}

function calcularRank(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze"
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata"
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante"
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário"
    } else {
        nivel = "Imortal"
    }

    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`
}