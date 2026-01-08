const game = document.getElementById("game");
const scoreText = document.getElementById("score");
const messageText = document.getElementById("message");

const boxSize = 20;
const boardSize = 400;

let snake;
let direction;
let apple;
let score;
let gameLoop = null;
let gameOverState = false;

// ---------- RESET GAME ----------
function resetGame() {
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];
    direction = "RIGHT";
    score = 0;
    gameOverState = false;
    scoreText.innerText = "Score: 0";
    messageText.innerText = "Use arrow keys to move. Press ENTER to restart.";
    placeApple();
    draw();
}

// ---------- DRAW ----------
function draw() {
    game.innerHTML = "";

    snake.forEach(part => {
        const div = document.createElement("div");
        div.className = "snake";
        div.style.left = part.x + "px";
        div.style.top = part.y + "px";
        game.appendChild(div);
    });

    const appleDiv = document.createElement("div");
    appleDiv.className = "apple";
    appleDiv.style.left = apple.x + "px";
    appleDiv.style.top = apple.y + "px";
    game.appendChild(appleDiv);
}

// ---------- MOVE ----------
function moveSnake() {
    if (gameOverState) return;

    let head = { ...snake[0] };

    if (direction === "RIGHT") head.x += boxSize;
    if (direction === "LEFT") head.x -= boxSize;
    if (direction === "UP") head.y -= boxSize;
    if (direction === "DOWN") head.y += boxSize;

    if (
        head.x < 0 || head.x >= boardSize ||
        head.y < 0 || head.y >= boardSize
    ) {
        endGame();
        return;
    }

    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return;
        }
    }

    snake.unshift(head);

    if (head.x === apple.x && head.y === apple.y) {
        score++;
        scoreText.innerText = "Score: " + score;
        placeApple();
    } else {
        snake.pop();
    }
}

// ---------- APPLE ----------
function placeApple() {
    apple = {
        x: Math.floor(Math.random() * (boardSize / boxSize)) * boxSize,
        y: Math.floor(Math.random() * (boardSize / boxSize)) * boxSize
    };
}

// ---------- GAME OVER ----------
function endGame() {
    gameOverState = true;
    clearInterval(gameLoop);
    messageText.innerText = "Game Over! Press ENTER to play again";
}

// ---------- INPUT ----------
document.addEventListener("keydown", e => {
    if (e.key === "Enter" && gameOverState) {
        clearInterval(gameLoop);
        resetGame();
        gameLoop = setInterval(gameTick, 200);
        return;
    }

    if (gameOverState) return;

    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

// ---------- LOOP ----------
function gameTick() {
    moveSnake();
    draw();
}

// ---------- START ----------
resetGame();
gameLoop = setInterval(gameTick, 200);
