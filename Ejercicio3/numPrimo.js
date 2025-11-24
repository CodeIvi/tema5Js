
function esPrimo(num) {
    if (num < 2) return false;

    // Solo comprobamos hasta la raíz cuadrada de num (Formula matemática)
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; 
        }
    }

    return true;
}

// Mostrar los números primos del 1 al 1000
const salida = document.getElementById("resultado");

let listaPrimos = "";

for (let i = 1; i <= 1000; i++) {
    if (esPrimo(i)) {
        listaPrimos += i + "<br>";
    }
}

salida.innerHTML = listaPrimos;