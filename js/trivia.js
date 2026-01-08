const preguntas = [
    {
        pregunta: "¿Cuál es la capital de Colombia?",
        opciones: ["Medellín", "Bogotá", "Cali", "Barranquilla"],
        correcta: 1
    },
    {
        pregunta: "¿Cuántos minutos tiene una hora?",
        opciones: ["50", "60", "70", "80"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es el planeta más grande del sistema solar?",
        opciones: ["Marte", "Saturno", "Júpiter", "Neptuno"],
        correcta: 2
    },
    {
        pregunta: "¿En qué año terminó la Segunda Guerra Mundial?",
        opciones: ["1943", "1944", "1945", "1946"],
        correcta: 2
    },
    {
        pregunta: "¿Cuál es el océano más grande?",
        opciones: ["Atlántico", "Índico", "Pacífico", "Ártico"],
        correcta: 2
    },
    {
        pregunta: "¿Cuántos continentes hay?",
        opciones: ["5", "6", "7", "8"],
        correcta: 2
    },
    {
        pregunta: "¿Cuál es el animal más rápido?",
        opciones: ["Leche de guepardo", "Halcón peregrino", "Antílope", "Gamuza"],
        correcta: 1
    },
    {
        pregunta: "¿De qué color es la sangre de los pulpos?",
        opciones: ["Roja", "Azul", "Verde", "Púrpura"],
        correcta: 1
    },
    {
        pregunta: "¿Cuántas cuerdas tiene una guitarra clásica?",
        opciones: ["4", "5", "6", "7"],
        correcta: 2
    },
    {
        pregunta: "¿Cuál es la montaña más alta del mundo?",
        opciones: ["K2", "Everest", "Kangchenjunga", "Lhotse"],
        correcta: 1
    }
];

let triviaState = {
    puntuacion: 0,
    preguntaActual: 0,
    tiempoRestante: 30,
    jugando: false,
    timerInterval: null,
    preguntasAleatorias: []
};

function initTrivia() {
    triviaState.puntuacion = 0;
    triviaState.preguntaActual = 0;
    triviaState.tiempoRestante = 30;
    triviaState.jugando = true;
    
    // Aleatorizar preguntas
    triviaState.preguntasAleatorias = [...preguntas].sort(() => Math.random() - 0.5);
    
    document.getElementById('trivia-game').style.display = 'block';
    document.getElementById('trivia-end').classList.add('hidden');
    
    mostrarPregunta();
    iniciarTimerTrivia();
}

function mostrarPregunta() {
    if (triviaState.preguntaActual >= 5 || triviaState.tiempoRestante <= 0) {
        finalizarTrivia();
        return;
    }

    const pregunta = triviaState.preguntasAleatorias[triviaState.preguntaActual];
    
    document.getElementById('question').textContent = pregunta.pregunta;
    document.getElementById('trivia-score').textContent = triviaState.puntuacion;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    pregunta.opciones.forEach((opcion, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = opcion;
        button.onclick = () => seleccionarOpcion(index, pregunta.correcta);
        optionsDiv.appendChild(button);
    });
}

function seleccionarOpcion(index, correcta) {
    if (!triviaState.jugando) return;
    
    triviaState.jugando = false;
    const options = document.querySelectorAll('.option');
    
    options[index].classList.add(index === correcta ? 'correct' : 'incorrect');
    options[correcta].classList.add('correct');
    
    if (index === correcta) {
        triviaState.puntuacion += 10;
    }
    
    options.forEach(opt => opt.disabled = true);
    
    setTimeout(() => {
        triviaState.preguntaActual++;
        triviaState.jugando = true;
        mostrarPregunta();
    }, 1500);
}

function iniciarTimerTrivia() {
    clearInterval(triviaState.timerInterval);
    
    triviaState.timerInterval = setInterval(() => {
        triviaState.tiempoRestante--;
        document.getElementById('trivia-timer').textContent = triviaState.tiempoRestante + 's';
        
        if (triviaState.tiempoRestante <= 0) {
            finalizarTrivia();
        }
    }, 1000);
}

function finalizarTrivia() {
    clearInterval(triviaState.timerInterval);
    triviaState.jugando = false;
    
    document.getElementById('trivia-game').style.display = 'none';
    document.getElementById('trivia-end').classList.remove('hidden');
    document.getElementById('final-trivia-score').textContent = triviaState.puntuacion;
}
