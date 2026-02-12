// ============================================
// CONFIGURACIÓN
// ============================================

// MODO DESARROLLO (Cambiar a false para desactivar)
const DEV_MODE = false;

// Configuración de niveles (intercalados)
const levels = [
    // Intercalado: Corte de pelo y Te toca a ti
    { id: 1, name: "Desafío 1", code: "PELO1", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Vale corte de pelo 1.png", backgroundImage: "fondos/De niveles/desktop-wallpaper-highstorm-hitting-shattered-plains-mood-art-stormlight-archive-the-way-of-kings-fantasy-landscape.jpg" },
    { id: 2, name: "Desafío 2", code: "TOCA1", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Te toca a ti  1.png", backgroundImage: "fondos/De niveles/desktop-wallpaper-brandon-sanderson-stormlight-archives.jpg" },
    { id: 3, name: "Desafío 3", code: "PELO2", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Vale corte de pelo 2.png", backgroundImage: "fondos/De niveles/maxresdefault.jpg" },
    { id: 4, name: "Desafío 4", code: "TOCA2", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Te toca a ti  2.png", backgroundImage: "fondos/De niveles/WoK-wallpaper-2560x1600.jpg" },
    { id: 5, name: "Desafío 5", code: "PELO3", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Vale corte de pelo 3.png", backgroundImage: "fondos/De niveles/cA89w44.jpg" },
    { id: 6, name: "Desafío 6", code: "TOCA3", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Te toca a ti  3.png", backgroundImage: "fondos/De niveles/pngtree-stormy-sky-with-tornado-over-landscape-sky-darkness-clouds-photo-image_13298604.jpg" },
    { id: 7, name: "Desafío 7", code: "PELO4", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Vale corte de pelo 4.png", backgroundImage: "fondos/De niveles/desktop-wallpaper-oathbringer-stormlight-archive.jpg" },
    { id: 8, name: "Desafío 8", code: "TOCA4", discount: "Vale sencillo", questions: 5, valeImage: "Vales/Te toca a ti  4.png", backgroundImage: "fondos/De niveles/brandon-sanderson-stormlight-archives-wallpaper-preview.jpg" },
    // Sushi (10 preguntas)
    { id: 9, name: "Desafío 9", code: "SUSHI", discount: "Vale ñam ñam", questions: 10, valeImage: "Vales/Sushi.png", backgroundImage: "fondos/De niveles/59632f2bc8bea6b3658c549fdf4b57aa.jpg" },
    // Libro (15 preguntas)
    { id: 10, name: "Desafío 10", code: "LIBRO", discount: "Vale lector", questions: 15, valeImage: "Vales/libro.png", backgroundImage: "fondos/De niveles/pngtree-glowing-spiral-sandstorms-reshape-the-desert-landscape-image_16732627.jpg" }
];

// ============================================
// ESTADO DEL JUEGO
// ============================================

let gameState = {
    // Modo normal
    unlockedLevels: [],
    usedQuestions: [],
    currentLevel: null,

    // Modo infinito
    infiniteMode: false,
    infiniteScore: 0,
    infiniteMaxScore: 0,

    // Quiz actual
    currentQuestions: [],
    currentQuestionIndex: 0,
    correctAnswers: 0
};

// ============================================
// ALMACENAMIENTO LOCAL
// ============================================

function loadState() {
    const saved = localStorage.getItem('stormlight-quiz-state');
    if (saved) {
        const data = JSON.parse(saved);
        // Compatibilidad con versión antigua
        if (Array.isArray(data)) {
            gameState.unlockedLevels = data;
            gameState.usedQuestions = [];
            gameState.infiniteMaxScore = 0;
        } else {
            gameState.unlockedLevels = data.unlockedLevels || [];
            gameState.usedQuestions = data.usedQuestions || [];
            gameState.infiniteMaxScore = data.infiniteMaxScore || 0;
        }
    }
}

function saveState() {
    const data = {
        unlockedLevels: gameState.unlockedLevels,
        usedQuestions: gameState.usedQuestions,
        infiniteMaxScore: gameState.infiniteMaxScore
    };
    localStorage.setItem('stormlight-quiz-state', JSON.stringify(data));
}

// ============================================
// PREGUNTAS ALEATORIAS
// ============================================

function getRandomQuestions(count, isInfiniteMode = false) {
    // MODO DEV: Solo pregunta "hola que tal"
    if (DEV_MODE) {
        return Array(count).fill({
            type: "text",
            question: "hola que tal",
            answers: ["la uno", "otra opción", "otra más", "última"],
            correct: 0
        });
    }

    // En modo infinito, usar todas las preguntas disponibles
    if (isInfiniteMode) {
        const shuffled = [...questionsPool].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }

    // Modo normal: filtrar preguntas ya usadas
    const availableQuestions = questionsPool.filter((_, index) =>
        !gameState.usedQuestions.includes(index)
    );

    // Si no hay suficientes preguntas, resetear
    if (availableQuestions.length < count) {
        console.log('No hay suficientes preguntas nuevas, se resetean las usadas');
        gameState.usedQuestions = [];
        const shuffled = [...questionsPool].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }

    // Seleccionar preguntas aleatorias
    const shuffled = [...availableQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// ============================================
// RENDERIZADO DE UI
// ============================================

function renderLevels() {
    const container = document.getElementById('levelsContainer');
    container.innerHTML = '';

    levels.forEach(level => {
        const isUnlocked = gameState.unlockedLevels.includes(level.id);
        const card = document.createElement('div');
        card.className = `level-card ${isUnlocked ? '' : 'locked'}`;
        card.style.setProperty('--bg-image', `url('${level.backgroundImage}')`);

        card.innerHTML = `
            <div class="level-header">
                <div class="level-title">${level.name}</div>
                <div class="level-status">${isUnlocked ? '✅' : '🔒'}</div>
            </div>
            <div class="level-progress">${level.discount}</div>
            ${isUnlocked ? `
                <div class="voucher-container" style="background-image: url('${level.valeImage}');">
                    <button class="btn-send-voucher" onclick="sendVoucher(${level.id})">
                        Canjear
                    </button>
                </div>
            ` : `
                <button class="btn btn-primary" onclick="startQuiz(${level.id})">
                    🎯 Iniciar Desafío
                </button>
            `}
        `;

        container.appendChild(card);
    });

    // Botón de email general (oculto ahora, cada nivel tiene su propio botón)
    const emailBtn = document.getElementById('emailBtn');
    emailBtn.style.display = 'none';

    // Actualizar score máximo
    updateMaxScore();
}

function updateMaxScore() {
    const scoreValue = document.getElementById('maxScoreValue');
    if (scoreValue) {
        scoreValue.textContent = gameState.infiniteMaxScore;
    }
}

// ============================================
// QUIZ - INICIAR
// ============================================

function startQuiz(levelId) {
    gameState.infiniteMode = false;
    gameState.currentLevel = levelId;

    // Obtener el nivel para saber cuántas preguntas necesita
    const level = levels.find(l => l.id === levelId);
    const numQuestions = level ? level.questions : 5;

    gameState.currentQuestions = getRandomQuestions(numQuestions, false);
    gameState.currentQuestionIndex = 0;
    gameState.correctAnswers = 0;

    document.getElementById('quizModal').classList.add('active');
    showQuestion();
}

function startInfiniteMode() {
    gameState.infiniteMode = true;
    gameState.infiniteScore = 0;
    gameState.currentLevel = null;
    gameState.currentQuestions = getRandomQuestions(1, true);
    gameState.currentQuestionIndex = 0;
    gameState.correctAnswers = 0;

    document.getElementById('quizModal').classList.add('active');
    showQuestion();
}

// ============================================
// QUIZ - MOSTRAR PREGUNTA
// ============================================

function showQuestion() {
    const question = gameState.currentQuestions[gameState.currentQuestionIndex];
    const progress = document.getElementById('quizProgress');
    const questionText = document.getElementById('questionText');
    const answersContainer = document.getElementById('answersContainer');
    const feedback = document.getElementById('feedback');
    const nextBtn = document.getElementById('nextBtn');

    // Actualizar progreso
    if (gameState.infiniteMode) {
        progress.textContent = `Pregunta ${gameState.infiniteScore + 1} | Récord: ${gameState.infiniteMaxScore}`;
    } else {
        const level = levels.find(l => l.id === gameState.currentLevel);
        const totalQuestions = level ? level.questions : 5;
        progress.textContent = `Pregunta ${gameState.currentQuestionIndex + 1}/${totalQuestions}`;
    }

    // Mostrar pregunta
    questionText.innerHTML = '';

    // Si es pregunta con imagen, mostrar imagen
    if (question.type === "image") {
        const img = document.createElement('img');
        img.src = question.image;
        img.alt = "Personaje";
        img.className = 'question-image';
        img.onerror = () => {
            // Si la imagen no carga, mostrar placeholder
            img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23ddd" width="300" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-size="20"%3EImagen no disponible%3C/text%3E%3C/svg%3E';
        };
        questionText.appendChild(img);
    }

    const questionParagraph = document.createElement('p');
    questionParagraph.textContent = question.question;
    questionText.appendChild(questionParagraph);

    // Limpiar respuestas anteriores
    answersContainer.innerHTML = '';
    feedback.classList.remove('show', 'correct', 'incorrect');
    nextBtn.classList.remove('show');

    // Crear botones de respuesta
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index);
        answersContainer.appendChild(btn);
    });

    // MODO DEV: Auto-seleccionar la primera respuesta
    if (DEV_MODE) {
        setTimeout(() => checkAnswer(0), 100);
    }
}

// ============================================
// QUIZ - VERIFICAR RESPUESTA
// ============================================

function checkAnswer(selectedIndex) {
    const question = gameState.currentQuestions[gameState.currentQuestionIndex];
    const buttons = document.querySelectorAll('.answer-btn');
    const feedback = document.getElementById('feedback');
    const nextBtn = document.getElementById('nextBtn');

    // Deshabilitar todos los botones
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex) {
            btn.classList.add('incorrect');
        }
    });

    // Verificar si es correcta
    if (selectedIndex === question.correct) {
        gameState.correctAnswers++;

        if (gameState.infiniteMode) {
            gameState.infiniteScore++;
            feedback.textContent = `¡Correcto! 🎉 Llevas ${gameState.infiniteScore} seguidas`;
        } else {
            feedback.textContent = '¡Correcto! ⚔️';
        }

        feedback.className = 'feedback show correct';
        nextBtn.classList.add('show');
    } else {
        // Respuesta incorrecta
        if (gameState.infiniteMode) {
            // En modo infinito, terminar el juego
            feedback.textContent = `¡Incorrecto! La respuesta correcta es: ${question.answers[question.correct]}`;
            feedback.className = 'feedback show incorrect';

            setTimeout(() => {
                showInfiniteGameOver();
            }, 2000);
        } else {
            // En modo normal, mostrar feedback
            feedback.textContent = `Incorrecto. La respuesta correcta es: ${question.answers[question.correct]}`;
            feedback.className = 'feedback show incorrect';
            nextBtn.classList.add('show');
        }
    }
}

// ============================================
// QUIZ - SIGUIENTE PREGUNTA
// ============================================

function handleNextQuestion() {
    if (gameState.infiniteMode) {
        // Modo infinito: siguiente pregunta
        gameState.currentQuestions = getRandomQuestions(1, true);
        gameState.currentQuestionIndex = 0;
        showQuestion();
    } else {
        // Modo normal: verificar si hay más preguntas
        gameState.currentQuestionIndex++;

        const level = levels.find(l => l.id === gameState.currentLevel);
        const totalQuestions = level ? level.questions : 5;

        if (gameState.currentQuestionIndex < totalQuestions) {
            showQuestion();
        } else {
            showResults();
        }
    }
}

// ============================================
// RESULTADOS - MODO NORMAL
// ============================================

function showResults() {
    const quizContent = document.querySelector('.quiz-content');
    const level = levels.find(l => l.id === gameState.currentLevel);
    const requiredCorrect = level ? level.questions : 5;

    if (gameState.correctAnswers === requiredCorrect) {
        // ¡Nivel completado!
        if (!gameState.unlockedLevels.includes(gameState.currentLevel)) {
            gameState.unlockedLevels.push(gameState.currentLevel);

            // Marcar preguntas como usadas (solo si NO está en modo DEV)
            if (!DEV_MODE) {
                gameState.currentQuestions.forEach(question => {
                    const index = questionsPool.findIndex(q =>
                        q.question === question.question &&
                        q.correct === question.correct
                    );
                    if (index !== -1 && !gameState.usedQuestions.includes(index)) {
                        gameState.usedQuestions.push(index);
                    }
                });
            }

            saveState();
        }

        // Mostrar celebración y cerrar automáticamente
        quizContent.innerHTML = `
            <div class="celebration">
                <h2>🎉 ¡Nivel Completado! 🎉</h2>
                <p>Has respondido las 5 preguntas correctamente.</p>
                <p style="margin-top: 15px; font-size: 18px; color: #28a745;">✂️ ¡Vale desbloqueado! ✂️</p>
            </div>
        `;

        // Cerrar automáticamente después de 2 segundos
        setTimeout(() => {
            closeQuiz();
        }, 2000);

    } else {
        // No pasó el nivel
        const level = levels.find(l => l.id === gameState.currentLevel);
        const requiredCorrect = level ? level.questions : 5;

        quizContent.innerHTML = `
            <div class="celebration">
                <h2>😔 Casi lo logras</h2>
                <p>Respondiste ${gameState.correctAnswers} de ${requiredCorrect} preguntas correctamente.</p>
                <p style="margin-top: 15px; color: #ccc;">Necesitas ${requiredCorrect}/${requiredCorrect} para desbloquear el vale.</p>
                <button class="btn btn-primary close-btn" style="margin-top: 20px; background: #6c757d;">
                    ↩️ Volver
                </button>
            </div>
        `;

        // Agregar event listener
        document.querySelector('.close-btn').onclick = () => closeQuiz();
    }
}

// ============================================
// RESULTADOS - MODO INFINITO
// ============================================

function showInfiniteGameOver() {
    const quizContent = document.querySelector('.quiz-content');
    const score = gameState.infiniteScore;
    const isNewRecord = score > gameState.infiniteMaxScore;

    // Actualizar récord si es necesario
    if (isNewRecord) {
        gameState.infiniteMaxScore = score;
        saveState();
    }

    quizContent.innerHTML = `
        <div class="game-over">
            <h2>💀 Game Over</h2>
            <p style="margin: 15px 0; font-size: 18px;">¡Has fallado una pregunta!</p>

            <div class="final-score">${score}</div>
            <p style="color: #666; margin-bottom: 10px;">preguntas correctas seguidas</p>

            ${isNewRecord ? `
                <div class="record-badge">
                    🏆 ¡NUEVO RÉCORD! 🏆
                </div>
            ` : `
                <p style="color: #999; font-size: 14px;">
                    Récord anterior: ${gameState.infiniteMaxScore}
                </p>
            `}

            <button class="btn btn-primary" onclick="startInfiniteMode()" style="margin-top: 30px;">
                🔄 Intentar de Nuevo
            </button>
            <button class="btn btn-primary" onclick="closeQuiz()" style="margin-top: 10px; background: #6c757d;">
                ↩️ Volver al Menú
            </button>
        </div>
    `;
}

// ============================================
// CERRAR QUIZ
// ============================================

function closeQuiz() {
    const modal = document.getElementById('quizModal');
    modal.classList.remove('active');

    // Limpiar completamente el contenido del modal para evitar bugs
    const quizContent = document.querySelector('.quiz-content');
    quizContent.innerHTML = `
        <div class="quiz-header">
            <div class="quiz-progress" id="quizProgress">Pregunta 1/5</div>
        </div>
        <div class="question-text" id="questionText"></div>
        <div class="answers" id="answersContainer"></div>
        <div class="feedback" id="feedback"></div>
        <button class="btn btn-primary next-btn" id="nextBtn">Siguiente Pregunta</button>
    `;

    // Reiniciar el event listener del botón next
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.onclick = handleNextQuestion;

    renderLevels();
}

// ============================================
// EMAIL
// ============================================

function sendVoucher(levelId) {
    const level = levels.find(l => l.id === levelId);

    const subject = encodeURIComponent(`Vale por Corte de Pelo - Nivel ${level.name}`);
    const body = encodeURIComponent(
        `¡Hola!%0A%0AHe completado el nivel ${level.id}: ${level.name}%0A%0A✂️ VALE POR CORTE DE PELO ✂️%0A%0A${level.discount}%0ACódigo: ${level.code}%0A%0A¡Vida antes que muerte!%0ARadiante antes que fortaleza.%0AViaje antes que destino.`
    );

    window.location.href = `mailto:balvarezescudero@gmail.com?subject=${subject}&body=${body}`;
}

function updateEmailButton() {
    const emailBtn = document.getElementById('emailBtn');
    const unlockedCodes = gameState.unlockedLevels.map(id => {
        const level = levels.find(l => l.id === id);
        return `${level.name}: ${level.code} (${level.discount})`;
    }).join('%0A');

    const subject = encodeURIComponent('Mis Códigos de Descuento - El Archivo de las Tormentas');
    const body = encodeURIComponent(
        `¡Hola!%0A%0AHe completado los desafíos y estos son mis códigos de descuento:%0A%0A${unlockedCodes}%0A%0A¡Vida antes que muerte!%0ARadiante antes que fortaleza.%0AViaje antes que destino.`
    );

    emailBtn.href = `mailto:balvarezescudero@gmail.com?subject=${subject}&body=${body}`;
}

// ============================================
// RESET
// ============================================

function resetProgress() {
    if (confirm('¿Estás seguro de que quieres borrar TODO el progreso? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('stormlight-quiz-state');
        gameState.unlockedLevels = [];
        gameState.usedQuestions = [];
        gameState.infiniteMaxScore = 0;
        renderLevels();
        alert('✅ Progreso borrado completamente');
    }
}

// ============================================
// FONDO ALEATORIO
// ============================================

function setRandomBackground() {
    const fondos = ['fondo1', 'fondo2', 'fondo3'];
    const randomFondo = fondos[Math.floor(Math.random() * fondos.length)];
    document.body.classList.add(randomFondo);
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Aplicar fondo aleatorio
    setRandomBackground();

    // Cargar estado
    loadState();
    renderLevels();

    // Configurar event listener del botón next
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) {
        nextBtn.onclick = handleNextQuestion;
    }

    // Mostrar botón de reset solo en modo DEV
    if (DEV_MODE) {
        const resetBtn = document.getElementById('resetBtn');
        if (resetBtn) {
            resetBtn.style.display = 'block';
        }
    }

    // Cerrar modal al hacer clic fuera
    document.getElementById('quizModal').onclick = (e) => {
        if (e.target.id === 'quizModal') {
            closeQuiz();
        }
    };
});
