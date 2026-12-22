
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const WIDTH = 540;
const HEIGHT = 640;
const COLS = 9;
const ROWS = 8;
const CELL = 60;

let player = { x: 4, y: 7 };
let level = 1;
let lives = 3;
let gameRunning = false;
let questionOpen = false;
let lastTime = 0;
let animationId = null;
let cars = [];
let logs = [];
let lanes = [];
let invulnerable = 0;

const questions = [
    {
        character: "🌸 Flora",
        question: "¿Quién es el pequeño dragón que acompaña a Twilight Sparkle?",
        answers: ["Spike", "Discord", "Big Mac"],
        correct: 0
    },
    {
        character: "🦄 Luna",
        question: "¿Cuál es el elemento de la armonía de Fluttershy?",
        answers: ["Honestidad", "Amabilidad", "Generosidad"],
        correct: 1
    },
    {
        character: "🐴 Flora",
        question: "¿Qué mascota quisiera tener Oliver?",
        answers: ["Un erizo", "Una tarántula", "Un ajolote"],
        correct: 0
    },
    {
        character: "🐴 Luna",
        question: "¿Qué es lo que pone celoso a Oliver?",
        answers: [
            "Que sigas a puro ñero en Instagram",
            "Que hables con otros hombres (especialmente José)",
            "Que hables con tu familia",
            "Nada, soy un santo 😇"
        ],
        correct: 3
    },
    {
        character: "🎁 Regalo misterioso",
        question: "Verdadero o falso: ¿me vas a dar tus cuentas para que pueda revisarlas?",
        answers: ["Verdadero", "Falso"],
        correct: 0,
        right: "¿Enseriooo??? Muchas gracias, no tenías que. 🥹❤️",
        wrong: "Bueno, lo intenté. Cierra y vuelve a escoger, jeje. 😭"
    },
    {
        character: "🌙 Espíritu navideño",
        question: "¿Por qué Satoko decide proponerle matrimonio a Shinpei?",
        answers: [
            "Para intentar sobrevivir y protegerse",
            "Porque ya eran amigos de la infancia",
            "Porque él era un príncipe"
        ],
        correct: 0
    },
    {
        character: "🌸 Flora",
        question: "¿Qué problema de salud tiene Satoko al comienzo de la historia?",
        answers: [
            "Tiene problemas del corazón",
            "Tiene una enfermedad pulmonar",
            "Tiene problemas de visión"
        ],
        correct: 0
    },
    {
        character: "🦄 Luna",
        question: "¿Qué representa el matrimonio para Satoko cuando conoce a Shinpei?",
        answers: [
            "Una forma de escapar de su situación",
            "Una celebración que siempre había planeado",
            "Una oportunidad para hacerse famosa"
        ],
        correct: 0
    },
    {
        character: "🐴 Félix",
        question: "¿Quién inventó el 67?",
        answers: ["Tú 😌", "Oliver 🤓", "Un random de internet 💀"],
        correct: 0,
        right: "Sí, sí eres tú, presumida.",
        wrongMessages: [
            "Sí, sí eres tú, presumida.",
            "¿YO? JAJAJA, no me robes el crédito. ¡Inténtalo otra vez! 😂",
            "¿Un random? Qué falta de respeto a la leyenda del 67. 💀"
        ]
    },
    {
        character: "🐴 José",
        question: "Después de toda esta aventura... ¿a quién quieres más?",
        answers: ["A ti ❤️", "A Félix 🐴", "A José 🐴"],
        correct: 0,
        right: "Sabía que yo era el único de tu corazón, jeje. ❤️",
        wrongMessages: [
            "Sabía que yo era el único de tu corazón, jeje. ❤️",
            "Hmm, ya me vas a poner celoso. Te doy otro intento. 😒",
            "😁 Cuidado con lo que eliges, verás que me llegan estas respuestas."
        ]
    }
];

// Cada nivel tiene una distribución diferente.
// R = carretera, W = agua, G = césped.
const levelMaps = [
    ["G","R","G","G","R","G","G","G"],
    ["G","R","G","W","G","R","G","G"],
    ["G","R","G","R","G","W","G","G"],
    ["G","R","W","G","R","G","R","G"],
    ["G","R","W","R","G","W","R","G"],
    ["G","R","G","W","R","W","G","R"],
    ["G","R","W","R","W","R","G","R"],
    ["G","R","W","R","W","R","W","G"],
    ["G","R","W","R","W","R","W","R"],
    ["G","R","W","R","W","R","W","R"]
];

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createLevel() {
    cars = [];
    logs = [];
    lanes = [];

    const map = levelMaps[level - 1];

    for (let row = 0; row < ROWS; row++) {
        const type = map[row];

        if (type === "R") {
            const direction = row % 2 === 0 ? 1 : -1;
            const speed = 0.65 + level * 0.13;

            lanes.push({
                row: row,
                type: "road",
                direction: direction
            });

            const count = Math.min(2 + Math.floor(level / 3), 5);

            for (let i = 0; i < count; i++) {
                cars.push({
                    x: i * (WIDTH / count) + random(0, 80),
                    y: row * CELL,
                    width: 75 + (level > 6 ? 10 : 0),
                    speed: speed * direction,
                    color: ["#ef7899", "#f2c65d", "#8d82d8", "#70b8bd"][i % 4]
                });
            }
        }

        if (type === "W") {
            const direction = row % 2 === 0 ? 1 : -1;

            lanes.push({
                row: row,
                type: "water",
                direction: direction
            });

            const count = level < 4 ? 3 : 4;
            const logWidth = level < 4 ? 170 : 140;
            const gap = (WIDTH - logWidth * count) / count;

            for (let i = 0; i < count; i++) {
                logs.push({
                    x: i * (logWidth + gap),
                    y: row * CELL,
                    width: logWidth,
                    speed: direction * (0.35 + level * 0.035)
                });
            }
        }
    }

    player.x = 4;
    player.y = 7;
    invulnerable = 1.2;

    updateInfo();
}

function updateInfo() {
    document.getElementById("levelNumber").textContent = level;
    document.getElementById("hearts").textContent =
        "❤️".repeat(lives) + "🖤".repeat(3 - lives);
}

function drawBackground() {
    for (let row = 0; row < ROWS; row++) {
        const type = levelMaps[level - 1][row];

        for (let col = 0; col < COLS; col++) {
            const x = col * CELL;
            const y = row * CELL;

            if (type === "R") {
                ctx.fillStyle = "#51545e";
                ctx.fillRect(x, y, CELL, CELL);

                ctx.strokeStyle = "#d5d0b8";
                ctx.setLineDash([12, 12]);
                ctx.beginPath();
                ctx.moveTo(x, y + CELL / 2);
                ctx.lineTo(x + CELL, y + CELL / 2);
                ctx.stroke();
                ctx.setLineDash([]);
            } else if (type === "W") {
                ctx.fillStyle = "#64b9dc";
                ctx.fillRect(x, y, CELL, CELL);

                ctx.strokeStyle = "#a7e7f5";
                ctx.lineWidth = 2;

                for (let i = 0; i < 3; i++) {
                    ctx.beginPath();
                    ctx.moveTo(x + 8, y + 12 + i * 18);
                    ctx.lineTo(x + 38, y + 12 + i * 18);
                    ctx.stroke();
                }
            } else {
                ctx.fillStyle = "#a9d7a1";
                ctx.fillRect(x, y, CELL, CELL);

                ctx.fillStyle = "#e9f3dc";
                ctx.beginPath();
                ctx.arc(x + 12, y + 18, 3, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#79b27c";
                ctx.beginPath();
                ctx.arc(x + 45, y + 43, 4, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    drawCastle();
    drawDeadPonies();
    drawTrees();
}

function drawCastle() {
    ctx.fillStyle = "#e6c7ed";
    ctx.fillRect(195, 3, 150, 45);

    ctx.fillStyle = "#b58acb";
    ctx.beginPath();
    ctx.moveTo(195, 8);
    ctx.lineTo(215, -10);
    ctx.lineTo(235, 8);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(305, 8);
    ctx.lineTo(325, -10);
    ctx.lineTo(345, 8);
    ctx.fill();

    ctx.fillStyle = "#57366f";
    ctx.fillRect(250, 20, 40, 28);

    ctx.fillStyle = "#fff1ad";
    ctx.fillRect(215, 20, 14, 14);
    ctx.fillRect(310, 20, 14, 14);

    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillText("CASTILLO", 270, 57);
}

function drawTrees() {
    for (let i = 0; i < 9; i++) {
        const x = i * 65 + 4;
        const y = i % 2 === 0 ? 100 : 530;

        if (levelMaps[level - 1][Math.floor(y / CELL)] !== "G") {
            continue;
        }

        ctx.fillStyle = "#76513e";
        ctx.fillRect(x + 16, y + 23, 9, 22);

        ctx.fillStyle = "#397c58";
        ctx.beginPath();
        ctx.moveTo(x + 20, y - 10);
        ctx.lineTo(x - 2, y + 30);
        ctx.lineTo(x + 42, y + 30);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(x + 10, y + 9, 3, 0, Math.PI * 2);
        ctx.arc(x + 28, y + 18, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawDeadPonies() {
    drawDeadPony(75, 570, "J");
    drawDeadPony(455, 570, "F");
}

function drawDeadPony(x, y, name) {
    ctx.save();

    ctx.fillStyle = "#777";
    ctx.beginPath();
    ctx.ellipse(x, y, 22, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#aaa";
    ctx.beginPath();
    ctx.arc(x + 13, y - 8, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#222";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 7, y - 12);
    ctx.lineTo(x + 12, y - 7);
    ctx.moveTo(x + 12, y - 12);
    ctx.lineTo(x + 7, y - 7);
    ctx.moveTo(x + 16, y - 12);
    ctx.lineTo(x + 21, y - 7);
    ctx.moveTo(x + 21, y - 12);
    ctx.lineTo(x + 16, y - 7);
    ctx.stroke();

    ctx.strokeStyle = "#d52d49";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 22, y - 39);
    ctx.lineTo(x + 22, y + 8);
    ctx.moveTo(x + 22, y - 39);
    ctx.lineTo(x - 22, y + 8);
    ctx.stroke();

    ctx.fillStyle = "#57366f";
    ctx.font = "bold 12px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillText(name === "J" ? "JOSÉ" : "FÉLIX", x, y + 30);

    ctx.restore();
}

function drawCars() {
    cars.forEach(car => {
        ctx.fillStyle = "#333";
        ctx.beginPath();
        ctx.roundRect(car.x, car.y + 12, car.width, 35, 9);
        ctx.fill();

        ctx.fillStyle = car.color;
        ctx.beginPath();
        ctx.roundRect(car.x, car.y + 8, car.width, 35, 9);
        ctx.fill();

        ctx.fillStyle = "#bce5ed";
        ctx.fillRect(car.x + 18, car.y + 12, 18, 14);
        ctx.fillRect(car.x + 45, car.y + 12, 18, 14);

        ctx.fillStyle = "#333";
        ctx.beginPath();
        ctx.arc(car.x + 17, car.y + 43, 7, 0, Math.PI * 2);
        ctx.arc(car.x + car.width - 17, car.y + 43, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff5b5";
        ctx.fillRect(car.x + 2, car.y + 20, 5, 8);
        ctx.fillRect(car.x + car.width - 7, car.y + 20, 5, 8);
    });
}

function drawLogs() {
    logs.forEach(log => {
        ctx.fillStyle = "#754a2c";
        ctx.beginPath();
        ctx.roundRect(log.x, log.y + 10, log.width, 40, 16);
        ctx.fill();

        ctx.fillStyle = "#a66b3e";
        ctx.fillRect(log.x + 8, log.y + 15, log.width - 16, 30);

        ctx.strokeStyle = "#e4ae72";
        ctx.lineWidth = 2;

        for (let i = 20; i < log.width; i += 35) {
            ctx.beginPath();
            ctx.moveTo(log.x + i, log.y + 17);
            ctx.lineTo(log.x + i - 5, log.y + 43);
            ctx.stroke();
        }
    });
}

function drawPony() {
    const x = player.x * CELL + CELL / 2;
    const y = player.y * CELL + CELL / 2;

    ctx.save();
    ctx.translate(x, y);

    if (invulnerable > 0 && Math.floor(invulnerable * 8) % 2 === 0) {
        ctx.globalAlpha = 0.5;
    }

    // Cola
    ctx.fillStyle = "#713a9a";
    ctx.beginPath();
    ctx.ellipse(-19, 8, 17, 8, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // Patas
    ctx.fillStyle = "#a76bd2";
    ctx.fillRect(-13, 13, 7, 12);
    ctx.fillRect(7, 13, 7, 12);

    // Cuerpo
    const gradient = ctx.createLinearGradient(-20, -10, 20, 20);
    gradient.addColorStop(0, "#d9b2f5");
    gradient.addColorStop(1, "#9561c5");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(0, 5, 21, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabeza
    ctx.fillStyle = "#c99ae9";
    ctx.beginPath();
    ctx.arc(9, -13, 17, 0, Math.PI * 2);
    ctx.fill();

    // Orejas
    ctx.beginPath();
    ctx.moveTo(-1, -24);
    ctx.lineTo(0, -41);
    ctx.lineTo(10, -26);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(12, -27);
    ctx.lineTo(24, -39);
    ctx.lineTo(22, -20);
    ctx.fill();

    // Cuerno
    ctx.fillStyle = "#f8e8a5";
    ctx.beginPath();
    ctx.moveTo(8, -27);
    ctx.lineTo(15, -44);
    ctx.lineTo(18, -25);
    ctx.fill();

    // Melena
    ctx.fillStyle = "#7842a6";
    ctx.beginPath();
    ctx.ellipse(-3, -24, 13, 8, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(18, -29, 8, 12, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Hocico
    ctx.fillStyle = "#e7b8ed";
    ctx.beginPath();
    ctx.ellipse(22, -9, 8, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ojo
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.ellipse(13, -15, 5, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#38244c";
    ctx.beginPath();
    ctx.arc(14, -15, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#38244c";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(10, -22);
    ctx.lineTo(8, -25);
    ctx.moveTo(15, -22);
    ctx.lineTo(16, -25);
    ctx.stroke();

    // Mejilla y corazón
    ctx.fillStyle = "#f39bb9";
    ctx.beginPath();
    ctx.arc(24, -5, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff6d9b";
    ctx.font = "12px Arial";
    ctx.fillText("♥", -8, 9);

    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    drawBackground();
    drawLogs();
    drawCars();
    drawPony();
}

function updateObjects(delta) {
    cars.forEach(car => {
        car.x += car.speed * delta * 0.045;

        if (car.speed > 0 && car.x > WIDTH + 20) {
            car.x = -car.width - 20;
        }

        if (car.speed < 0 && car.x < -car.width - 20) {
            car.x = WIDTH + 20;
        }
    });

    logs.forEach(log => {
        log.x += log.speed * delta * 0.035;

        if (log.speed > 0 && log.x > WIDTH + 20) {
            log.x = -log.width - 20;
        }

        if (log.speed < 0 && log.x < -log.width - 20) {
            log.x = WIDTH + 20;
        }
    });

    if (invulnerable > 0) {
        invulnerable -= delta / 1000;
    }

    const currentRow = player.y;
    const lane = lanes.find(item => item.row === currentRow);

    if (lane && lane.type === "water") {
        const center = player.x * CELL + CELL / 2;

        const currentLog = logs.find(log =>
            log.y === currentRow * CELL &&
            center > log.x + 3 &&
            center < log.x + log.width - 3
        );

        if (currentLog) {
            player.x += currentLog.speed * delta * 0.035 / CELL;
        } else {
            loseLife();
            return;
        }
    }

    checkCollision();
}

function checkCollision() {
    if (invulnerable > 0) return;

    const px = player.x * CELL + 12;
    const py = player.y * CELL + 10;
    const pw = 36;
    const ph = 42;

    for (const car of cars) {
        if (
            py < car.y + 48 &&
            py + ph > car.y + 7 &&
            px < car.x + car.width &&
            px + pw > car.x
        ) {
            loseLife();
            return;
        }
    }

    if (player.x < -0.1 || player.x > COLS - 0.9) {
        loseLife();
    }
}

function loseLife() {
    if (invulnerable > 0) return;

    lives--;
    updateInfo();

    if (lives <= 0) {
        lives = 3;
        level = 1;
        updateInfo();
        createLevel();
        alert("¡Ups! Nonita se quedó sin vidas. Vamos a intentarlo otra vez.");
    } else {
        player.x = 4;
        player.y = 7;
        invulnerable = 1.5;
    }
}

function move(direction) {
    if (!gameRunning || questionOpen) return;

    if (direction === "up") player.y--;
    if (direction === "down") player.y++;
    if (direction === "left") player.x--;
    if (direction === "right") player.x++;

    player.x = Math.max(0, Math.min(COLS - 1, player.x));
    player.y = Math.max(0, Math.min(ROWS - 1, player.y));

    if (player.y === 0) {
        reachEnd();
    }

    draw();
}

function reachEnd() {
    gameRunning = false;
    questionOpen = true;

    const q = questions[level - 1];

    document.getElementById("questionLevel").textContent =
        "Nivel " + level + " completado";

    document.getElementById("questionCharacter").textContent = q.character;
    document.getElementById("questionText").textContent = q.question;
    document.getElementById("feedback").textContent = "";
    document.getElementById("nextButton").classList.add("hidden");

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, q);
        });

        answers.appendChild(button);
    });

    document.getElementById("questionScreen").classList.remove("hidden");
}

function checkAnswer(index, q) {
    const feedback = document.getElementById("feedback");
    const buttons = document.querySelectorAll("#answers button");

    if (index === q.correct) {
        feedback.textContent = q.right || "¡Muy bien! Sabía que podías hacerlo. ❤️";

        buttons.forEach(button => button.disabled = true);

        document.getElementById("nextButton").classList.remove("hidden");
    } else {
        if (q.wrongMessages) {
            feedback.textContent = q.wrongMessages[index];
        } else {
            feedback.textContent = q.wrong || "¡Casi! Inténtalo otra vez. 💜";
        }
    }
}

function nextLevel() {
    document.getElementById("questionScreen").classList.add("hidden");
    questionOpen = false;

    if (level >= 10) {
        document.getElementById("endingScreen").classList.remove("hidden");
        return;
    }

    level++;
    createLevel();
    gameRunning = true;
    lastTime = performance.now();
    animationId = requestAnimationFrame(gameLoop);
}

function gameLoop(timestamp) {
    if (!gameRunning) return;

    const delta = Math.min(timestamp - lastTime, 40);
    lastTime = timestamp;

    updateObjects(delta);
    draw();

    if (gameRunning) {
        animationId = requestAnimationFrame(gameLoop);
    }
}

function startGame() {
    level = 1;
    lives = 3;

    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("endingScreen").classList.add("hidden");
    document.getElementById("questionScreen").classList.add("hidden");

    createLevel();

    gameRunning = true;
    questionOpen = false;
    lastTime = performance.now();

    if (animationId) {
        cancelAnimationFrame(animationId);
    }

    animationId = requestAnimationFrame(gameLoop);
}

document.getElementById("startButton").addEventListener("click", startGame);

document.getElementById("nextButton").addEventListener("click", nextLevel);

document.getElementById("restartButton").addEventListener("click", startGame);

document.addEventListener("keydown", event => {
    const keys = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right"
    };

    if (keys[event.key]) {
        event.preventDefault();
        move(keys[event.key]);
    }
});

document.querySelectorAll(".mobile-controls button").forEach(button => {
    button.addEventListener("click", () => {
        move(button.dataset.move);
    });
});

let touchStartX = 0;
let touchStartY = 0;

canvas.addEventListener("touchstart", event => {
    const touch = event.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
}, { passive: true });

canvas.addEventListener("touchend", event => {
    const touch = event.changedTouches[0];

    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;

    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;

    if (Math.abs(dx) > Math.abs(dy)) {
        move(dx > 0 ? "right" : "left");
    } else {
        move(dy > 0 ? "down" : "up");
    }
}, { passive: true });

createLevel();
draw();
