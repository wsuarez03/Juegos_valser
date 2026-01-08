let reflejosState = {
    puntuacion: 0,
    tiempoRestante: 30,
    tiempoInicial: 0,
    jugando: false,
    timerInterval: null,
    btnActivo: null,
    dificultad: 1
};

function initReflejos() {
    reflejosState.puntuacion = 0;
    reflejosState.tiempoRestante = 30;
    reflejosState.tiempoInicial = Date.now();
    reflejosState.jugando = true;
    reflejosState.dificultad = 1;
    
    document.getElementById('reflejos-game').style.display = 'block';
    document.getElementById('reflejos-end').classList.add('hidden');
    
    crearBotonesReflejos();
    iniciarTimerReflejos();
    activarBotonAleatorio();
}

function crearBotonesReflejos() {
    const grid = document.getElementById('reflejos-grid');
    grid.innerHTML = '';
    
    for (let i = 0; i < 6; i++) {
        const btn = document.createElement('button');
        btn.className = 'reflejos-btn';
        btn.textContent = '🎯';
        btn.onclick = () => clickBoton(i);
        grid.appendChild(btn);
    }
}

function activarBotonAleatorio() {
    if (!reflejosState.jugando) return;
    
    const botones = document.querySelectorAll('.reflejos-btn');
    const btnAleatorio = Math.floor(Math.random() * botones.length);
    
    if (reflejosState.btnActivo !== null) {
        botones[reflejosState.btnActivo].classList.remove('active');
    }
    
    botones[btnAleatorio].classList.add('active');
    reflejosState.btnActivo = btnAleatorio;
    
    // Aumentar dificultad con el tiempo
    let delay = Math.max(300, 1000 - reflejosState.dificultad * 50);
    
    setTimeout(() => {
        activarBotonAleatorio();
    }, delay);
}

function clickBoton(index) {
    if (!reflejosState.jugando) return;
    
    if (index === reflejosState.btnActivo) {
        reflejosState.puntuacion++;
        document.getElementById('reflejos-score').textContent = reflejosState.puntuacion;
        document.getElementById('combo').textContent = '✅ ¡Correcto! ' + reflejosState.puntuacion;
        document.getElementById('combo').style.color = '#10b981';
        
        const botones = document.querySelectorAll('.reflejos-btn');
        botones[reflejosState.btnActivo].classList.remove('active');
        reflejosState.btnActivo = null;
        
        reflejosState.dificultad = Math.min(10, reflejosState.dificultad + 0.5);
    } else {
        document.getElementById('combo').textContent = '❌ ¡Fallaste!';
        document.getElementById('combo').style.color = '#ef4444';
    }
}

function iniciarTimerReflejos() {
    clearInterval(reflejosState.timerInterval);
    
    reflejosState.timerInterval = setInterval(() => {
        reflejosState.tiempoRestante--;
        document.getElementById('reflejos-timer').textContent = reflejosState.tiempoRestante + 's';
        
        if (reflejosState.tiempoRestante <= 0) {
            finalizarReflejos();
        }
    }, 1000);
}

function finalizarReflejos() {
    clearInterval(reflejosState.timerInterval);
    reflejosState.jugando = false;
    
    const botones = document.querySelectorAll('.reflejos-btn');
    botones.forEach(btn => btn.disabled = true);
    
    document.getElementById('reflejos-game').style.display = 'none';
    document.getElementById('reflejos-end').classList.remove('hidden');
    document.getElementById('final-reflejos-score').textContent = reflejosState.puntuacion;
}
