// Aplicar modo guardado al cargar la página
document.addEventListener("DOMContentLoaded", function () {
    if (localStorage.getItem("modo") === "claro") {
        document.body.classList.add("claro");
    }
});

function recuperar(){
document.getElementById("pantalla-error").style.display="none";
document.getElementById("contenido").style.display="block";
}

/* CHATBOT VISUAL */
function abrirChat(){
document.getElementById("chatbot").style.display = "block";
}

function enviarMensaje(){

let input = document.getElementById("inputChat");
let mensaje = input.value;

let chatbox = document.getElementById("chatbox");

chatbox.innerHTML += "<p><b>Tú:</b> " + mensaje + "</p>";

let respuesta = "No entiendo, pero estamos protegiendo tu sistema.";

if(mensaje.toLowerCase().includes("hola")){
respuesta = "Hola, soy Nexus AI. ¿En qué puedo ayudarte?";
}

if(mensaje.toLowerCase().includes("servicios")){
respuesta = "Ofrecemos seguridad, IA defensiva y recuperación de sistemas.";
}

chatbox.innerHTML += "<p><b>Nexus AI:</b> " + respuesta + "</p>";

input.value = "";
}


/* VALIDACIÓN */
function validarFormulario(event) {
    event.preventDefault();  // Evita recarga
    let correo = document.getElementById("correo").value;
    let error = document.getElementById("errorCorreo");
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(correo)) {
        error.style.display = "block";
    } else {
        error.style.display = "none";
        alert("Mensaje enviado (modo demostrativo)");
        // Aquí podrías limpiar el formulario
    }
}

function sonido(){
let audio = document.getElementById("clickSound");

if(audio){
audio.currentTime = 0;
audio.play().catch(e => console.log("Error de audio:", e));
}
}

let codigo = [];
let secreto = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","b","a","b","a"];

document.addEventListener("keydown", function(e){

codigo.push(e.key);

if(codigo.length > secreto.length){
codigo.shift();
}

if(JSON.stringify(codigo) === JSON.stringify(secreto)){
mostrarEaster();
}

});

function mostrarEaster() {
    document.getElementById("easter").style.display = "flex";
    codigo = []; // Reinicia el código para que pueda volver a activarse
}

function cerrarEaster(){
document.getElementById("easter").style.display = "none";
}

function cerrarChat() {
    document.getElementById("chatbot").style.display = "none";
}

function modoOscuro() {
    document.body.classList.toggle("claro");
    // Guardar estado
    if (document.body.classList.contains("claro")) {
        localStorage.setItem("modo", "claro");
    } else {
        localStorage.setItem("modo", "oscuro");
    }
}

setInterval(() => {
    document.body.classList.toggle("glitch");
}, 3000);