// Array para almacenar los nombres de los amigos
const amigos = [];

// Función para validar que el nombre no contenga números
function validarNombre(nombre) {
    // Expresión regular que verifica que solo contenga letras y espacios
    const soloLetras = /^[A-Za-zÁáÉéÍíÓóÚúÑñ\s]+$/;
    return soloLetras.test(nombre.trim());
}

// Función para agregar un amigo
function agregarAmigo() {
    // 1. Capturar el valor del campo de entrada
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();

    // 2. Validar que el campo no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }

    // 3. Validar que el nombre no contenga números
    if (!validarNombre(nombreAmigo)) {
        alert('El nombre solo debe contener letras (no se permiten números ni caracteres especiales).');
        return;
    }

    // 4. Actualizar el array de amigos
    amigos.push(nombreAmigo);

    // 5. Limpiar el campo de entrada
    inputAmigo.value = '';

    // 6. Actualizar la lista visual
    actualizarListaAmigos();
}

// Función para actualizar la lista visual de amigos
function actualizarListaAmigos() {
    // 1. Obtener el elemento de la lista
    const lista = document.getElementById('listaAmigos');

    // 2. Limpiar la lista existente
    lista.innerHTML = "";

    // 3. Iterar sobre el arreglo usando un bucle for
    for (let i = 0; i < amigos.length; i++) {
        // 4. Crear y agregar elementos a la lista
        const elementoLista = document.createElement('li');
        elementoLista.textContent = amigos[i];
        lista.appendChild(elementoLista);
    }
}

// Función para sortear un amigo aleatorio
function sortearAmigo() {
    // 1. Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert('No hay amigos para sortear. Por favor, agrega algunos nombres.');
        return;
    }

    // 2. Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. Obtener el nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];

    // 4. Mostrar el resultado
    const elementoResultado = document.getElementById('resultado');
    elementoResultado.innerHTML = `<li>¡${amigoSorteado} ha sido seleccionado!</li>`;
}

// Agregar evento para detectar la tecla Enter en el input
document.getElementById('amigo').addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevenir el comportamiento por defecto
        agregarAmigo();
    }
});