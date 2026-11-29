function aleatorio() {

    let min = 1;
    let max = 100;
    let dif = max - min;
    let sorteio = Math.random();
    let num = min + Math.trunc(dif * sorteio);
    let mostrar = document.getElementById('resultado');

    mostrar.innerHTML = `<p>Acabei de pensar no número ${num}.</p>`;

    if (num == 67) {

        alert("*barulho do among us que não consegui colocar* Há um farmador de aura entre nós");

    

    }
}


