const world = document.getElementById("world");
const gameWindow = document.getElementById("gameWindow");
const nonita = document.getElementById("nonita");
const message = document.getElementById("message");

const quizModal = document.getElementById("quizModal");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const answerFeedback = document.getElementById("answerFeedback");
const continueButton = document.getElementById("continueButton");
const closeQuiz = document.getElementById("closeQuiz");

const felixJose = document.getElementById("felixJose");
const endingModal = document.getElementById("endingModal");
const endingMessage = document.getElementById("endingMessage");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const heartsDisplay = document.getElementById("hearts");
const loveMessage = document.getElementById("loveMessage");

const friends = [
    { id: "friend1", name: "Flora", x: 430 },
    { id: "friend2", name: "Luna", x: 900 },
    { id: "friend3", name: "Snowy", x: 1370 },
    { id: "friend4", name: "Espíritu navideño", x: 1840 },
    { id: "friend5", name: "Regalo misterioso", x: 2310 }
];

const questions = [

    // FLORA: MY LITTLE PONY
    {
        friend: 0,
        text: "¿Cómo se llama el pequeño dragón que acompaña a Twilight Sparkle?",
        options: ["Spike", "Discord", "Garble"],
        correct: 0,
        wrong: "¡Spike está llorando en una esquina! Era él. 😂"
    },
    {
        friend: 0,
        text: "¿Qué elemento de la armonía representa Fluttershy?",
        options: ["Honestidad", "Bondad", "Lealtad"],
        correct: 1,
        wrong: "¡Fluttershy te mira con decepción, pero con cariño! 🥺"
    },
    {
        friend: 0,
        text: "¿Qué tipo de criatura es Discord?",
        options: ["Un dragón", "Un draconequus", "Un alicornio"],
        correct: 1,
        wrong: "¡Discord acaba de cambiar las reglas del juego! 😂"
    },

    // LUNA: PREGUNTAS SOBRE OLIVER
    {
        friend: 1,
        text: "¿Qué mascota quisiera tener Oliver?",
        options: [
            "Un erizo 🦔",
            "Una tarántula 🕷️",
            "Un ajolote 🦎"
        ],
        correct: 0,
        wrong: "¡Era un erizo! ¿Cómo vas a olvidar ese pequeño detalle? 😂"
    },
    {
        friend: 1,
        text: "¿Qué es lo que más celos le da a Oliver?",
        options: [
            "Que sigas a puro ñero en Instagram",
            "Que hables con otros hombres (especialmente José)",
            "Que hables con tu familia",
            "Nada, soy un santo 😇"
        ],
        correct: 3,
        wrong: "JAJAJA, ¿de verdad pensaste que Oliver era celoso? ¡Es un santo! 😇"
    },
    {
        friend: 1,
        text: "Verdadero o falso: ¿me vas a dar tus cuentas para que pueda revisarlas?",
        options: [
            "Verdadero 😌",
            "Falso 😈"
        ],
        correct: 0,
        wrong: "Bueno, lo intenté. Cierra y vuelve a escoger, jeje. 😭"
    },

    // SNOWY: PREGUNTAS DIVERTIDAS
    {
        friend: 2,
        text: "¿Cuál es el primer planeta del sistema solar?",
        options: [
            "Venus",
            "Mercurio",
            "Marte"
        ],
        correct: 1,
        wrong: "¡Es Mercurio! Es el planeta más cercano al Sol. ☀️"
    },
    {
        friend: 2,
        text: "¿Cuál de estos animales puede cambiar de color para camuflarse?",
        options: [
            "El camaleón",
            "El pingüino",
            "La jirafa"
        ],
        correct: 0,
        wrong: "¡El camaleón se acaba de camuflar para no escuchar eso! 😂"
    },
    {
        friend: 2,
        text: "¿Qué animal tiene tres corazones?",
        options: [
            "El pulpo",
            "El tiburón",
            "El pingüino"
        ],
        correct: 0,
        wrong: "¡El pulpo tiene tres corazones! 🐙"
    },

    // ESPÍRITU NAVIDEÑO: FIREFLY WEDDING Y 67
    {
        friend: 3,
        text: "¿Por qué Satoko decide proponerle matrimonio a Shinpei?",
        options: [
            "Para intentar sobrevivir y protegerse",
            "Porque ya eran amigos de la infancia",
            "Porque él era un príncipe"
        ],
        correct: 0,
        wrong: "¡Piénsalo mejor! Satoko tiene sus razones para hacer esa propuesta. 👀"
    },
    {
        friend: 3,
        text: "¿Qué problema de salud tiene Satoko al comienzo de la historia?",
        options: [
            "Tiene problemas del corazón",
            "Tiene una enfermedad pulmonar",
            "Tiene problemas de visión"
        ],
        correct: 0,
        wrong: "¡No era esa! Recuerda la condición que afecta a Satoko. ❤️"
    },
    {
        friend: 3,
        text: "¿Qué representa el matrimonio para Satoko cuando conoce a Shinpei?",
        options: [
            "Una forma de escapar de su situación",
            "Una celebración que siempre había planeado",
            "Una oportunidad para hacerse famosa"
        ],
        correct: 0,
        wrong: "¡Piénsalo otra vez! Su propuesta tiene mucho que ver con su situación. 💍"
    },

    // REGALO MISTERIOSO: CULTURA GENERAL Y PREGUNTA FINAL
    {
        friend: 4,
        text: "¿Cuál es la capital de Panamá?",
        options: [
            "Colón",
            "Ciudad de Panamá",
            "David"
        ],
        correct: 1,
        wrong: "¡La capital es Ciudad de Panamá! 🇵🇦"
    },
    {
        friend: 4,
        text: "¿Qué animal tiene tres corazones?",
        options: [
            "El pulpo",
            "El tiburón",
            "El pingüino"
        ],
        correct: 0,
        wrong: "¡El pulpo tiene tres corazones! 🐙"
    },
    {
        friend: 4,
        text: "Y ahora sí... después de tanta pregunta, la más importante: ¿a quién quieres más?",
        options: [
            "A ti ❤️",
            "A Félix",
            "A José"
        ],
        correct: 0,
        wrong: "¡Respuesta incorrecta! Esta pregunta puede traer consecuencias. 👀"
    }
];

let playerX = 120;
let playerY = 265;
let cameraX = 0;
let currentQuestion = 0;
let hearts = 0;
let busy = false;
let answeredCorrectly = false;
let gameFinished = false;

const speed = 17;
const worldWidth = 3000;
const interactionDistance = 150;

function updatePlayer() {
    playerX = Math.max(30, Math.min(2700, playerX));
    playerY = Math.max(245, Math.min(285, playerY));

    nonita.style.left = playerX + "px";
    nonita.style.top = playerY + "px";

    updateCamera();
    checkNearby();
}

function updateCamera() {
    const viewWidth = gameWindow.clientWidth;

    cameraX = Math.max(
        0,
        Math.min(worldWidth - viewWidth, playerX - viewWidth / 2)
    );

    world.style.left = -cameraX + "px";
}

function movePlayer(dx, dy) {
    if (busy || gameFinished) return;

    playerX += dx;
    playerY += dy;

    updatePlayer();
}

function getCurrentFriendIndex() {
    if (currentQuestion >= questions.length) return -1;

    return questions[currentQuestion].friend;
}

function checkNearby() {
    if (gameFinished) return;

    const friendIndex = getCurrentFriendIndex();

    if (friendIndex !== -1) {
        const friend = friends[friendIndex];

        if (Math.abs(playerX - friend.x) <= interactionDistance) {
            message.textContent =
                "✨ ¡Estás cerca de " + friend.name +
                "! Presiona E para hablar.";
            return;
        }
    }

    if (
        currentQuestion === questions.length &&
        Math.abs(playerX - 2800) <= 190
    ) {
        message.textContent =
            "🎁 ¡Una sorpresa te espera! Presiona E.";
        return;
    }

    message.textContent =
        "Camina por el reino y encuentra a tus amigos. ❤️";
}

function interact() {
    if (busy || gameFinished) return;

    const friendIndex = getCurrentFriendIndex();

    if (friendIndex !== -1) {
        const friend = friends[friendIndex];

        if (Math.abs(playerX - friend.x) <= interactionDistance) {
            openQuestion();
        } else {
            message.textContent =
                "¡Acércate un poquito más a " + friend.name + "!";
        }

        return;
    }

    if (
        currentQuestion === questions.length &&
        Math.abs(playerX - 2800) <= 190
    ) {
        finishGame();
    } else {
        message.textContent =
            "¡Completa las 15 preguntas para descubrir la sorpresa!";
    }
}

function openQuestion() {
    if (busy || currentQuestion >= questions.length) return;

    busy = true;
    answeredCorrectly = false;

    const isFinalQuestion = currentQuestion === 14;

    felixJose.classList.toggle("visible", isFinalQuestion);

    renderQuestion();
    quizModal.classList.add("show");
}

function renderQuestion() {
    const question = questions[currentQuestion];

    questionNumber.textContent =
        "Pregunta " + (currentQuestion + 1) + " de 15";

    questionText.textContent = question.text;
    answerFeedback.textContent = "";
    answerButtons.innerHTML = "";
    continueButton.hidden = true;

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-button";
        button.textContent = (index + 1) + ". " + option;

        button.addEventListener("click", function () {
            selectAnswer(index);
        });

        answerButtons.appendChild(button);
    });
}

function selectAnswer(index) {
    if (!busy || answeredCorrectly) return;

    const question = questions[currentQuestion];

    if (index === question.correct) {
        answeredCorrectly = true;
        hearts++;

        if (currentQuestion === 5) {
            answerFeedback.textContent =
                "¿Enseriooo??? Muchas gracias, no tenías que. 🥹❤️";
        } else if (currentQuestion === 14) {
            answerFeedback.textContent =
                "¡MUY BIEN! El único que deberías querer. ❤️ " +
                "Sabía que elegirías correctamente. 😌";
        } else {
            answerFeedback.textContent =
                "¡CORRECTO! Has ganado un corazón. ❤️";
        }

        answerFeedback.style.color = "#269b65";

        document.querySelectorAll(".answer-button").forEach(button => {
            button.disabled = true;
        });

        continueButton.hidden = false;

        if (currentQuestion === 14) {
            continueButton.textContent = "Descubrir la sorpresa 🎁";
        } else {
            continueButton.textContent = "Continuar la aventura ❤️";
        }

    } else {
        if (currentQuestion === 5) {
            answerFeedback.textContent =
                "Bueno, lo intenté. Cierra y vuelve a escoger, jeje. 😭";
        } else if (currentQuestion === 14 && index === 1) {
            answerFeedback.textContent =
                "Hmm, ya me vas a poner celoso. Te doy otro intento. 😒";
        } else if (currentQuestion === 14 && index === 2) {
            answerFeedback.textContent =
                "😁 Cuidado con lo que eliges, verás que me llegan estas respuestas.";
        } else {
            answerFeedback.textContent = question.wrong;
        }

        answerFeedback.style.color = "#d04c83";
    }
}

function continueAdventure() {
    if (!answeredCorrectly) return;

    const completedFriendIndex = questions[currentQuestion].friend;

    currentQuestion++;

    heartsDisplay.textContent = "❤️ " + hearts;

    progressText.textContent =
        currentQuestion + " de 15 preguntas";

    progressFill.style.width =
        (currentQuestion / questions.length * 100) + "%";

    const loveMessages = [
        "Algo especial para alguien especial. 💜",
        "Una pequeña aventura para sacarte una sonrisa. ✨",
        "Espero que disfrutes el recorrido. ❤️"
    ];

    const messageIndex =
        (currentQuestion - 1) % loveMessages.length;

    loveMessage.innerHTML =
        loveMessages[messageIndex] +
        "<span>Espero que te estés divirtiendo con esta pequeña aventura. 💜</span>";

    if (currentQuestion === 15) {
        document.getElementById("friend5").classList.add("done");
    } else if (currentQuestion % 3 === 0) {
        document.getElementById(friends[completedFriendIndex].id)
            .classList.add("done");

        const nextFriend = document.getElementById(
            friends[completedFriendIndex + 1].id
        );

        if (nextFriend) {
            nextFriend.classList.remove("locked");
        }
    }

    quizModal.classList.remove("show");
    felixJose.classList.remove("visible");

    busy = false;
    answeredCorrectly = false;

    if (currentQuestion === 15) {
        message.textContent =
            "¡Terminaste las 15 preguntas! Ahora ve a descubrir tu sorpresa. 🎁";
    } else {
        message.textContent =
            "¡Muy bien! Busca a tu siguiente amigo. ❤️";
    }

    checkNearby();
}

function finishGame() {
    if (currentQuestion !== 15 || gameFinished) return;

    gameFinished = true;

    endingMessage.textContent =
        "¡Feliz Navidad, negre! 🎄❤️ Espero tener la oportunidad " +
        "de seguir hablando contigo por mucho más tiempo y seguir tal cual. " +
        "Hice este pequeño juego en forma de trivia para entretenerte, " +
        "pero espero que no te aburra, ni yo jsjs. Te mando un fuerte " +
        "abrazito, muak. 💜 Vendrán regalos y haré un juego mejor " +
        "en el futuro. 🎁";

    endingModal.classList.add("show");
}

function closeQuestionWindow() {
    if (answeredCorrectly) return;

    quizModal.classList.remove("show");
    felixJose.classList.remove("visible");

    busy = false;
    checkNearby();
}

function restartGame() {
    playerX = 120;
    playerY = 265;
    cameraX = 0;
    currentQuestion = 0;
    hearts = 0;
    busy = false;
    answeredCorrectly = false;
    gameFinished = false;

    friends.forEach((friend, index) => {
        const element = document.getElementById(friend.id);

        element.classList.remove("done");
        element.classList.toggle("locked", index !== 0);
    });

    heartsDisplay.textContent = "❤️ 0";
    progressText.textContent = "0 de 15 preguntas";
    progressFill.style.width = "0%";

    loveMessage.innerHTML =
        "Algo especial para alguien especial. 💜" +
        "<span>Una pequeña aventura para sacarte una sonrisa. ❤️</span>";

    quizModal.classList.remove("show");
    endingModal.classList.remove("show");
    felixJose.classList.remove("visible");

    message.textContent =
        "Usa las flechas para caminar. Acércate a Flora y presiona E para hablar. ❤️";

    updatePlayer();
}

// Botones de movimiento
document.getElementById("leftButton").addEventListener("click", () => {
    movePlayer(-speed, 0);
});

document.getElementById("rightButton").addEventListener("click", () => {
    movePlayer(speed, 0);
});

document.getElementById("upButton").addEventListener("click", () => {
    movePlayer(0, -speed);
});

document.getElementById("downButton").addEventListener("click", () => {
    movePlayer(0, speed);
});

document.getElementById("talkButton").addEventListener("click", interact);

continueButton.addEventListener("click", continueAdventure);
closeQuiz.addEventListener("click", closeQuestionWindow);

document.getElementById("restartButton")
    .addEventListener("click", restartGame);

// Controles del teclado
document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();

    if (
        ["arrowleft", "arrowright", "arrowup", "arrowdown", " "].includes(key)
    ) {
        event.preventDefault();
    }

    if (gameFinished) return;

    if (busy) {
        if (["1", "2", "3", "4"].includes(key)) {
            selectAnswer(Number(key) - 1);
        }
        return;
    }

    if (key === "arrowleft" || key === "a") {
        movePlayer(-speed, 0);
    } else if (key === "arrowright" || key === "d") {
        movePlayer(speed, 0);
    } else if (key === "arrowup" || key === "w") {
        movePlayer(0, -speed);
    } else if (key === "arrowdown" || key === "s") {
        movePlayer(0, speed);
    } else if (key === "e" || key === "enter") {
        interact();
    }
});

// Permitir hablar al hacer clic en los personajes
friends.forEach((friend, index) => {
    const element = document.getElementById(friend.id);

    element.addEventListener("click", function () {
        if (busy || gameFinished) return;

        if (index !== getCurrentFriendIndex()) {
            message.textContent =
                "¡Primero debes completar las preguntas anteriores!";
            return;
        }

        if (Math.abs(playerX - friend.x) <= interactionDistance) {
            openQuestion();
        } else {
            message.textContent =
                "¡Acércate a " + friend.name + " para hablar!";
        }
    });
});

window.addEventListener("resize", updateCamera);

updatePlayer();