let contasorte = 0;
let contaazar = 0;

function sorte(){
    let min = 0;
    let max = 100;
    let dif = max - min +1;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);

    let mostrar = document.getElementById('resultado');
    

     if (num === 67) {
        contaazar++; 
        mostrar.innerHTML = `<p>AURA: ${num}</p><img src="https://i.pinimg.com/736x/ce/40/06/ce4006e1073ec668d240a98fd367dd18.jpg">`;
    } else if (num > 50) {
        contasorte++;
        mostrar.innerHTML = `<p>SORTE: ${num}</p><img src="https://i.pinimg.com/736x/d4/77/91/d47791065f6d48e9389927024836efaf.jpg">`;


     } else if (num === 0) {
        contaazar++;

        mostrar.innerHTML = `<p>AZAR OU SORTE: ${num}</p><img src="https://i.pinimg.com/736x/3c/3d/bf/3c3dbf29bc9614b24d21e1d896a24342.jpg">`;
    } else {
        contaazar++;
        mostrar.innerHTML = `<p>AZAR: ${num}</p><img src="https://i.pinimg.com/736x/f3/bf/75/f3bf7515979bde7c8c3512c222f6c4df.jpg">`;
    }
 
    
     if(num == 100){

        alert ("Mas daí é fácil, roubou toda a sorte do mundo pra você né");
    }

    if(num == 67){

        alert ("Azar fortíssimo filho");
    }

     if(num == 0){
        alert("Sinto que vai ganhar a mega da virada no final do ano. Sozinho ainda por cima");
    }
}
