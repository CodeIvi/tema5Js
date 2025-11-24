
var palabras = [];
var palabra = "";


while (true) {
    palabra = prompt("Introduce una palabra (deja vacío o pulsa cancelar para terminar):");

    if (palabra === null || palabra === "") {
        break;
    }

    palabras.push(palabra);
}


palabras = Array.from(new Set(palabras));

palabras.sort();
palabras.reverse();


let salida = document.getElementById("resultado");
    for (let i = 0; i < palabras.length; i++) {
    salida.innerHTML += palabras[i] + "<br>";
    }
