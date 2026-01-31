const numeros = [2,5,8,10,13];


function MostrarIndice() {
const indice = numeros.indexOf(10);
console.log('Número 10 está no índice:', indice);
}

function MostrarArray(){
    numeros.forEach(function(numero) {
    console.log(numero);
});
}

function MostrarUltimoNumero (){
const ultimoNumero = numeros[numeros.length - 1];
console.log(ultimoNumero)}


function LimparBrowser() {
  console.clear();
}