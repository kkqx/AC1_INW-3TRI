
let jogoAtivo = false;
let timeoutId;

const start = document.getElementById("start");
const botaoj1 = document.getElementById("btn-j1");
const botaoj2 = document.getElementById("btn-j2");
const pontos1 = document.getElementById("pontos1");
const pontos2 = document.getElementById("pontos2");

let pontosj1 = 0;
let pontosj2 = 0;

start.onclick = function(){
    document.body.style.backgroundColor = "rgb(59,59,59)";
    jogoAtivo = false;

    let tempo = Math.random() * 3000;

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
        document.body.style.backgroundColor = "rgb(129, 255, 56)";
        jogoAtivo = true;
    }, tempo);
};


botaoj1.onclick = function(){
    if(jogoAtivo){
        pontosj1++;
        pontos1.innerText = pontosj1;
        reiniciar();
    }
};

botaoj2.onclick = function(){
    if(jogoAtivo){
        pontosj2++;
        pontos2.innerText = pontosj2;
        reiniciar();
    }
};

function reiniciar(){
    jogoAtivo = false;
    document.body.style.backgroundColor = "rgb(59,59,59)";
}

