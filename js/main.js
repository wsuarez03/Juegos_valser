// Funciones de navegación
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function backToMenu() {
    showScreen('menu');
}

function startTrivia() {
    showScreen('trivia-screen');
    initTrivia();
}

function startMemory() {
    showScreen('memory-screen');
    initMemory();
}

function startReflejos() {
    showScreen('reflejos-screen');
    initReflejos();
}
