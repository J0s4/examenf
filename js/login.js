if (localStorage.getItem("logueado") === "true") {
  window.location.href = "/html/interfaz.html";  // Ruta correcta a index.html
}

document.getElementById("formLogin").addEventListener("submit", (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();

  const datos = JSON.parse(localStorage.getItem("entrenador"));

  if (!datos) {
    alert("No hay usuarios registrados. Regístrate primero.");
    window.location.href = "/html/registro.html";
  } else if (usuario === datos.usuario && password === datos.password) {
    alert("¡Bienvenido, " + datos.usuario + "!");
    localStorage.setItem("logueado", "true");
    window.location.href = "/html/interfaz.html";
  } else {
    alert("Usuario o contraseña incorrectos.");
  }
});
