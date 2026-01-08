# 🎮 Pausa Activa - Juegos Rápidos

Aplicación de juegos para pausa activa en empresas. Diseñada para ser jugada en 2-5 minutos y mejorar la concentración y energía de los empleados.

## 🎯 Juegos Incluidos

### 1. 🧠 Trivia Rápida
- 30 segundos para responder preguntas
- Máximo 5 preguntas por partida
- Temas variados
- Sistema de puntuación

### 2. 🎴 Memoria
- Encuentra pares de emojis
- Mide tu mejor tiempo
- Cuenta movimientos realizados
- Dificultad: media

### 3. ⚡ Reflejos
- Haz clic en los cuadrados rojos
- 30 segundos de tiempo
- Dificultad aumenta con cada acierto
- Ideal para activar rápido

## 🚀 Instalación

### Opción 1: Abrir en navegador (Local)
```bash
# Abre directamente index.html en tu navegador
# O usa un servidor local:
python -m http.server 8000
# Luego abre: http://localhost:8000
```

### Opción 2: GitHub Pages (Recomendado)
1. Sube la carpeta a GitHub
2. Ve a Settings > Pages
3. Selecciona "Deploy from a branch" y elige main/master
4. Accede a: `https://tu-usuario.github.io/nombre-repo`

## 📱 Características

✅ **Responsive:** Funciona en desktop, tablet y móvil  
✅ **Sin dependencias:** Puro HTML5 + JavaScript vanilla  
✅ **Rápido:** Carga instantánea  
✅ **Offline:** Funciona sin internet  
✅ **GitHub Pages:** Despliega gratis  

## 🛠️ Estructura del Proyecto

```
juego/
├── index.html           # Página principal con menú
├── style.css            # Estilos responsivos
├── js/
│   ├── main.js         # Funciones de navegación
│   ├── trivia.js       # Lógica de trivia
│   ├── memory.js       # Lógica de memoria
│   └── reflejos.js     # Lógica de reflejos
├── data/
│   └── preguntas.json  # Base de datos (futuro)
├── FUTURAS_IDEAS.md    # Roadmap de nuevos juegos
└── README.md           # Este archivo
```

## 🎮 Cómo Jugar

1. **Abre index.html** en el navegador
2. **Elige un juego** del menú
3. **Sigue las instrucciones** en pantalla
4. **Intenta batir tu récord** 📊

## ⚙️ Personalización

### Cambiar preguntas de Trivia
Edita el array en `js/trivia.js`:
```javascript
const preguntas = [
    {
        pregunta: "Tu pregunta aquí",
        opciones: ["Opción 1", "Opción 2", "Opción 3", "Opción 4"],
        correcta: 0  // índice de la respuesta correcta
    },
    // ... más preguntas
];
```

### Cambiar emojis de Memoria
En `js/memory.js`:
```javascript
const emojis = ['🍎', '🎨', '🎵', /* ... */];
```

### Cambiar colores
Edita las variables CSS en `style.css`:
```css
:root {
    --primary: #6366f1;     /* Color principal */
    --secondary: #ec4899;   /* Color secundario */
    --success: #10b981;     /* Verde de éxito */
    /* ... */
}
```

## 📈 Ideas Futuras

Tenemos planeados 3 juegos robustos más:
- 🧱 **Tetris** - Bloques cayentes clásico
- 🎪 **Plataformer** - Saltos entre plataformas
- 🐉 **RPG Simple** - Aventura interactiva

Ver `FUTURAS_IDEAS.md` para más detalles.

## 🚀 Despliegue en GitHub Pages

### Paso 1: Crear repositorio
```bash
git init
git add .
git commit -m "Initial commit: Pausa Activa Juegos"
git branch -M main
git remote add origin https://github.com/tu-usuario/pausa-activa.git
git push -u origin main
```

### Paso 2: Habilitar GitHub Pages
1. Abre tu repositorio en GitHub
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: main (o master)
5. Folder: / (root)
6. Click "Save"

### Paso 3: Acceder
Tu sitio estará disponible en:
```
https://tu-usuario.github.io/pausa-activa
```

## 💡 Tips para Jugar

- **Trivia:** Lee bien, el tiempo es corto
- **Memoria:** Memoriza la posición de los emojis
- **Reflejos:** Mantén los ojos en el tablero, reacciona rápido

## 📝 Licencia

Libre para usar y modificar.

## 🤝 Contribuciones

¿Ideas nuevas? ¡Crea un issue o pull request!

---

**Versión:** 1.0.0  
**Última actualización:** Enero 2026  
**Estado:** ✅ Listo para producción
