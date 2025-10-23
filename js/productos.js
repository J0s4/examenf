const productos = {
  fuego: [
    { nombre: "Charizard VMAX", codigo: "F001", costo: 15000, cantidad: 3, img: "/media/fuego/charizardvmax.jpg" },
    { nombre: "Arcanine EX", codigo: "F002", costo: 12000, cantidad: 5, img: "/media/fuego/arcanie ex.jpg" },
    { nombre: "Flareon", codigo: "F003", costo: 9000, cantidad: 6, img: "/media/fuego/flareon.jpg" },
    { nombre: "Moltres", codigo: "F004", costo: 14000, cantidad: 2, img: "/media/fuego/moltres.png" },
    { nombre: "Vulpix", codigo: "F005", costo: 5000, cantidad: 10, img: "/media/fuego/vulpix.jpg" }
  ],
  agua: [
    { nombre: "Blastoise GX", codigo: "A001", costo: 16000, cantidad: 4, img: "/media/agua/blastoise.jpg" },
    { nombre: "Gyarados", codigo: "A002", costo: 13000, cantidad: 3, img: "/media/agua/gyarados.jpg" },
    { nombre: "Vaporeon", codigo: "A003", costo: 9000, cantidad: 7, img: "/media/agua/vaporeon.jpg" },
    { nombre: "Lapras", codigo: "A004", costo: 11000, cantidad: 6, img: "/media/agua/lapras.jpg" },
    { nombre: "Squirtle", codigo: "A005", costo: 4000, cantidad: 12, img: "/media/agua/squirtle.jpg" }
  ],
  planta: [
    { nombre: "Venusaur V", codigo: "P001", costo: 14000, cantidad: 3, img: "../media/planta/venusaur.jpg" },
    { nombre: "Bulbasaur", codigo: "P002", costo: 4000, cantidad: 9, img: "../media/planta/bulbasur.jpg" },
    { nombre: "Leafeon", codigo: "P003", costo: 8000, cantidad: 7, img: "../media/planta/leafeon.jpg" },
    { nombre: "Roserade", codigo: "P004", costo: 6000, cantidad: 4, img: "../media/planta/rose.jpg" },
    { nombre: "Celebi", codigo: "P005", costo: 10000, cantidad: 2, img: "../media/planta/celebi.jpg" }
  ],
  electrico: [
    { nombre: "Pikachu EX", codigo: "E001", costo: 15000, cantidad: 8, img: "../media/electrico/pikachuex.jpg" },
    { nombre: "Raichu", codigo: "E002", costo: 11000, cantidad: 4, img: "../media/electrico/raichu.jpg" },
    { nombre: "Jolteon", codigo: "E003", costo: 9000, cantidad: 5, img: "../media/electrico/jolteon.jpg" },
    { nombre: "Zapdos", codigo: "E004", costo: 13000, cantidad: 3, img: "../media/electrico/zapdos.jpg" },
    { nombre: "Electabuzz", codigo: "E005", costo: 7000, cantidad: 6, img: "../media/electrico/elec.jpg" }
  ],
  psiquico: [
    { nombre: "Mewtwo GX", codigo: "S001", costo: 18000, cantidad: 3, img: "../media/psiquico/mewtwo.jpg" },
    { nombre: "Espeon", codigo: "S002", costo: 12000, cantidad: 5, img: "../media/psiquico/espeon.jpg" },
    { nombre: "Abra", codigo: "S003", costo: 5000, cantidad: 10, img: "../media/psiquico/abra.jpg" },
    { nombre: "Gardevoir", codigo: "S004", costo: 11000, cantidad: 4, img: "../media/psiquico/gardevoir.jpg" },
    { nombre: "Alakazam", codigo: "S005", costo: 14000, cantidad: 2, img: "../media/psiquico/alakazam.jpg" }
  ]
};

const selector = document.getElementById("tipoPokemon");
const contenedor = document.getElementById("listaProductos");

selector.addEventListener("change", function () {
  const tipo = this.value;
  contenedor.innerHTML = "";

  if (tipo === "") return;

  if (tipo === "todos") {
    for (const [categoria, cartas] of Object.entries(productos)) {
      const titulo = `<h2 class="titulo-tipo">${categoria.toUpperCase()}</h2>`;
      const grupo = cartas
        .map(
          (p) => `
          <div class="card fade-in">
            <img src="${p.img}" alt="${p.nombre}">
            <h4>${p.nombre}</h4>
            <p>Código: ${p.codigo}</p>
            <p>Precio: ₡${p.costo}</p>
            <p>Cantidad: ${p.cantidad}</p>
            <button>Comprar</button>
          </div>
        `
        )
        .join("");
      contenedor.innerHTML += titulo + `<div class="grupo-tipo">${grupo}</div>`;
    }
    return;
  }

  productos[tipo].forEach((p) => {
    const card = `
      <div class="card fade-in">
        <img src="${p.img}" alt="${p.nombre}">
        <h4>${p.nombre}</h4>
        <p>Código: ${p.codigo}</p>
        <p>Precio: ₡${p.costo}</p>
        <p>Cantidad: ${p.cantidad}</p>
        <button>Comprar</button>
      </div>
    `;
    contenedor.innerHTML += card;
  });
});
