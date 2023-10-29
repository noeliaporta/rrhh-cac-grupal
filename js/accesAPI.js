// const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
const apiUrl = 'https://api.gobiernoabierto.gob.ar/api/v2/tramites';
// const fullUrl = proxyUrl + apiUrl;

function cargarTramites() {
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al realizar la solicitud');
            }
            return response.json();
        })
        .then(data => {
            const tramites = data.data;
            const tramitesList = document.getElementById('tramites-list');
            tramites.forEach(tramite => {
                const listItem = document.createElement('li');
                listItem.textContent = tramite.attributes.nombre;
                tramitesList.appendChild(listItem);
            });
        })
        .catch(error => {
            console.error('Error:', error);
        });
}
// cargarTramites()
document.getElementById('apiGAA').addEventListener('click', cargarTramites());
