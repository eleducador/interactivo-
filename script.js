const questions = [
    {
        question: "¿Qué sistema operativo desarrollado por Microsoft es conocido por su interfaz de 'ventanas' y es el más utilizado en computadoras personales?",
        options: ["macOS", "Linux", "Windows", "MS-DOS"],
        answer: 2, // Índice de "Windows"
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" // Escritorio con computadora
    },
    {
        question: "¿Cuál de los siguientes sistemas operativos es exclusivo para las computadoras fabricadas por Apple?",
        options: ["Windows", "macOS", "Linux", "Ubuntu"],
        answer: 1, // Índice de "macOS"
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" // Laptop moderna genérica
    },
    {
        question: "¿Qué sistema operativo es famoso por ser de código abierto (Open Source) y estar representado por un pingüino llamado Tux?",
        options: ["Linux", "Windows", "macOS", "Android"],
        answer: 0, // Índice de "Linux"
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" // Código en pantalla (Open source)
    }
];

// Variables de estado
let currentQuestionIndex = 0;
let score = 0;

// Elementos del DOM
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const questionImage = document.getElementById('question-image');
const optionsContainer = document.getElementById('options-container');
const questionTracker = document.getElementById('question-tracker');

const scoreDisplay = document.getElementById('score');
const feedbackMessage = document.getElementById('feedback-message');
const bgMusic = document.getElementById('bg-music');

// Event Listeners
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', restartGame);

function startGame() {
    // Iniciar la música de fondo (se permite porque el usuario hizo clic)
    bgMusic.volume = 0.3; // Volumen moderado para no opacar el juego
    bgMusic.play().catch(e => console.log("Audio bloqueado:", e));

    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    questionScreen.classList.add('active');
    showQuestion();
}

function showQuestion() {
    // Reset estado
    optionsContainer.innerHTML = '';
    
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    questionTracker.textContent = `Pregunta ${currentQuestionIndex + 1}/${questions.length}`;

    // Mostrar imagen si existe
    if (currentQuestion.image) {
        questionImage.src = currentQuestion.image;
        questionImage.style.display = 'block';
    } else {
        questionImage.style.display = 'none';
    }

    // Crear botones de opciones
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, selectedButton) {
    const currentQuestion = questions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    // Deshabilitar botones
    allButtons.forEach(btn => btn.disabled = true);

    // Verificar respuesta
    if (selectedIndex === correctIndex) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('wrong');
        // Resaltar la respuesta correcta
        allButtons[correctIndex].classList.add('correct');
    }

    // Esperar un momento y pasar a la siguiente
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500); // 1.5 segundos de retraso
}

function showResults() {
    questionScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    scoreDisplay.textContent = `${score}/${questions.length}`;
    
    // Mensaje personalizado
    if (score === questions.length) {
        feedbackMessage.textContent = "¡Excelente! Eres un experto en Sistemas Operativos. 🏆";
        feedbackMessage.style.color = "var(--primary-yellow)";
    } else if (score > 0) {
        feedbackMessage.textContent = "¡Buen trabajo! Pero aún puedes aprender más. 📚";
        feedbackMessage.style.color = "var(--text-light)";
    } else {
        feedbackMessage.textContent = "Sigue estudiando. ¡La próxima vez lo harás mejor! 💻";
        feedbackMessage.style.color = "var(--primary-red)";
    }
}
