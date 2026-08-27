const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('themeColor');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
}

function getThemeIntensity(hex) {
    const rgb = hexToRgb(hex);

    const intensities = [0.35, 0.5, 0.65, 0.8, 1.0];
    const factor = intensities[random(0, intensities.length - 1)];

    return `rgb(
        ${Math.floor(rgb.r * factor)},
        ${Math.floor(rgb.g * factor)},
        ${Math.floor(rgb.b * factor)}
    )`;
}
function Ball(x, y, velX, velY, color, size, shape) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
    this.color = color;
    this.size = size;
    this.shape = shape;
}

Ball.prototype.draw = function() {
    ctx.beginPath();
    ctx.fillStyle = this.color;

    if (this.shape === 0) {
        ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    } else if (this.shape === 1) {
        ctx.rect(this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
    } else {
        ctx.moveTo(this.x, this.y - this.size);
        ctx.lineTo(this.x + this.size, this.y + this.size);
        ctx.lineTo(this.x - this.size, this.y + this.size);
        ctx.closePath();
    }

    ctx.fill();
};

Ball.prototype.update = function() {
    if ((this.x + this.size) >= width) this.velX = -(Math.abs(this.velX));
    if ((this.x - this.size) <= 0) this.velX = Math.abs(this.velX);
    if ((this.y + this.size) >= height) this.velY = -(Math.abs(this.velY));
    if ((this.y - this.size) <= 0) this.velY = Math.abs(this.velY);

    this.x += this.velX;
    this.y += this.velY;
};

Ball.prototype.collisionDetect = function() {
    for (let j = 0; j < balls.length; j++) {
        if (!(this === balls[j])) {
            const dx = this.x - balls[j].x;
            const dy = this.y - balls[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < this.size + balls[j].size) {
                this.color = getThemeIntensity(colorPicker.value);
                balls[j].color = getThemeIntensity(colorPicker.value);
            }
        }
    }
};

let balls = [];

function init() {
    balls = [];
    const theme = colorPicker.value;

    while (balls.length < 30) {
        let size = random(10, 20);

        let ball = new Ball(
            random(size, width - size),
            random(size, height - size),
            random(-5, 5) || 2,
            random(-5, 5) || 2,
            getThemeIntensity(theme),
            size,
            random(0, 2)
        );

        balls.push(ball);
    }
}

function loop() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < balls.length; i++) {
        balls[i].draw();
        balls[i].update();
        balls[i].collisionDetect();
    }

    requestAnimationFrame(loop);
}

colorPicker.oninput = function() {
    const theme = colorPicker.value;
    balls.forEach(ball => {
        ball.color = getThemeIntensity(theme);
    });
};

window.onresize = function() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
};

init();
loop();