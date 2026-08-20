function calcularMedia(nota1, nota2) {
    let media = (nota1 + nota2)/2;
    return media;
}

function verificarSituacao(media) {
    let situacao;
    if (media >= 7) {
       situacao = "Aprovado";
    } else if (media >= 5) {
       situacao = "Recuperação";
    } else {
       situacao = "Reprovado";
    }
    return situacao;
}

function mostrarResultado(nome, media, situacao, maior) {
    console.log("Nome:", nome);
    console.log("Média:", media);
    console.log("Situação:", situacao);
    console.log("Maior nota:", maior);
}

function MaiorNota(nota1, nota2) {
    let maior;
    if (nota1 > nota2) {
        maior = nota1;
    } else {
        maior = nota2;
    }
    return maior
}

let nome = "Lucas";
let nota1 = 8;
let nota2 = 9;

let media = calcularMedia(nota1, nota2);
let situacao = verificarSituacao(media);
let maior = MaiorNota(nota1, nota2);
mostrarResultado(nome, media, situacao, maior);

console.log("-------------------------------");

nome = "Rafael";
nota1 = 10;
nota2 = 6;

media = calcularMedia(nota1, nota2);
situacao = verificarSituacao(media);
maior = MaiorNota(nota1, nota2);
mostrarResultado(nome, media, situacao, maior);

console.log("-------------------------------");

nome = "Vinicius";
nota1 = 8;
nota2 = 5;

media = calcularMedia(nota1, nota2);
situacao = verificarSituacao(media);
maior = MaiorNota(nota1, nota2);
mostrarResultado(nome, media, situacao, maior);