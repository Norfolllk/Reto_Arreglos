let notas = [];

agregarElemento = function() {
        notas.push(5);
    notas.push(10);
    console.log(notas.length);
}

function recoorerArreglo() {
    let notaR;
    for (let indice = 0; indice < notas.length; indice++) {
        notasR = notas[indice];
        console.log(notasR);
    }
}

function calcularPromedio() {
    let sumaNotas = 0;
    let promedio;
    for (let indice = 0; indice < notas.length; indice++) {
        sumaNotas = sumaNotas + notas[indice];
        console.log("Suma notas: " + sumaNotas);
    }
    promedio = sumaNotas / notas.length;
        console.log("--- Notas ---");

    for (let indice = 0; indice < notas.length; indice++) {
        console.log(notas[indice]);
    }
    console.log("Promedio total: " + promedio);
    return promedio;
}

generarTabla = function() {
    let contenidoTabla = "";
    let cmpTabla = document.getElementById("divTabla");
    contenidoTabla += "<table><tr><td>UNO</td></tr>"+"<tr><td>DOS</td></tr>"+"</table>";
    cmpTabla.innerHTML = contenidoTabla;
}

mostrarNotas = function () {
    let cmpTabla = document.getElementById("divTabla");
    let contenidoTabla = "<table><tr><td>NOTA</th></td>";
    let miNota;
    for (let i=0; i<notas.length; i++){
        miNota = notas[i];
        contenidoTabla += "<tr><td>"; 
        contenidoTabla += miNOta;
        contenidoTabla += "</td></tr>"
    }
    contenidoTabla += "</tabla>"
    cmpTabla.innerHTML = contenidoTabla;
}

function probarAgregar() {
    let notaRecupera;
    notaRecupera = recuperarInt("txtNota");
    agregarNota(notaRecupera);
}    

agregarNota = function(nota) {    
    notas.push(nota);
    mostrarNotas();
}