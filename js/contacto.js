const clientes = [
  { nombre: "Ash Ketchum", cedula: "101230456", celular: "88881234", correo: "ash@pokestore.com" },
  { nombre: "Misty Waterflower", cedula: "204560789", celular: "89994567", correo: "misty@pokestore.com" },
  { nombre: "Brock Stone", cedula: "307890123", celular: "88776655", correo: "brock@pokestore.com" },
  { nombre: "Gary Oak", cedula: "403450987", celular: "88994422", correo: "gary@pokestore.com" },
  { nombre: "Serena", cedula: "505670432", celular: "88881111", correo: "serena@pokestore.com" }
];

const tbody = document.querySelector("#tablaClientes tbody");
clientes.forEach(c => {
  const fila = `<tr><td>${c.nombre}</td><td>${c.cedula}</td><td>${c.celular}</td><td>${c.correo}</td></tr>`;
  tbody.innerHTML += fila;
});

document.getElementById("btnProductos").addEventListener("click", ()=>{
  window.location.href = "productos.html";
});

document.getElementById("btnGoogle").addEventListener("click", ()=>{
  window.location.href = "https://www.google.com";
});
