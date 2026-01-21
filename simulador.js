
//  Calculadora de Propinas 
// Simulador simple para calcular propinas en restaurantes

//  Array para guardar historial 
const historial = []

//  FUNCION 1: Entrada de datos 
function pedirDatos() {
  // Pedir monto de la cuenta
  let monto = parseFloat(prompt("Ingrese el monto total de la cuenta:"))
  
  // Validar que sea un número positivo
  while (isNaN(monto) || monto <= 0) {
    monto = parseFloat(prompt("Error. Ingrese un monto válido (número positivo):"))
  }
  
  // Pedir porcentaje de propina
  let porcentaje = parseFloat(prompt("¿Qué porcentaje de propina desea dejar? (Ejemplo: 10, 15, 20):"))
  
  // Validar porcentaje
  while (isNaN(porcentaje) || porcentaje < 0) {
    porcentaje = parseFloat(prompt("Error. Ingrese un porcentaje válido (número entre 0 y 100):"))
  }
  
  return { monto, porcentaje }
}

//  FUNCION 2: Procesamiento 
function calcular(monto, porcentaje) {
  // Calcular monto de propina
  const montoPropina = monto * (porcentaje / 100)
  
  // Calcular total a pagar
  const total = monto + montoPropina
  
  // Guardar en historial
  historial.push({
    monto: monto,
    porcentaje: porcentaje,
    propina: montoPropina,
    total: total
  })
  
  return { montoPropina, total }
}

//  FUNCION 3: Salida de datos 
function mostrarResultado(datos, resultado) {
  // Mostrar resumen con alert
  alert(`
 RESUMEN DE LA CUENTA 

Monto de la cuenta: $${datos.monto.toFixed(2)}
Propina (${datos.porcentaje}%): $${resultado.montoPropina.toFixed(2)}
━━━━━━━━━━━━━━━━━━━━━━
TOTAL A PAGAR: $${resultado.total.toFixed(2)}
  `)
  
  // Mostrar detalle en consola
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
  console.log(" DETALLE DE LA CUENTA")
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
  console.log(`Monto original: $${datos.monto.toFixed(2)}`)
  console.log(`Porcentaje de propina: ${datos.porcentaje}%`)
  console.log(`Monto de propina: $${resultado.montoPropina.toFixed(2)}`)
  console.log(`Total a pagar: $${resultado.total.toFixed(2)}`)
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
}

//  Función para mostrar historial 
function mostrarHistorial() {
  // Condicional: solo mostrar si hay más de una cuenta
  if (historial.length > 1) {
    console.log("\n HISTORIAL DE CUENTAS:")
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    
    // Ciclo: recorrer historial
    for (let i = 0; i < historial.length; i++) {
      const cuenta = historial[i]
      console.log(`Cuenta ${i + 1}: $${cuenta.monto.toFixed(2)} | Propina ${cuenta.porcentaje}% | Total: $${cuenta.total.toFixed(2)}`)
    }
    
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
  }
}

//  Función principal 
function iniciar() {
  alert("¡Bienvenido a la Calculadora de Propinas! 💰")
  
  let continuar = true
  
  // Ciclo principal
  while (continuar) {
    // 1. Pedir datos
    const datos = pedirDatos()
    
    // 2. Calcular
    const resultado = calcular(datos.monto, datos.porcentaje)
    
    // 3. Mostrar resultado
    mostrarResultado(datos, resultado)
    
    // 4. Preguntar si desea continuar
    continuar = confirm("¿Desea calcular otra propina?")
  }
  
  // Mostrar historial al finalizar
  mostrarHistorial()
  
  alert("¡Gracias por usar la Calculadora de Propinas! 👋")
}

// Ejecutar simulador automáticamente 
iniciar()