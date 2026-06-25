const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const ball = document.getElementById("ball");
const scoreDisplay = document.getElementById("score");

let score = 0;

function randomPosition() {
    const maxX = gameArea.clientWidth - ball.offsetWidth;
    const maxY = gameArea.clientHeight - ball.offsetHeight;

    ball.style.left = Math.random() * maxX + "px";
    ball.style.top = Math.random() * maxY + "px";
}

randomPosition();

function movePlayer(x, y) {
    const rect = gameArea.getBoundingClientRect();

    let posX = x - rect.left - player.offsetWidth / 2;
    let posY = y - rect.top - player.offsetHeight / 2;

    posX = Math.max(0, Math.min(posX, gameArea.clientWidth - player.offsetWidth));
    posY = Math.max(0, Math.min(posY, gameArea.clientHeight - player.offsetHeight));

    player.style.left = posX + "px";
    player.style.top = posY + "px";

    checkCollision();
}

function checkCollision() {
    const p = player.getBoundingClientRect();
    const b = ball.getBoundingClientRect();

    if (
        p.left < b.right &&
        p.right > b.left &&
        p.top < b.bottom &&
        p.bottom > b.top
    ) {
        score++;
        scoreDisplay.textContent = score;
        randomPosition();
    }
}

gameArea.addEventListener("mousemove", (e) => {
    movePlayer(e.clientX, e.clientY);
});

gameArea.addEventListener("touchmove", (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    movePlayer(touch.clientX, touch.clientY);
}, { passive: false });

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js");
    });
}