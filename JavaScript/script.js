alert("¡Bienvenido/a a Pizza Margherita!");

function cambiarModo() {
  document.body.classList.toggle("modo-oscuro");
}

function mostrarDatos() {
  alert("Creador: Facundo Dattoli, 16 años.");
}

document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("modo-inclusivo").addEventListener("click", cambiarModo);
  document.getElementById("datos-creador").addEventListener("click", mostrarDatos);
});
