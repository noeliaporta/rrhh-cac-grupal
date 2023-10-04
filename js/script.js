// Función que se ejecutará al hacer clic en el enlace "Login"
function mostrarMensaje(){
    var nombre = prompt("ingresa tu nombre","")
    var  pass= prompt("Ingresa tu contraseña","")
    var mensaje ="Hola"+" " + nombre+ " "+ "Tu clave es " +" "+ pass;
   alert (mensaje);
}
// Agrega un evento de clic al enlace "Login"
var loginLink = document.getElementById('LoginLink');
loginLink.addEventListener('click', mostrarMensaje);
