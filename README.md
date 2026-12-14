# JG3D Cotizador

Aplicación interna para preparar presupuestos de modelado 3D de JG3D Works.

## Estado actual

La aplicación usa Supabase Auth para el acceso privado y una fila protegida por usuario para sincronizar clientes, presupuestos y configuración. `localStorage` funciona únicamente como caché del dispositivo durante la sesión.

## Funciones incluidas

- Clientes y presupuestos de prueba.
- Tarifas separadas de modelado y render.
- Contingencia por dificultad.
- Recargo por urgencia.
- Personalización y licencia comercial.
- Cálculo de comisiones de PayPal.
- Conversión manual de moneda.
- Pagos 100% o 50/50 según el importe.
- Estados del trabajo.
- Vista imprimible para guardar como PDF.
- Mensaje de WhatsApp en español, inglés o portugués.
- Acceso con correo y contraseña.
- Sincronización privada con Supabase y Row Level Security.

## Configuración inicial de Supabase

1. Ejecutar `supabase/schema.sql` desde **SQL Editor**.
2. Crear el usuario propietario desde **Authentication > Users > Add user**.
3. Desactivar el registro público de usuarios desde la configuración de autenticación.
4. Mantener únicamente la URL y la clave pública en `supabase-config.js`. Nunca usar allí una clave secreta o `service_role`.

## Próxima etapa

- Integración de OpenAI mediante una función segura.
- La conversión automática de monedas ya está implementada, con ajuste manual.

## Pedidos de archivos STL

La sección **Pedidos de archivos** prepara presupuestos para archivos existentes, separados de los trabajos de modelado:

- Buscar productos por nombre, ECU o vehículo en el catálogo público JG3D, o agregarlos manualmente. Se puede editar el precio USD de cada archivo para ese pedido. Cada fila es un archivo o pack; máximo 30 filas.
- La búsqueda de pedidos combina palabras en cualquier orden, ignora tildes y reconoce referencias como `FT 450`, `Nano Pro`, `WB-02` y `52 mm`. Usa el vocabulario ES/PT/EN verificado del catálogo web, junto con categorías y traducciones de términos de pieza. Ejemplos: `painel gol g2 injepro`, `nano pro e36`, `difusor audi 52 mm` o `conector 44 pines`. Se puede pegar una URL de Cults o un slug exacto. No se aproximan números de modelo ni se confunden Gol y Golf.
- Los resultados priorizan coincidencias literales, indican cuántos productos se encontraron y permiten ver más de los 12 iniciales. Limpiar y los ejemplos de búsqueda no guardan el pedido; Enter dentro del buscador tampoco lo envía. Los productos agregados quedan deshabilitados y conservan sus precios.
- `orders-search.js` mantiene una copia del vocabulario confirmado de `jg3dworks/catalog/catalog.js` y añade traducciones por nombre/categoría para nuevas publicaciones. Es solo un índice de búsqueda: no modifica compatibilidades, títulos, precios ni pedidos guardados. `orders-catalog.json` incluye la copia de respaldo de los 140 productos al 14/12/2026 para poder buscarlos si la consulta al catálogo no está disponible.
- Se consulta `jg3dworks/main/catalog/data.js` como JSON, sin ejecutar el contenido remoto. Si no se puede actualizar, se muestra la fecha de la copia incluida en `orders-catalog.json`. Los precios son referencias del catálogo: no una consulta en tiempo real a Cults.
- Activar marca del cliente agrega 20% a todos los archivos. Después se resta el descuento fijo en USD. El total debe ser positivo.
- Para PayPal se calcula el bruto necesario para cubrir el neto acordado usando la comisión configurada y redondeo hacia arriba al centavo. La comisión vigente en la aplicación se conserva en cada pedido.
- El descuento ingresado es interno y reduce el neto deseado. El panel separa ese cálculo del resumen para el cliente. PDF y WhatsApp mantienen cada precio de archivo y la personalización; muestran como descuento del paquete únicamente la diferencia positiva entre ese subtotal y el total final con tasas incluidas. Ejemplo: archivos USD 103, descuento interno USD 15 y comisión configurada de 5,4% + USD 0,30 dan un neto deseado de USD 88, un ahorro visible de USD 9,65 y un total final de USD 93,35. El neto y el subtotal intermedio no aparecen en el documento ni en el mensaje.
- Si la reducción interna no alcanza a cubrir las tasas, se muestra un ajuste por medio de pago para que la suma coincida, sin prometer un ahorro inexistente. Con transferencia se conserva el descuento completo. Los cálculos de cobro, pedidos guardados, recibos e ingresos no se modifican; los recibos de pedidos también usan el desglose visible al cliente.
- Elegir uso personal o venta de piezas impresas. PDF y texto WhatsApp ES/EN/PT incluyen archivo/precio, personalización, descuento, total y condición de 100% anticipado. El código de impresión pagina los pedidos extensos.
- **Revisar cobro** abre fecha, medio, moneda, tipo de cambio, bruto y comisión editables. Una casilla confirma la revisión; cerrar no guarda ni suma ingresos. El importe debe coincidir con el total completo. Para cobros en otra moneda se usa el cambio acordado, sin inferirlo automáticamente de un pago parcial.
- El estado pagado se deriva del recibo válido. **Marcar entregado** solo se habilita tras el cobro y no crea otro ingreso. Si se anula el recibo, vuelve a quedar pendiente; el reemplazo requiere una nueva confirmación.

### Persistencia y compatibilidad

No requiere migraciones. Los pedidos se guardan con `kind: "file_order"` dentro del JSON `workspaces.quotes`; la aplicación los separa de los presupuestos de modelado al cargar y los combina al guardar. Conserva las políticas existentes por usuario. Evitar usar una pestaña con una versión anterior de la app mientras se editan pedidos: esa versión no conoce el nuevo tipo.

El recibo usa `source_quote_id` para vincular el pedido y guarda su copia inmutable desglosada en `exchange_info.fileOrder`. Un concepto agregado concilia el bruto con el esquema de recibos existente, que no admite conceptos negativos; el PDF muestra el desglose original. El balance sigue tomando únicamente recibos válidos y no agrega otra fuente de ingresos.

`orders-payment.js` usa un UUID determinista por propietario, pedido e historial de anulaciones. Reintentos, respuestas perdidas e intentos simultáneos no emiten dos recibos para el mismo cobro, incluso si cambia el medio de pago.

### Verificación del módulo de pedidos

Ejecutar con Node: `node --test tests/orders.test.cjs tests/orders-payment.test.cjs tests/orders-search.test.cjs`.
Las pruebas cubren cálculo, redondeo, conciliación del descuento visible en ES/EN/PT, privacidad del neto en documentos y mensajes, escape de texto, pagos parciales, reintentos, concurrencia, anulación y cambios de sesión.

Se comprobó el formato de inserción contra Supabase usando el rol autenticado dentro de una transacción revertida. Se confirmó después que no quedó el registro de prueba.

`tests/orders-browser.cjs` contiene el recorrido con transporte Supabase simulado para ejecutar con Playwright y Chromium instalados, sirviendo esta carpeta en `http://127.0.0.1:8765`. No accede a producción. Se puede indicar el ejecutable con `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. El recorrido comprueba edición, vista previa, impresión A4, WhatsApp, conversión, pagos y disposición móvil; incluye el caso de USD 103 / descuento interno USD 15 / total final USD 93,35. Los datos y cobros de estas pruebas son ficticios.

## Publicación

El sitio es estático y no requiere compilación. GitHub Pages debe publicar desde la raíz de la rama `main`.

## Recibos e ingresos por ventas directas

El módulo **Recibos e ingresos** registra pagos externos a Cults. Permite crear un recibo desde el módulo, desde un cliente o desde un presupuesto. Los datos copiados se revisan antes de confirmar el pago; una seña o saldo debe cargarse con su importe y concepto reales.

- Precios por concepto en USD, cantidad, formato, versión, descripción y enlace HTTP(S) de entrega. No se suben STL.
- Moneda del pago USD/BRL/ARS, bruto, comisión real y neto. La comisión se ingresa en la misma moneda del cobro; el neto y las comisiones nunca aparecen en el PDF ni en WhatsApp.
- El cambio y su origen se conservan con la venta. Para pagos antiguos se ingresa el cambio real; la consulta actual usa las mismas fuentes del cotizador (dólar blue venta y USD/BRL de referencia).
- PDF y mensaje ES/EN/PT según el cliente, con posibilidad de elegir idioma al emitir. El PDF incluye identidad JG3D, bandera argentina y enlaces. Los documentos extensos se distribuyen en hojas A4 legibles.
- Estados pagado, enviado y anulado. Enviado es una marca manual, no un envío automático. La anulación exige un motivo y excluye el recibo de los ingresos.
- Filtro interactivo por año, cliente, estado, medio, moneda y origen; agrupaciones por año, mes, país, cliente, medio o moneda. La fecha completa se conserva en cada recibo.
- Al cambiar un presupuesto a **Entregado**, se crea automáticamente un recibo/ingreso vinculado al cliente y al presupuesto. Usa el total cobrado guardado en el presupuesto y una referencia idempotente para no duplicarlo si el estado se vuelve a cambiar.

### Base de datos

La migración `supabase/migrations/20260914211032_jg3d_private_receipts.sql` agrega `public.receipts` con RLS por propietario y un contador privado por usuario/año de emisión (zona Argentina). No altera `workspaces`. Los recibos se guardan directamente en Supabase, sin caché local de pagos. El UUID de cada borrador evita duplicar el registro al reintentar después de perder una respuesta. Una referencia de operación no vacía es única por usuario y medio para recibos no anulados.

Solo se permite actualizar estado y motivo; los importes y el cliente guardado son inmutables tras emitir. No hay borrado de recibos desde la aplicación. El contador es accesible exclusivamente por un trigger en un esquema privado que verifica `auth.uid()`; la ausencia de políticas para acceso directo al contador es intencional.

### Verificación

Se probaron cálculos, tres idiomas y monedas, alta de cliente, estados, historial, PDF y regresión de presupuestos con datos ficticios. En Supabase se verificaron permisos, aislamiento por usuario, numeración, edición restringida y anulación dentro de transacciones revertidas. No se agregaron pagos de prueba permanentes.


