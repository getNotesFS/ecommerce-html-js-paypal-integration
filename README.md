# Mobiliaria: tienda HTML con PayPal

Maqueta de una tienda de muebles con página de inicio y ficha de producto, hecha con HTML semántico, casi sin `div`, CSS y JavaScript sin frameworks. La ficha incluye un botón de pago con el SDK de JavaScript de PayPal.

| Inicio | Producto |
|---|---|
| ![Página de inicio](docs/inicio.jpg) | ![Ficha de producto](docs/producto.jpg) |

## Cómo verla

No hay que instalar ni compilar nada. Sirve la carpeta con cualquier servidor estático, por ejemplo:

```bash
npx serve .
```

## PayPal

El botón funciona sin configurar nada: usa `client-id=test`, el identificador de pruebas de PayPal, y no mueve dinero real.

Para usar tu propia aplicación de [PayPal Developer](https://developer.paypal.com/dashboard/), cambia el `client-id` en `product.html`:

```html
<script src="https://www.paypal.com/sdk/js?client-id=TU_CLIENT_ID&currency=EUR&disable-funding=sofort"></script>
```

El `client-id` es público. El *secret* no debe aparecer nunca en este código.

> Es una demo: el precio se calcula en el navegador y se podría manipular. En una tienda real, el pedido se crea y se cobra desde el servidor.

## Estructura

- `index.html`: inicio, con slider, categorías, ofertas y reseñas
- `product.html`: ficha de producto y pago
- `js/product-script.js`: galería, cantidad, totales y PayPal
- `css/`: estilos e iconos
