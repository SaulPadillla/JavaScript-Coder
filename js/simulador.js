
//  Calculadora de Propinas 
// Simulador simple para calcular propinas en restaurantes

// Elementos del DOM
const form = document.getElementById("formPropina")
const inputMonto = document.getElementById("monto")
const inputPorcentaje = document.getElementById("porcentaje")
const resultadoDiv = document.getElementById("resultado")
const historialDiv = document.getElementById("historial")

// Historial desde localStorage
let historial = JSON.parse(localStorage.getItem("historialPropinas")) || []

// Función de cálculo
function calcularPropina(monto, porcentaje) {
    const propina = monto * (porcentaje / 100)
    const total = monto + propina

    return { monto, porcentaje, propina, total }
}

// Mostrar resultado en DOM
function mostrarResultado(data) {
    resultadoDiv.innerHTML = `
        <p>Monto: $${data.monto.toFixed(2)}</p>
        <p>Propina (${data.porcentaje}%): $${data.propina.toFixed(2)}</p>
        <hr>
        <p><strong>Total a pagar: $${data.total.toFixed(2)}</strong></p>
    `
}

// Guardar y mostrar historial
function actualizarHistorial() {
    historialDiv.innerHTML = ""

    historial.forEach((item, index) => {
        historialDiv.innerHTML += `
            <p>
                #${index + 1} → 
                Monto: $${item.monto.toFixed(2)} | 
                Propina: ${item.porcentaje}% | 
                Total: $${item.total.toFixed(2)}
            </p>
        `
    })
}

// Evento principal
form.addEventListener("submit", (e) => {
    e.preventDefault()

    const monto = parseFloat(inputMonto.value)
    const porcentaje = parseFloat(inputPorcentaje.value)

    if (monto <= 0 || porcentaje < 0 || porcentaje > 100) {
        resultadoDiv.innerHTML = "<p>Datos inválidos</p>"
        return
    }

    const resultado = calcularPropina(monto, porcentaje)

    historial.push(resultado)
    localStorage.setItem("historialPropinas", JSON.stringify(historial))

    mostrarResultado(resultado)
    actualizarHistorial()

    form.reset()
})

// Cargar historial al iniciar
actualizarHistorial()
