const x = 5;
var y = 6;
let z = x+y;

console.log("X:" +x+", Y:"+y+",Z"+z);

function agregarElementos(){
    let body = document.getElementById("body");
    let titulo = document.createElement("h1");
    titulo.innerText = "Universidad Politectica de Victoria ";
    titulo.setAttribute("class","titulo");

    let text = document.createTextNode("Pene pene penepneonepepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepenepene");

    let parrafo = document.createElement("p");
    parrafo.appendChild(text);
    parrafo.classList.add("parrafo");

    body.appendChild(titulo);
    body.appendChild(parrafo);
}

function eliminarElementos(){
    let body = document.querySelector("body");
    let titulo = document.querySelector('h1.titulo');
    body.removeChild(titulo);
    body.removeChild(document.querySelector('p.parrafo'));

}

function tabla(){
    let numero = prompt("Ingrese un numero para mostrar su tabla de multiplicar");
    let body = document.getElementById("body");
    let tabla = document.createElement("table");
    tabla.setAttribute("border","1");
    tabla.classList.add("tabla-multiplicar"); // Agrega la clase CSS
    let tblBody = document.createElement("tbody");
    for(let i=1; i<=11  ; i++){
        let fila = document.createElement("tr");
        let celda1 = document.createElement("td");
        let celda2 = document.createElement("td");
        let celda3 = document.createElement("td");
        celda1.innerText = numero;
        celda2.innerText = i;
        celda3.innerText = numero * i;
        fila.appendChild(celda1);
        fila.appendChild(celda2);
        fila.appendChild(celda3);
        tblBody.appendChild(fila);
    }
    tabla.appendChild(tblBody);
    body.appendChild(tabla);
}

function eliminarTabla(){
    let body = document.querySelector("body");
    let tabla = document.querySelector('table.tabla-multiplicar');
    body.removeChild(tabla);
}