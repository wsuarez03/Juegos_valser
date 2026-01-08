const emojis = ['🍎', '🎨', '🎵', '🎸', '⚽', '🎮', '🎭', '📚'];

let memoryState = {
    cartas: [],
    cartasVolteadas: [],
    cartasEmparejadas: 0,
    movimientos: 0,
    tiempoInicial: 0,
    tiempoActual: 0,
    jugando: false,
    timerInterval: null
};

function initMemory() {
    memoryState.cartas = [];
    memoryState.cartasVolteadas = [];
    memoryState.cartasEmparejadas = 0;
    memoryState.movimientos = 0;
    memoryState.tiempoInicial = Date.now();
    memoryState.jugando = true;
    
    // Crear pares de emojis
    const cartasDobles = [...emojis, ...emojis];
    memoryState.cartas = cartasDobles.sort(() => Math.random() - 0.5).map((emoji, index) => ({
        id: index,
        emoji: emoji,
        volteada: false,
        emparejada: false
    }));
    
    renderMemoryGrid();
    iniciarTimerMemory();
}

function renderMemoryGrid() {
    const grid = document.getElementById('memory-grid');
    grid.innerHTML = '';
    
    memoryState.cartas.forEach(carta => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        if (carta.volteada || carta.emparejada) {
            card.classList.add('flipped');
        }
        if (carta.emparejada) {
            card.classList.add('matched');
        }
        
        card.textContent = (carta.volteada || carta.emparejada) ? carta.emoji : '?';
        card.onclick = () => voltearCarta(carta.id);
        grid.appendChild(card);
    });
    
    document.getElementById('memory-moves').textContent = memoryState.movimientos;
}

function voltearCarta(id) {
    if (!memoryState.jugando) return;
    if (memoryState.cartasVolteadas.length >= 2) return;
    
    const carta = memoryState.cartas[id];
    if (carta.volteada || carta.emparejada) return;
    
    carta.volteada = true;
    memoryState.cartasVolteadas.push(id);
    
    renderMemoryGrid();
    
    if (memoryState.cartasVolteadas.length === 2) {
        memoryState.movimientos++;
        verificarParMemory();
    }
}

function verificarParMemory() {
    memoryState.jugando = false;
    const [id1, id2] = memoryState.cartasVolteadas;
    const carta1 = memoryState.cartas[id1];
    const carta2 = memoryState.cartas[id2];
    
    setTimeout(() => {
        if (carta1.emoji === carta2.emoji) {
            carta1.emparejada = true;
            carta2.emparejada = true;
            memoryState.cartasEmparejadas++;
            
            if (memoryState.cartasEmparejadas === emojis.length) {
                finalizarMemory();
                return;
            }
        } else {
            carta1.volteada = false;
            carta2.volteada = false;
        }
        
        memoryState.cartasVolteadas = [];
        memoryState.jugando = true;
        renderMemoryGrid();
    }, 800);
}

function iniciarTimerMemory() {
    clearInterval(memoryState.timerInterval);
    
    memoryState.timerInterval = setInterval(() => {
        memoryState.tiempoActual = Math.floor((Date.now() - memoryState.tiempoInicial) / 1000);
        document.getElementById('memory-timer').textContent = memoryState.tiempoActual + 's';
    }, 100);
}

function finalizarMemory() {
    clearInterval(memoryState.timerInterval);
    memoryState.jugando = false;
    
    document.getElementById('memory-game').style.display = 'none';
    document.getElementById('memory-end').classList.remove('hidden');
    document.getElementById('final-memory-moves').textContent = memoryState.movimientos;
    document.getElementById('final-memory-time').textContent = memoryState.tiempoActual + 's';
}
