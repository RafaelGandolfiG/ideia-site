const btndev=document.getElementById('paginadev')
if (btndev) btndev.onclick=paginadev;

function paginaexercicio(){
    window.location.href= 'exercicio.html';
}
const btnexercicio=document.getElementById('exercicio');
if (btnexercicio) btnexercicio.onclick= paginaexercicio;

function sair(){
    window.location.href= 'index.html';
}
const sair1=document.getElementById('sair');
if (sair1) sair1.onclick=sair;

function prova1(){
    window.location.href= 'home.html';
}

const botaoprova= document.getElementById('prova1');
if (botaoprova) botaoprova.onclick=prova1;