// 🌗 Modo oscuro / claro
const botonModo = document.getElementById("modoBtn");

botonModo.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        botonModo.textContent = "☀️ Modo claro";
    } else {
        botonModo.textContent = "🌙 Modo oscuro";
    }
});



// ✨ Fade-in al hacer scroll
const secciones = document.querySelectorAll(".oculto");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("mostrar");
    }
  });
});

secciones.forEach(seccion => {
  observer.observe(seccion);
});

// ⌨ Máquina de escribir
const texto = "Desarrolladora Web";
let i = 0;

function escribir(){
  if(i < texto.length){
    document.getElementById("typing").textContent += texto.charAt(i);
    i++;
    setTimeout(escribir, 80);
  }
}

escribir();

// 🔢 Contador animado
let contadorIniciado = false;

const contadorElemento = document.getElementById("contador");

const observerContador = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting && !contadorIniciado){
      contadorIniciado = true;

      let numero = 0;
      const objetivo = 1; // 👈 cambia aquí tus años reales

      const intervalo = setInterval(() => {
        numero++;
        contadorElemento.textContent = numero;

        if(numero >= objetivo){
          clearInterval(intervalo);
        }
      }, 400);
    }
  });
});

observerContador.observe(contadorElemento);

// 📅 Fecha de inicio laboral
const fechaInicio = new Date("2025-09-01");
const fechaFin = null; // si estás sin trabajo pon una fecha aquí

const hoy = fechaFin ? new Date(fechaFin) : new Date();

let totalMeses = 
  (hoy.getFullYear() - fechaInicio.getFullYear()) * 12 +
  (hoy.getMonth() - fechaInicio.getMonth());

let anios = Math.floor(totalMeses / 12);
let meses = totalMeses % 12;

// 🔢 Animación ease-out manual
function animarNumero(elemento, valorFinal) {
  let inicio = 0;
  let duracion = 1000;
  let inicioTiempo = null;

  function animacion(tiempoActual) {
    if (!inicioTiempo) inicioTiempo = tiempoActual;
    let progreso = tiempoActual - inicioTiempo;
    let porcentaje = Math.min(progreso / duracion, 1);

    // ease-out
    let valor = Math.floor(valorFinal * (1 - Math.pow(1 - porcentaje, 3)));

    elemento.textContent = valor;

    if (porcentaje < 1) {
      requestAnimationFrame(animacion);
    }
  }

  requestAnimationFrame(animacion);
}

// Ejecutar cuando aparezca
const stats = document.querySelector(".estadisticas");

const observerStats = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      animarNumero(document.getElementById("anios"), anios);
      animarNumero(document.getElementById("meses"), meses);
      animarNumero(document.getElementById("proyectosCount"), 5);
    }
  });
});

observerStats.observe(stats);

// Boton arriba 
const botonArriba = document.getElementById("volverArriba");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){
    botonArriba.style.display = "block";
  } else {
    botonArriba.style.display = "none";
  }

});

botonArriba.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

