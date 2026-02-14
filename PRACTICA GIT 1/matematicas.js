console.log("Hola, este es el sistema matematico inicial");

let opcion = prompt("ingrese 1 para sumar \n ingrese 2 para multiplicar");

if (opcion == 1) {
    let num1 = parseFloat(prompt("Ingrese el primer número para sumar:"));
    let num2 = parseFloat(prompt("Ingrese el segundo número para sumar:"));
    let resultado = num1 + num2;
    alert("El resultado de la suma es: " + resultado);
} else if (opcion == 2) {
    let num1 = parseFloat(prompt("Ingrese el primer número para multiplicar:"));
    let num2 = parseFloat(prompt("Ingrese el segundo número para multiplicar:"));
    let resultado = num1 * num2;
    alert("El resultado de la multiplicación es: " + resultado);
}


