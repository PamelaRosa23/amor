// Array com as frases de declaração
const frases = [
    "Eu me apaixonei por cada pedacinho seu.",
    "Em nenhum dos meus planos do ano passado eu imaginaria viver e sentir o que vivo e sinto por você.",
    "Você é minha alegria diária.",
    "Você não imagina como eu fico cada vez que tenho que ir ver você, é como se fosse a primeira vez.",
    "O meu coração dispara igual.",
    "Eu imagino tantas coisas com você, e uma delas é ter uma família.",
    "Eu nunca imaginei, com 24 anos, encontrar alguém com quem eu quisesse construir tantas coisas.",
    "Eu sinto que é recíproco.",
    "Pela primeira vez, eu não preciso mentir sobre a forma como estou sendo tratada.",
    "Você sempre me trata da melhor forma possível.",
    "Obrigada por me deixar feliz todos os dias.",
    "Você não imagina o quanto um 'bom dia' seu melhora o meu dia.",
    "Se Deus quiser, vamos viver muitas coisas juntos."
];

// Variável para controlar o índice da frase atual
let indice = 0;

// Exibe a primeira frase ao carregar a página
window.onload = function() {
    document.getElementById('text-declaration').innerText = frases[indice];
};

// Função para alternar entre as frases com as setas
function mudarTexto(direcao) {
    if (direcao === 'next') {
        // Avançar para a próxima frase
        indice = (indice + 1) % frases.length; // Garante que não ultrapasse o limite do array
    } else if (direcao === 'prev') {
        // Voltar para a frase anterior
        indice = (indice - 1 + frases.length) % frases.length; // Garante que o índice não seja negativo
    }

    // Exibe a frase correspondente ao índice atual
    document.getElementById('text-declaration').innerText = frases[indice];
}