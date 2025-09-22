// Array para guardar los amigos
let amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    // Obtenemos el valor del input
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    // Validamos que el campo no esté vacío
    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
        return;
    }

    // Agregamos el nombre al array
    amigos.push(nombre);

    // Limpiamos el input
    input.value = "";

    // Mostramos los amigos en la lista
    mostrarAmigos();
}

// Función para mostrar los amigos en pantalla
function mostrarAmigos() {
    let lista = document.getElementById("listaAmigos");

    // Limpiamos la lista antes de actualizar
    lista.innerHTML = "";

    // Recorremos el array y mostramos cada amigo
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// Función para sortear un amigo
function sortearAmigo() {
    // Validamos que haya al menos un amigo en la lista
    if (amigos.length === 0) {
        alert("Agrega al menos un nombre antes de sortear.");
        return;
    }

    // Generamos un índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtenemos el nombre sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostramos el resultado
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
