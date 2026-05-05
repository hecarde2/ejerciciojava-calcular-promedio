const nombres = ['coder1', 'coder2'];
const notas = [
    [5, 4, 3],
    [4, 2, 3]
];

function calcularPromedio(listaDeNotas) {
    let suma = 0;

    for (let i = 0; i < listaDeNotas.length; i++) {
        suma += listaDeNotas[i];
    }
   
    return suma / listaDeNotas.length;
}


console.log("Promedio de " + nombres[0] + ": " + calcularPromedio(notas[0])); 



console.log("Promedio de " + nombres[1] + ": " + calcularPromedio(notas[1])); 
