# 🎮 Ideas de Juegos Robustos (Para Después)

## 1. 🧱 Tetris / Bloques
**Descripción:** Clásico Tetris con niveles progresivos

### Features:
- Diferentes tipos de piezas (I, O, T, S, Z, J, L)
- Niveles con dificultad aumentada
- Sistema de puntuación por líneas eliminadas
- Sonidos y efectos visuales
- Leaderboard local (localStorage)
- Multijugador local (dos pantallas)

### Mecánica:
- Caen piezas aleatoriamente
- El jugador rota y posiciona
- Completa líneas = puntos
- Fin del juego cuando alcanza la cima

### Stack Recomendado:
- React + Vite
- Canvas para gráficos
- TypeScript para seguridad de tipos
- localStorage para datos persistentes

### Estimado: 4-5 horas

---

## 2. 🎪 Plataformer (Saltos y Obstáculos)
**Descripción:** Juego de saltos entre plataformas evitando enemigos

### Features:
- Personaje controlable (izquierda/derecha/saltar)
- Múltiples niveles con dificultad creciente
- Enemigos AI que patrullan
- Power-ups (escudo, velocidad, salto alto)
- Física de gravedad realista
- Animaciones suaves
- Checkpoint por nivel

### Mecánica:
- Salta entre plataformas móviles
- Evita caer o tocar enemigos
- Recoge monedas/items
- Llega a la meta para siguiente nivel

### Stack Recomendado:
- Phaser 3 (motor específico para 2D)
- Vite como bundler
- Sistema de inputs para teclado/touch

### Estimado: 5-6 horas

---

## 3. 🐉 RPG Simple (Aventura Interactiva)
**Descripción:** RPG minimalista con exploración, diálogos y minigames

### Features:
- Mapa explorable (múltiples áreas)
- Sistema de inventario
- Diálogos con NPCs
- Batallas de turnos simples
- Minigames integrados (las 3 opciones anteriores)
- Sistema de XP y niveles
- Items/armas/equipamiento
- Guardado de progreso (localStorage)
- Bosses finales

### Mecánica:
- Camina por un mapa 2D
- Habla con NPCs
- Recoge items
- Lucha contra enemigos
- Acciona desafíos especiales
- Progresa la historia

### Stack Recomendado:
- Next.js (para escalabilidad futura)
- Canvas + pixi.js para gráficos
- Sistema de estados con Redux/Zustand
- API mock para diálogos y datos

### Estimado: 6-8 horas

---

## 📋 Consideraciones Generales

- **Todas usan HTML5 Canvas/WebGL** para mejor rendimiento en móvil
- **Responsive design** automático
- **GitHub Pages** compatible (sin servidor)
- **PWA-ready** para descargar como app
- **Sin dependencias externas críticas** (excepto framework)

## 🚀 Prioridad Recomendada:
1. **Tetris** - Más accesible, menos assets necesarios
2. **Plataformer** - Más dinámico, buen balance
3. **RPG** - Más complejo, pero muy escalable

---

**Nota:** Cuando decidas hacer alguno, avísame y lo implementamos paso a paso.
