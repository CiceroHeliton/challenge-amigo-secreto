//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// Código JavaScript completo no seu arquivo app.js

const nomesAmigos = [];

function adicionarAmigo(nome) {
    if (nome && typeof nome === 'string' && nome.trim() !== '') {
        nomesAmigos.push(nome.trim());
        return `Amigo ${nome.trim()} adicionado com sucesso!`;
    } else {
        return 'Nome inválido. Por favor, insira um nome válido.';
    }
}

function mostrarAmigosNaTela(amigos, listaElemento) {
  listaElemento.innerHTML = '';
  amigos.forEach(nome => {
    const novoItem = document.createElement('li');
    novoItem.textContent = nome;
    listaElemento.appendChild(novoItem);
  });
}

const inputNome = document.getElementById('amigo');
const btnAdicionar = document.querySelector('.button-add');
const listaAmigosHTML = document.getElementById('listaAmigos');
const listaResultadoHTML = document.getElementById('resultado');

btnAdicionar.addEventListener('click', () => {
    const nomeDigitado = inputNome.value;
    const mensagem = adicionarAmigo(nomeDigitado);
    
    listaResultadoHTML.textContent = mensagem;

    if (mensagem.includes('sucesso')) {
        mostrarAmigosNaTela(nomesAmigos, listaAmigosHTML);
        inputNome.value = '';
    }
});

function sortearAmigo() {
    const listaResultadoHTML = document.getElementById('resultado');
    const listaAmigosHTML = document.getElementById('listaAmigos');
    
    if (nomesAmigos.length < 2) {
        listaResultadoHTML.innerHTML = 'É preciso ter no mínimo 2 amigos para o sorteio!';
        return; 
    }

    listaAmigosHTML.innerHTML = '';
    
    const numeroAleatorio = parseInt(Math.random() * nomesAmigos.length);
    
    const amigoSorteado = nomesAmigos[numeroAleatorio];
    
    listaResultadoHTML.innerHTML = `O amigo sorteado foi: <span>${amigoSorteado}</span>`;
}