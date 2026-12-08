const canvas = document.querySelector('#theCanvas');
const context = canvas.getContext('2d');
const color = document.querySelector('#color');
const size = document.querySelector('#size');
const createButton = document.querySelector('#create-button');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

createButton.addEventListener('click', () => {
    console.log(`${color.value} ball being created with a radius of ${size.value}`);
    const ball = new Ball(color.value, size.value);
    setInterval(() => {
        ball.movexy();
        // context.clearRect(0, 0, canvas.width, canvas.height);
        context.beginPath();
        context.fillStyle = ball.color;
        context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        context.fill();
        context.closePath();
    }, 10);
});

    



    class Ball {
        color = 'black';
        radius = 0;
        x = 10;
        y = 10;
        dx = 1;
        dy = 1;
        constructor(color, radius) {
            this.color = color;
            this.radius = radius;
        }

        movexy() {
            if (this.x < 0 ) {
                this.dx = -this.dx;
            };
            if (this.x > window.innerWidth) {
                this.dx = -this.dx;
            };
            if (this.y < 0 ) {
                this.dy = -this.dy;
            };
            if ( this.y > window.innerHeight) {
                this.dy = -this.dy;
            };
            this.x += this.dx;
            this.y += this.dy;
            // console.log(this.color, this.x, this.y);
        }
    }
