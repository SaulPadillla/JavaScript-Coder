
//  Calculadora de Propinas 
// Simulador simple para calcular propinas en restaurantes

// --- Clase ---

class Propina {
  constructor({ monto, porcentaje, comensales, servicio }) {
    this.monto      = monto;
    this.porcentaje = porcentaje;
    this.comensales = comensales;
    this.servicio   = servicio;
    this.propina    = monto * (porcentaje / 100);
    this.total      = monto + this.propina;
    this.xPersona   = this.total / comensales;
    this.fecha      = new Date().toLocaleDateString("es-AR");
  }

  resumen() {
    return `${this.servicio.nombre} · $${this.monto.toFixed(2)} · ${this.porcentaje}% · ${this.comensales} comensal(es)`;
  }
}

// --- Estado ---

let servicios    = [];
let seleccionado = null;
let historial    = JSON.parse(localStorage.getItem("hist-propinas")) || [];

// --- DOM ---

const grid       = document.getElementById("gridServicios");
const inputMonto = document.getElementById("monto");
const inputPorc  = document.getElementById("porcentaje");
const inputCom   = document.getElementById("comensales");
const btnCalc    = document.getElementById("btnCalcular");
const btnLimpiar = document.getElementById("btnLimpiar");
const secRes     = document.getElementById("resultado");
const secHist    = document.getElementById("historial");


// --- Servicios Ofrecidos 

const serviciosFallback = [
  { id: "restaurante", nombre: "Restaurante",    descripcion: "Comida y cena",          propinaSugerida: 15 },
  { id: "bar",         nombre: "Bar / Cafeteria", descripcion: "Bebidas y snacks",       propinaSugerida: 10 },
  { id: "hotel",       nombre: "Hotel",           descripcion: "Servicio de habitacion", propinaSugerida: 20 },
  { id: "delivery",    nombre: "Delivery",        descripcion: "Pedido a domicilio",     propinaSugerida: 12 },
];

async function cargarServicios() {
  try {
    const res = await fetch("./data/servicios.json");
    if (!res.ok) throw new Error();
    servicios = await res.json();
  } catch {
    servicios = serviciosFallback;
  }
  pintarServicios();
}

function pintarServicios() {
  grid.innerHTML = servicios.map(s => `
    <button class="btn-servicio" data-id="${s.id}" type="button">
      <span class="nombre">${s.nombre}</span>
      <span class="sugerido">Sugerido: ${s.propinaSugerida}%</span>
    </button>
  `).join("");

  grid.querySelectorAll(".btn-servicio").forEach(btn =>
    btn.addEventListener("click", () => elegirServicio(btn.dataset.id))
  );
}

function elegirServicio(id) {
  seleccionado = servicios.find(s => s.id === id);
  grid.querySelectorAll(".btn-servicio").forEach(btn =>
    btn.classList.toggle("activo", btn.dataset.id === id)
  );
  inputPorc.value = seleccionado.propinaSugerida;
}

// --- Resultado y historial 

function mostrarResultado(p) {
  secRes.innerHTML = `
    <div class="tarjeta">
      <h2>Resultado</h2>
      <div class="res-grid">
        <div class="res-item">
          <span class="lbl">Monto base</span>
          <span class="val">$${p.monto.toFixed(2)}</span>
        </div>
        <div class="res-item">
          <span class="lbl">Propina (${p.porcentaje}%)</span>
          <span class="val">$${p.propina.toFixed(2)}</span>
        </div>
      </div>
      <div class="res-total">
        <span class="lbl">Total a pagar</span>
        <span class="monto">$${p.total.toFixed(2)}</span>
        ${p.comensales > 1 ? `<p class="x-per">$${p.xPersona.toFixed(2)} por persona · ${p.comensales} comensales</p>` : ""}
      </div>
    </div>
  `;
}

function pintarHistorial() {
  if (!historial.length) {
    secHist.innerHTML = `<p class="hist-vacio">Sin registros todavia.</p>`;
    return;
  }

  // Los ultimos 5, del mas reciente al mas viejo
  secHist.innerHTML = [...historial].reverse().slice(0, 5).map((item, i) => `
    <div class="hist-item">
      <span class="info">#${historial.length - i} · ${item.servicio.nombre} · ${item.fecha}</span>
      <span class="total">$${item.total.toFixed(2)}</span>
    </div>
  `).join("");
}


// --- Validacion
function validar(monto, porc, com) {
  if (!seleccionado)          return "Elegi un tipo de servicio primero.";
  if (!monto || monto <= 0)   return "El monto tiene que ser mayor a 0.";
  if (porc < 0 || porc > 100) return "La propina debe estar entre 0% y 100%.";
  if (!com || com < 1)        return "Tiene que haber al menos 1 comensal";
  return null;
}


// --- Helpers Swal

const swalBase  = { background: "#2e2010", color: "#f5e8d0", confirmButtonColor: "#e8a045" };
const swalError = (msg) => Swal.fire({ ...swalBase, icon: "warning", title: "Atencion", text: msg });

// --- Eventos

btnCalc.addEventListener("click", () => {
  const monto = parseFloat(inputMonto.value);
  const porc  = parseFloat(inputPorc.value);
  const com   = parseInt(inputCom.value);

  const error = validar(monto, porc, com);
  if (error) return swalError(error);

  const calculo = new Propina({ monto, porcentaje: porc, comensales: com, servicio: seleccionado });

  historial.push(calculo);
  localStorage.setItem("hist-propinas", JSON.stringify(historial));
  mostrarResultado(calculo);
  pintarHistorial();

  Swal.fire({
    ...swalBase,
    icon: "success",
    title: "Listo!",
    text: `Total: $${calculo.total.toFixed(2)}${com > 1 ? ` · $${calculo.xPersona.toFixed(2)} por persona` : ""}`,
    timer: 2200,
    showConfirmButton: false,
  });
});

btnLimpiar.addEventListener("click", () => {
  if (!historial.length) return;

  Swal.fire({
    ...swalBase,
    icon: "question",
    title: "Limpiar historial?",
    text: "Se van a borrar todos los registros guardados.",
    showCancelButton: true,
    confirmButtonText: "Si, borrar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#e06060",
    cancelButtonColor: "#3d2d15",
  }).then(({ isConfirmed }) => {
    if (!isConfirmed) return;
    historial = [];
    localStorage.removeItem("hist-propinas");
    pintarHistorial();
    Swal.fire({ ...swalBase, icon: "success", title: "Historial limpio", timer: 1500, showConfirmButton: false });
  });
});


cargarServicios();
pintarHistorial();
