// Agregar al carrito
const addCartBtn = document.getElementById("addCart");
if(addCartBtn){
  addCartBtn.addEventListener("click", () => {
    const cantidad = document.getElementById("cantidad").value;
    alert(`Se agregaron ${cantidad} producto(s) al carrito 🛒`);
  });
}

// Carrusel simple
let slides = document.querySelectorAll(".slide");
let index = 0;
if(slides.length > 0){
  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 3000);
}

// Check dispositivo móvil
function checkDevice() {
  if (window.innerWidth > 768) {
    document.body.innerHTML = "<h2 style='color:#d32f2f; text-align:center; margin-top:50px;'>🚫 Esta aplicación solo está disponible en dispositivos móviles.</h2>";
  }
}
checkDevice();
window.addEventListener("resize", checkDevice);
