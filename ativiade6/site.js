function site(){
    let nome;
    let mostrar;

    nome = prompt("Qual é seu nome?");
    mostrar = document.getElementById('mostrar');

  
    mostrar.innerHTML = `
        <p id="texto-boas-vindas">Olá! ${nome}! Seja bem vindo seu boçal. Que tal um jogo?</p>
        <div class="opcoes-dinamicas">
            <a href="../piano.html" class="botao-opcao">Sim</a>
            <a href="../piano.html" class="botao-opcao">Claro</a>
        </div>
    `;

}