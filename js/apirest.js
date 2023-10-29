// Función para cargar usuarios desde la API
document.addEventListener("DOMContentLoaded", function () {
async function cargarUsuarios() {
    const selectUsuarios = document.getElementById('userList');
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
            throw new Error('Error al cargar los usuarios.');
        }
        const usuarios = await response.json();

        usuarios.forEach((usuario) => {
            const option = document.createElement('option');
            option.value = usuario.id;
            option.textContent = usuario.name;
            selectUsuarios.appendChild(option);
        });
    } catch (error) {
        console.error(error);
    }
}

// Ejecuta la función para cargar usuarios al cargar la página
cargarUsuarios();
