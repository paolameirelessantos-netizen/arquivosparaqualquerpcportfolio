const botao = document.getElementById("botao-inicio");

let fugas = 0; 
const limiteFugas = 10;

botao.addEventListener("mouseenter", function() 
{ if (fugas < limiteFugas) { const maxX = window.innerWidth - botao.offsetWidth; const maxY = window.innerHeight - botao.offsetHeight;

const x = Math.random() * Math.max(0, maxX); const y = Math.random() * Math.max(0, maxY);

botao.style.transform = "none"; botao.style.left = x + "px"; botao.style.top = y + "px";

fugas++; } 


else { // depois de fugir, ele temq para no canto inferior direito


botao.style.top = Math.max(0, window.innerHeight - botao.offsetHeight - 20) + "px"; } 


});


//w3school e github