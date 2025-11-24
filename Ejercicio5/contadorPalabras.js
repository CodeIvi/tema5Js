// Función que recibe un array de palabras y devuelve un Map con el conteo
function contarPalabras(array) {
    const mapa = new Map();

    for (let i = 0; i < array.length; i++) {
        const palabra = array[i];
        if (mapa.has(palabra)) {
            mapa.set(palabra, mapa.get(palabra) + 1);
        } else {
            mapa.set(palabra, 1);
        }
    }

    return mapa;
}


// Pedir palabras al usuario

let palabras = [];
let palabra;

while (true) {
    palabra = prompt("Introduce una palabra (deja vacío o pulsa cancelar para terminar):");

    if (palabra === null || palabra === "") {
        break; // salir del bucle
    }

    palabras.push(palabra.trim());
}


const repeticiones = contarPalabras(palabras);


const salida = document.getElementById("resultado");

if (repeticiones.size === 0) {
    salida.innerHTML = "<p>No se ingresaron palabras.</p>";
} else {
    repeticiones.forEach((valor, clave) => {
        salida.innerHTML += `${clave} --> ${valor} veces<br>`;
    });
}