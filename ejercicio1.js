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

function probarAgregar() {
    let notaRecupera;
    notaRecupera = recuperarInt("txtNota");
    agregarNota(notaRecupera);
}    

agregarNota = function(nota) {    
    notas.push(nota);
}