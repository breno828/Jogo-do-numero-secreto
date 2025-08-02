let listaDenumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML= texto;    
}
function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do numero secreto');
    exibirTextoNaTela('p','escolha um numero entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector ('input').value;
    if ( chute == numeroSecreto) {
    exibirTextoNaTela ('h1','Parabens, você acertou!');
    let palavraTentativas = tentativas > 1? 'tentativas' : 'tentativa';
        exibirTextoNaTela('p', `você descobriu o número secreto com ${tentativas} ${palavraTentativas}`);
        document.getElementById ('reiniciar').removeAttribute ('disabled')

    } else {
    if (chute > numeroSecreto) {
        exibirTextoNaTela ('h1', 'você errou!');
        exibirTextoNaTela ('p',`tente de novo, o número secreto é menor que ${chute}`);
    } else {
            exibirTextoNaTela ('p', `tente de novo, o número secreto é maior que ${chute}` )
        }
        tentativas++;
        limparCampo();
}
}


function gerarNumeroAleatorio() {
   let numeroEscolhido = parseInt (Math.random() * 10 + 1);
   let quantidadeDeElementosNalista = listaDenumerosSorteados.length
   if (quantidadeDeElementosNalista == 2) {
    listaDenumerosSorteados = []
   }
    if (listaDenumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDenumerosSorteados.push(numeroEscolhido);
        console.log(listaDenumerosSorteados)
        return numeroEscolhido
    }
   
}

function limparCampo() {
    chute = document.querySelector ('input');
    chute.value = '';
    document.querySelector('input').focus();

   }
    

let campoInput = document.querySelector('input');


campoInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        verificarChute();
    }
});

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo ();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById ('reiniciar').setAttribute('disabled', true)
}

