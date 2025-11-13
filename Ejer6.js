const numeroStr = prompt("Ingresa un número para calcular cuadrado, cubo y raíz:");
const numero = Number(numeroStr);

const cuadrado = Math.pow(numero, 2);
const cubo = Math.pow(numero, 3);
const raiz = Math.sqrt(numero);

console.log("Número:", numero);
console.log("Cuadrado:", cuadrado);
console.log("Cubo:", cubo);
console.log("Raíz cuadrada:", raiz);