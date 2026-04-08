/* Variáveis globais */
// Montar tabelinha para que eles sigma, tal qual o Edwaldo fazia. 
//Montar tabela tanto para o caso do usuário ganhar quanto para o caso do usuário perder

let Jogo = document.querySelector(".container-jogo");
let Inicio = document.querySelector(".container-iniciar");
let botaoIniciar = document.getElementById("iniciar-jogo");
let limiteRodadas = 3;
let rodadas = 0;
let media = 500;

/* Lógica início do jogo */
botaoIniciar.addEventListener("click", Jogar());

function ReiniciarJogo() {
  Jogo.classList.add("Hide");
  Inicio.classList.add("Show");
}

/*Lógica jogo*/

function Jogar() {
  Jogo.classList.add("Show");
  Inicio.classList.add("Hide");
  let valorDigitadoUsuario;
  let resultado = false;

  do {
    rodadas+=1;
    let numeroAleatorio = Math.random();
    console.log(numeroAleatorio);
    valorDigitadoUsuario = document.getElementById("numeroDoUsuario");
    resultado = CompararValores(numeroAleatorio, valorDigitadoUsuario);
    //adiciono valor muito baixo ou valor muito alto aqui. Função
  } while (resultado != true || rodadas == limiteRodadas);

  resultado == true
    ? JogadorGanhou(valorDigitadoUsuario)
    : JogadorPerdeu(valorDigitadoUsuario);

  return ReiniciarJogo();
}

function CompararValores(valorDigitadoUsuario, numeroAleatorio) {
  return valorDigitadoUsuario == numeroAleatorio;
}

/*Lógica fim do jogo */

function JogadorGanhou(valorDigitadoUsuario) {
  console.log("Parabéns! Você ganhou!");
}

function JogadorPerdeu(valorDigitadoUsuario) {
  console.log("Não foi dessa vez!");
}
