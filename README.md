# StyleShop — E-commerce Frontend

Proyecto de tienda online desarrollado con Angular 21, Bootstrap 5 y CSS personalizado.

---

## Tecnologías

- Angular CLI 21
- Bootstrap 5.3.3 (CDN)
- Jasmine + Karma (testing)

---

## Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repo>
cd styleshop
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Instalar Jasmine para testing

```bash
npm install --save-dev jasmine-core @types/jasmine
```

### 4. Levantar el servidor de desarrollo

```bash
ng serve
```

Abrí el navegador en `http://localhost:4200`.

---

## Estructura del proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/         ← navegación principal con contador del carrito
│   │   └── footer/         ← footer con links y copyright dinámico
│   ├── pages/
│   │   ├── home/           ← landing para implementar hero y listado de productos
│   │   ├── shop/           ← catálogo de productos en grid responsive
│   │   ├── product-detail/ ← vista individual del producto
│   │   ├── cart/           ← carrito de compras
│   │   ├── checkout/       ← formulario básico con validaciones
│   │   └── login/          ← pantalla de login 
│   ├── services/
│   │   ├── product.ts      ← datos mockeados de productos + interface Product
│   │   └── cart.ts         ← estado del carrito con signals
│   ├── app.routes.ts       ← configuración de rutas
│   ├── app.component.html  ← layout principal (navbar + router-outlet + footer)
│   └── app.config.ts
└── styles.css              ← design kit global (variables CSS)
```

---

## Rutas disponibles

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | HomeComponent | Página principal |
| `/shop` | ShopComponent | Catálogo de productos |
| `/product/:id` | ProductDetailComponent | Detalle de producto |
| `/cart` | CartComponent | Carrito de compras |
| `/checkout` | CheckoutComponent | Formulario de pago |
| `/login` | LoginComponent | Login (UI) |

---

## Design Kit

Las variables CSS del proyecto están definidas en `src/styles.css`:

```css
:root {
  --primary: #ff4d6d;
  --primary-hover: #e63956;
  --secondary: #fff0f3;
  --background: #ffffff;
  --text: #1a1a1a;
  --text-light: #6c757d;
  --success: #38b000;
  --danger: #d90429;
}
```

Usalas siempre con `var(--nombre)` en lugar de hardcodear los valores de color.

---

## Bootstrap

Se integra vía CDN en `index.html`. El CSS va en el `<head>` y el JS antes de cerrar el `</body>`:

```html
<!-- head -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />

<!-- antes de </body> -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

El archivo `styles.css` siempre va **después** del link de Bootstrap para poder sobreescribir sus estilos.

---

## Servicios

### ProductService (`services/product.ts`)

Maneja el listado de productos mockeados.

```typescript
getAll(): Product[]          // devuelve todos los productos
getById(id: number): Product // devuelve un producto por id
```

### Cart (`services/cart.ts`)

Maneja el estado del carrito usando **signals** de Angular.

```typescript
cartItems   // signal de solo lectura con los items
total       // computed: precio total
itemCount   // computed: cantidad de items

add(product)         // agrega un producto (o incrementa cantidad)
remove(productId)    // elimina un producto
clear()              // vacía el carrito
```

---

## Testing

Correr los tests unitarios:

```bash
ng test
```

Configuración en `tsconfig.spec.json` usando Jasmine. Cada componente y servicio tiene su archivo `.spec.ts` con al menos el test `should create`.

---

## Notas importantes

- El CSS **nunca** va inline. Todo estilo va en `styles.css` o en el `.css` de cada componente.
- Los componentes son **standalone** (no usan NgModules).
- El control flow usa la **nueva sintaxis de Angular 17+**: `@if`, `@for` en lugar de `*ngIf`, `*ngFor`.
- El checkout limpia el carrito y redirige al home al confirmar la compra. La integración con el backend (ARCA) se implementará en clases posteriores.
