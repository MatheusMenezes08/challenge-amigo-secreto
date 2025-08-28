//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let friends = [];

function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim();

    if (!nome) {
        alert("Digite um nome válido.");
        return;
    }
    if (friends.includes(nome)) {
        alert("Nome já adicionado.");
        return;
    }
    friends.push(nome);
    input.value = '';
    atualizarLista();
}

function atualizarLista() {
    const ul = document.getElementById('listaAmigos');
    ul.innerHTML = '';
    friends.forEach(amigo => {
        const li = document.createElement('li');
        li.textContent = amigo;
        ul.appendChild(li);
    });
}

function sortearAmigo() {
    if (friends.length < 2) {
        alert("Adicione pelo menos dois amigos para sortear.");
        return;
    }
    const randomIndex = Math.floor(Math.random() * friends.length);
    const selectedFriend = friends[randomIndex];
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>${selectedFriend}</li>`;
}
