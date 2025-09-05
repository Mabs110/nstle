// ---------------- VARIABLES GLOBALES ----------------
const carrito = document.querySelector(".header__carrito");
const searchInput = document.querySelector(".header__search");
const productos = document.querySelectorAll(".productos__img, .recetas__img");
let cartCount = 0;

// ---------------- FUNCIONES ----------------

// Mostrar alerta si la pantalla no es móvil
function checkResolution() {
  if (window.innerWidth > 768) {
    document.body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;height:100vh;flex-direction:column;text-align:center;">
        <h2>🚫 Disponible solo en dispositivos móviles</h2>
        <p>Accede desde un teléfono para ver la aplicación</p>
      </div>
    `;
  }
}

// Simular añadir al carrito
function addToCart(event) {
  event.preventDefault();
  cartCount++;
  alert(`Agregaste un producto al carrito 🛒 Total: ${cartCount}`);
}

// Filtrar productos al escribir en el buscador
function filterProducts() {
  const query = searchInput.value.toLowerCase();

  productos.forEach((producto) => {
    const altText = producto.alt.toLowerCase();
    if (altText.includes(query)) {
      producto.style.display = "block";
    } else {
      producto.style.display = "none";
    }
  });
}

// ---------------- EVENTOS ----------------
productos.forEach((producto) => {
  producto.addEventListener("click", addToCart);
});

searchInput.addEventListener("input", filterProducts);

checkResolution();
