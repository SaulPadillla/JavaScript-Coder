# Simulador de Propinas 

Proyecto Final del curso de JavaScript en CoderHouse.

Una aplicación web interactiva que permite calcular propinas de forma rápida y precisa, adaptada al tipo de servicio recibido y con la posibilidad de dividir la cuenta entre varios comensales.

---

## ¿De qué se trata?

Muchas veces en un restaurante, bar o hotel surge la pregunta: **¿cuánto dejo de propina?** Este simulador resuelve ese problema en segundos.

El usuario elige el tipo de servicio, ingresa el monto de la cuenta y la cantidad de comensales, y la app calcula automáticamente la propina sugerida, el total a pagar y lo que le corresponde a cada persona. Además guarda un historial de los últimos cálculos para no perder el registro.

---

## Funcionalidades

- Selección de tipo de servicio con porcentaje sugerido automático
- Cálculo de propina, total y división por comensal
- Historial de los últimos 5 cálculos (persistido en localStorage)
- Notificaciones y alertas con SweetAlert2
- Carga de datos desde archivo JSON externo via fetch
- Diseño responsivo con imagen de fondo

---

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la app |
| CSS3 | Estilos y diseño responsivo |
| JavaScript (ES6+) | Lógica completa de la aplicación |
| [SweetAlert2](https://sweetalert2.github.io/) | Modales y notificaciones |
| localStorage | Persistencia del historial |
| Fetch API | Carga asíncrona del JSON de servicios |

### ¿Por qué SweetAlert2?
Reemplaza los `alert()` y `confirm()` nativos del navegador con modales estilizados y personalizables. Mejora notablemente la experiencia del usuario sin agregar complejidad al código.

## ¿En qué rubros se puede aplicar?

Este simulador no es exclusivo de restaurantes. La lógica es fácilmente adaptable a cualquier rubro donde se maneje propina o comisión sobre un servicio:

- **Gastronomía** — restaurantes, bares, cafeterías, delivery
- **Hotelería** — servicio de habitación, conserjería, botones
- **Turismo** — guías turísticos, choferes, excursiones
- **Salud y bienestar** — peluquerías, spas, centros de estética
- **Eventos** — catering, DJ, fotografía de eventos
- **Transporte** — taxis, remises, servicios de traslado

---

## Escalabilidad a futuro

El proyecto está pensado para crecer. Algunas ideas de mejora:

**Corto plazo**
- Agregar más tipos de servicio desde el JSON sin tocar el JS
- Permitir editar o eliminar entradas del historial
- Exportar el historial como PDF o CSV

**Mediano plazo**
- Soporte multi-moneda con conversión en tiempo real (API de cambio)
- Modo oscuro / claro con toggle
- PWA (Progressive Web App) para usarla desde el celular sin internet

**Largo plazo**
- Backend con base de datos para historial persistente entre dispositivos
- Sistema de usuarios con login
- Panel de estadísticas: promedio de propinas, servicio más usado, gasto mensual
- Integración con sistemas de punto de venta (POS) de restaurantes

---

## Autor

**Saul Padilla**  
Proyecto Final — JavaScript Flex · CoderHouse  
© Todos los derechos reservados — SP · Saul Padilla