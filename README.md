# 🛒 Tienda Variedades

Este proyecto es una aplicación **E-commerce** desarrollada en **React**, que permite a los usuarios explorar productos, filtrarlos por categorías, visualizar sus detalles, agregarlos al carrito y finalizar la compra.  
Toda la información de productos y órdenes se gestiona mediante **Firebase Firestore**.

---

## 🚀 Funcionalidades principales

- **Visualización general de productos** en la página de inicio.  
- **Filtrado de productos por categoría** desde la barra de navegación.  
- **Detalle individual de cada producto**, con descripción, precio y opción de agregar al carrito.  
- **Gestión del carrito de compras**, con cálculo de totales.  
- **Finalización de la compra**, generando una orden que se almacena en **Firestore**.  
- **Persistencia de datos** entre sesiones mediante la base de datos en la nube.

---

## 🧱 Tecnologías utilizadas

| Dependencia | Versión | Descripción | Documentación |
|--------------|----------|--------------|----------------|
| **React** | ^19.1.1 | Librería principal para construir la interfaz de usuario. | [React Docs](https://react.dev) |
| **React DOM** | ^19.1.1 | Renderizado de componentes React en el DOM. | [React DOM Docs](https://react.dev/reference/react-dom) |
| **React Router** | ^7.9.1 | Manejo de rutas y navegación entre vistas. | [React Router Docs](https://reactrouter.com/en/main) |
| **Bootstrap** | ^5.3.8 | Framework CSS para diseño y estilos responsivos. | [Bootstrap Docs](https://getbootstrap.com/docs/5.3/getting-started/introduction/) |
| **React Bootstrap** | ^2.10.10 | Componentes de Bootstrap adaptados para React. | [React Bootstrap Docs](https://react-bootstrap.netlify.app/docs/getting-started/introduction) |
| **Firebase** | ^12.3.0 | Backend para la gestión de base de datos (Firestore) y almacenamiento de órdenes. | [Firebase Docs](https://firebase.google.com/docs) |
| **React Hot Toast** | ^2.6.0 | Librería para mostrar notificaciones y alertas interactivas en la interfaz. | [React Hot Toast Docs](https://react-hot-toast.com/docs) |

---

## 🗂️ Estructura del proyecto

```
Tienda_Variedades/
├── public/
│ ├── fonts/
│ │ ├── Berlin Sans FB Demi Bold.ttf
│ │ ├── Century Gothic Regular.ttf
│ │ └── ITC Eras Medium.otf
│ └── images/
│ ├── carrito-de-compras.png
│ └── tienda.ico
├── src/
│ ├── assets/
│ │ └── react.svg
│ ├── components/
│ │ ├── CartContainer.jsx
│ │ ├── CartWidget.jsx
│ │ ├── Checkout.jsx
│ │ ├── Counter.jsx
│ │ ├── Item.jsx
│ │ ├── ItemDetail.jsx
│ │ ├── ItemDetailContainer.jsx
│ │ ├── ItemList.jsx
│ │ ├── ItemListContainer.jsx
│ │ ├── NavBar.jsx
│ │ └── NavBarContainer.jsx
│ ├── context/
│ │ ├── CartContext.js
│ │ └── CartProvider.jsx
│ ├── firebase/
│ │ ├── config.js
│ │ └── db.js
│ ├── hoc/
│ │ └── WithLoading.jsx
│ ├── App.css
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

---

## 👨‍💻 Autor

- Desarrollado por Sebastian Navales Parra
- 📧 Contacto: sebastian.navalesp@gmail.com
- 🌐 Portafolio: [Repositorio GitHub](https://github.com/sebastianavales)