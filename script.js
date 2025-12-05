const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 400;

// Valores escolhidos pelo jogador
let snakeColor = "#ff00cc";
let snakeShape = "round";
let snakeGlow = 8;

document.getElementById("startGame").addEventListener("click", () => {
    snakeColor = document.getElementById("snakeColor").value;
    snakeShape = document.getElementById("snakeShape").value;
    snakeGlow = document.getElementById("snakeGlow").value;

    // esconder menu / mostrar jogo
    document.getElementById("menu").style.display = "none";
    canvas.style.display = "block";

    startGame();
});

function startGame() {
    const box = 20;
    let snake = [{ x: 9 * box, y: 10 * box }];
    let direction = "RIGHT";

    let food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    document.addEventListener("keydown", event => {
        if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
        if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
        if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
        if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    });

    function drawSnakePart(x, y) {
        ctx.fillStyle = snakeColor;

        if (snakeShape === "round") {
            ctx.beginPath();
            ctx.roundRect(x, y, box, box, 6);
            ctx.shadowBlur = snakeGlow;
            ctx.shadowColor = snakeColor;
            ctx.fill();
        } 
        
        else if (snakeShape === "pixel") {
            ctx.shadowBlur = 0;
            ctx.fillRect(x, y, box, box);
        }

        else {
            ctx.shadowBlur = snakeGlow;
            ctx.shadowColor = snakeColor;
            ctx.fillRect(x, y, box, box);
        }
    }

    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // comida
        ctx.fillStyle = "#00ff88";
        ctx.fillRect(food.x, food.y, box, box);

        // cobra
        snake.forEach(part => drawSnakePart(part.x, part.y));

        let head = { x: snake[0].x, y: snake[0].y };

        if (direction === "UP") head.y -= box;
        if (direction === "DOWN") head.y += box;
        if (direction === "LEFT") head.x -= box;
        if (direction === "RIGHT") head.x += box;

        // comeu comida
        if (head.x === food.x && head.y === food.y) {
            food = {
                x: Math.floor(Math.random() * 20) * box,
                y: Math.floor(Math.random() * 20) * box
            };
        } else {
            snake.pop();
        }

        // game over
        if (
            head.x < 0 || head.x >= canvas.width ||
            head.y < 0 || head.y >= canvas.height
        ) {
            alert("💀 Fim de Jogo!");
            document.location.reload();
        }

        snake.unshift(head);
    }

    setInterval(gameLoop, 120);
}