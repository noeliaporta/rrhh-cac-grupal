document.addEventListener("DOMContentLoaded", function() {
    const userList = document.getElementById("userList");

    // Hacer una solicitud GET a la API de usuarios
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            // Iterar a través de los usuarios y agregar opciones al desplegable
            data.forEach(user => {
                const option = document.createElement("option");
                option.value = user.id;
                option.textContent = user.name;
                userList.appendChild(option);
            });
        })
        .catch(error => {
            console.error("Error al cargar los usuarios:", error);
        });
});
