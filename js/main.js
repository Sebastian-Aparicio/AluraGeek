const productContainer = document.getElementById("products-container");
const form = document.getElementById("product-form");
const btnReset = document.getElementById("btn-reset");

let products = []; // cargado desde db.json

// Crear tarjeta de moto con botones Editar y Eliminar
function createCard(product) {
  const card = document.createElement("div");
  card.classList.add("product__card");

  let imgSrc = product.image.startsWith("data:") ? product.image : `./assets/${product.image}`;

  card.innerHTML = `
    <img src="${imgSrc}" alt="${product.name}" />
    <div class="info">
      <h4>${product.name}</h4>
      <p>$${product.price}K</p>
      <div class="card-buttons">
        <button class="edit">Editar</button>
        <button class="delete">Eliminar</button>
      </div>
    </div>
  `;

  // Botón eliminar
  card.querySelector(".delete").addEventListener("click", () => {
    productContainer.removeChild(card);
    products = products.filter(p => p.id !== product.id);
  });

  // Botón editar
  card.querySelector(".edit").addEventListener("click", () => {
    const newName = prompt("Nuevo nombre:", product.name);
    const newPrice = prompt("Nuevo precio:", product.price);

    if(newName) product.name = newName;
    if(newPrice) product.price = newPrice;

    renderProducts();
  });

  productContainer.appendChild(card);
}

// Renderizar todas las motos
function renderProducts() {
  productContainer.innerHTML = "";
  products.forEach(createCard);
}

// Cargar datos desde db.json
fetch("./dataBase/db.json")
  .then(res => res.json())
  .then(data => {
    products = data.products;
    renderProducts();
  })
  .catch(err => console.log(err));

// Agregar nueva moto desde formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const imageFile = document.getElementById("image").files[0];

  if (!imageFile) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    const newProduct = {
      id: Date.now().toString(),
      name,
      price,
      image: event.target.result
    };
    products.push(newProduct);
    renderProducts();
    form.reset();
  };
  reader.readAsDataURL(imageFile);
});

// Limpiar formulario
btnReset.addEventListener("click", () => form.reset());
