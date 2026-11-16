const theCanvas = document.querySelector('#theCanvas');

const context = theCanvas.getContext('2d');

const SNAKE_SIZE = 64;

function sizeCanvas() {
    theCanvas.width = window.innerWidth - (window.innerWidth % SNAKE_SIZE);
    theCanvas.height = window.innerHeight - (window.innerHeight % SNAKE_SIZE);
}
sizeCanvas();
window.addEventListener('resize', sizeCanvas);

const snakeHead = document.createElement('img');
snakeHead.src = 'snakeHead.png';

const crashIcon = document.createElement('img');
crashIcon.src = 'crash.png';

let x = -SNAKE_SIZE;
let y = 0;
let direction = 'ArrowRight';
let score = 1000;

snakeHead.onload = () => {
    setInterval(() => {
        context.clearRect(0, 0, theCanvas.width, theCanvas.height);

        switch (direction) {
            case 'ArrowUp':
                y -= SNAKE_SIZE;
                break;
            case 'ArrowDown':
                y += SNAKE_SIZE;
                break;
            case 'ArrowLeft':
                x -= SNAKE_SIZE;
                break
            case 'ArrowRight':
                x += SNAKE_SIZE;
                break;
        }
        if (x > theCanvas.width - (SNAKE_SIZE)){
            handleCrash(x,y);
            
        };
        if(x < 0) {
            handleCrash(x, y);
        };
        if (y > theCanvas.height - (SNAKE_SIZE)) {
            handleCrash(x, y);
        };
        if(y < 0) {
            handleCrash(x, y);
        };

        function handleCrash(x,y) {
            console.log(`crash at ${x} ${y}`);
            context.drawImage(crashIcon, theCanvas.width / 2, theCanvas.height / 2); 
            let timer = 10;
            
            for (let timer = 10; timer++; timer > 0){
                setTimeout(() => {
                    context.fillStyle = 'red';
                    context.font = '40px Cursive';
                    const text = `Game Over.New game beginning in ${timer}`;
                    context.fillText(text, 100, 100);
                }, 1000);

            };
                
            
                setTimeout(()=>{
                    context.clearRect(0, 0, theCanvas.width, theCanvas.height)
                    restartGame();
                }, 10000);
            
           
        }

        context.drawImage(snakeHead, x, y);

        context.fillStyle = 'green';
        context.font = '32px Cursive';
        const scoreText = `Score: ${score}`;
        const metrics = context.measureText(scoreText);
        context.fillText(scoreText, (theCanvas.width - metrics.width) - 10, 36);
    }, 500);
};

window.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
        case 'ArrowDown':
        case 'ArrowLeft':
        case 'ArrowRight':
            direction = e.key;
            break;
        default:
            console.log(`${e.key} not processed`);
    }
});

function restartGame() {
     x = -SNAKE_SIZE;
     y = 0;
     direction = 'ArrowRight';
     score = 1000;
};
