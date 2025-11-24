// ---------------------------
// 1️⃣ Función recursiva
// ---------------------------
function fibonacciRecursivo(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;
    return fibonacciRecursivo(n - 1) + fibonacciRecursivo(n - 2);
}

// ---------------------------
// 2️⃣ Función iterativa (no recursiva)
// ---------------------------
function fibonacciIterativo(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;

    let a = 0;
    let b = 1;
    let resultado;

    for (let i = 2; i <= n; i++) {
        resultado = a + b;
        a = b;
        b = resultado;
    }

    return resultado;
}

// ---------------------------
// Ejemplo de uso en la página
// ---------------------------
const resultadoDiv = document.getElementById("resultado");

const n = 10; // Queremos el valor Fibonacci del 10

resultadoDiv.innerHTML += `<p>Fibonacci recursivo de ${n}: ${fibonacciRecursivo(n)}</p>`;
resultadoDiv.innerHTML += `<p>Fibonacci iterativo de ${n}: ${fibonacciIterativo(n)}</p>`;