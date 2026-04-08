
/*🔴 ETAPA 1
        - Entendendo a lógica 
        - Variáveis
        - Tipos de dados 
        - Operadores (condicionais e aritméticos)
        - Comandos condicionais (instrodução)


//1 - Quero que você crie um jogo simples do tipo adivinhe um número. Ele deve gerar um número aleatório de 1 a 100


/*De início vamos gerar valores aleatórios de 1 até 5
Vamos pensar em um sorterio, um amigo oculto da vida - de início, nós temos que escrever os números em um papel, correto?
E como que eu faço para escrever esses números no meu código, usando Javascript?
Isso mesmo, usando variáveis!
De início, vou gerar 5 números aleatórios. 
Então, antes de começar nosso jogo, vamos escolher qual valor aleatório será utilizado
*/

let valorAleatorio1 = 1;
let valorAleatorio2 = 2;
let valorAleatorio3 = 3;
let valorAleatorio4 = 4; 
let valorAleatorio5 = 5;


//2 - Vamos desafiar o nosso jogador a adivinhar o número em 2 rodadas!

/* Já temos os números definidos, o que a gente precisa saber?
- Precisamos saber o que o usuário digitou
- Como que a gente sabe que ele ganhou, e como que a gente sabe que ele perdeu?
*/

let ValorAleatorioPrimeiraRodada = 3;
let valorDigitadoPrimeiraRodada = 4;


/* Agora, como que vamos fazer essa comparação no nosso código?

Aqui, eu vou gerar algo, certo? O que eu quero que meu computador exiba se o meu usuário ganhou?
E se ele perdeu?
Vamos entaõ tentar adicionar essa comparação em uma variável.
Porque deu errado?


*/


let resultado = Resultado();


function Resultado () {
    if(ValorAleatorioPrimeiraRodada == ValorAleatorioPrimeiraRodada) {
    Alert("Você ganhou!")
    }  
    else {
    console.log("Você perdeu!")
    }
}

//3 - Agora, quero saber como a gente pode falar para o usuário se o palpite é muito alto ou muito baixo

/* Na escola, qual a média para vocês passarem de ano? Ou até passarem no bimestre?
E quem definiu essa média?
E o computador? Vocês estão vendo no código se tem algum valor falando, olha, se passar daqui, tá muito alto?
Então, o que a gente precisa fazer?
Isso mesmo, criar o novo valor e armazenar ele dentro de uma caixa, nesse caso, dentro de uma variável

Alguém aqui sabe calcular a média? 
Me falem o cálculo 

(soma de todos os valores)/quantidade de valores

Quero que vocês tirem a média.

*/

let media = (valorAleatorio1 + valorAleatorio2 + valorAleatorio3 + valorAleatorio4 + valorAleatorio5)/5;
let valorLimite = media;

function VerificarMedia() {
    if(valorDigitadoPrimeiraRodada > valorLimite){
        Alert("Palpite muito alto!")
    }
    else {
        Alert("Palpite muito baixo!")
    }
}

    
/* 🔴 ETAPA 2
     - Números aleatórios de 1 até 100 
     - Arrays 
     - Condição para término e reinicio de jogo */

/* 🔴 ETAPA 3
     - Adicionar ao HTML */





