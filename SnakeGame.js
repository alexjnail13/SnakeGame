const GAME_SPEED = 100;
const CANVAS_BORDER_COLOR = "black";
const CANVAS_BACKGROUND_COLOR = "white";
const SNAKE_COLOR = "lightgreen";
const SNAKE_BORDER_COLOR = "darkgreen";
const FOOD_COLOR = "red";
const FOOD_BORDER_COLOR = "darkred";

let snake = [
    {x: 150, y: 150},
    {x: 140, y: 150},
    {x: 130, y: 150},
    {x: 120, y: 150},
    {x: 110, y: 150}
];

let score = 0;
let foodX;
let foodY;
let dx = 10;
let dy = 0;
let changingDirection = false;
let gameRunning = true;

// Canvas setup
const gameCanvas = document.getElementById("gameCanvas");
const ctx = gameCanvas.getContext("2d");
gameCanvas.focus();

document.addEventListener("keydown", changeDirection);

startGame();

function startGame() {
    // Reset everything
    snake = [
        {x: 150, y: 150},
        {x: 140, y: 150},
        {x: 130, y: 150},
        {x: 120, y: 150},
        {x: 110, y: 150}
    ];
    score = 0;
    dx = 10;
    dy = 0;
    changingDirection = false;
    gameRunning = true;
    document.getElementById("score").innerHTML = score;

    createFood();
    main();
}

function main() {
    if (!gameRunning) return;

    setTimeout(function onTick() {
        changingDirection = false;
        clearCanvas();
        drawFood();
        advanceSnake();
        drawSnake();

        if (didGameEnd()) {
            gameOver();
            return;
        }

        main();
    }, GAME_SPEED);
}

function clearCanvas() {
    ctx.fillStyle = CANVAS_BACKGROUND_COLOR;
    ctx.strokeStyle = CANVAS_BORDER_COLOR;
    ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    ctx.strokeRect(0, 0, gameCanvas.width, gameCanvas.height);
}

function drawFood() {
    ctx.fillStyle = FOOD_COLOR;
    ctx.strokeStyle = FOOD_BORDER_COLOR;
    ctx.fillRect(foodX, foodY, 10, 10);
    ctx.strokeRect(foodX, foodY, 10, 10);
}

function advanceSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);

    const didEatFood = snake[0].x === foodX && snake[0].y === foodY;
    if (didEatFood) {
        score += 10;
        document.getElementById("score").innerHTML = score;
        createFood();
    } else {
        snake.pop();
    }
}

function didGameEnd() {
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }

    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x > gameCanvas.width - 10;
    const hitTopWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y > gameCanvas.height - 10;

    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall;
}

function gameOver() {
    gameRunning = false;
    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Game Over!", gameCanvas.width / 2, gameCanvas.height / 2 - 10);
    ctx.fillText("Press Enter to Play Again", gameCanvas.width / 2, gameCanvas.height / 2 + 20);

    document.addEventListener("keydown", restartHandler);
}

function restartHandler(event) {
    if (event.key === "Enter") {
        document.removeEventListener("keydown", restartHandler);
        startGame();
    }
}

function randomTen(min, max) {
    return Math.round((Math.random() * (max - min) + min) / 10) * 10;
}

function createFood() {
    do {
        foodX = randomTen(0, gameCanvas.width - 10);
        foodY = randomTen(0, gameCanvas.height - 10);
    } while (snake.some(part => part.x === foodX && part.y === foodY));
}

function drawSnake() {
    snake.forEach(drawSnakePart);
}

function drawSnakePart(snakePart) {
    ctx.fillStyle = SNAKE_COLOR;
    ctx.strokeStyle = SNAKE_BORDER_COLOR;
    ctx.fillRect(snakePart.x, snakePart.y, 10, 10);
    ctx.strokeRect(snakePart.x, snakePart.y, 10, 10);
}

function changeDirection(event) {
    if (changingDirection) return;
    changingDirection = true;

    const key = event.key;
    const goingUp = dy === -10;
    const goingDown = dy === 10;
    const goingRight = dx === 10;
    const goingLeft = dx === -10;

    if ((key === "ArrowLeft" || key === "A" || key === "a") && !goingRight) { dx = -10; dy = 0; }
    if ((key === "ArrowRight" || key === "D" || key === "d") && !goingLeft) { dx = 10; dy = 0; }
    if ((key === "ArrowUp" || key === "W" || key === "w") && !goingDown) { dx = 0; dy = -10; }
    if ((key === "ArrowDown" || key === "S" || key === "s") && !goingUp) { dx = 0; dy = 10; }
}
