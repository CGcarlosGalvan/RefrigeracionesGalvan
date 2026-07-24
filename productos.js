fetch("productos.json")
  .then(res => res.json())
  .then(data => {

    const contenedor = document.getElementById("listaProductos");

    // Detecta categoría desde el body
    const categoria = document.body.dataset.categoria;

    data
      .filter(prod => categoria === "todos" || prod.categoria === categoria)
      .forEach(prod => {

        const id = prod.nombre
          .toLowerCase()
          .replace(/ /g, "-")
          .replace(/[^\w-]+/g, "");

        const link = window.location.origin + window.location.pathname + "#" + id;

        const item = document.createElement("div");
        item.classList.add("item");
        item.id = id;

        item.innerHTML = `
          <img src="${prod.imagen}">
          <h3>${prod.nombre}</h3>
          <p>${prod.descripcion}</p>
          <div class="precio">${prod.precio}</div>

          <a class="btn-consultar" target="_blank"
            href="https://wa.me/5491123525842?text=${encodeURIComponent(
              "Hola, quiero consultar por: " + prod.nombre +
              "\\n\\nLink: " + link
            )}">
            Consultar
          </a>
        `;

        contenedor.appendChild(item);
      });
  });