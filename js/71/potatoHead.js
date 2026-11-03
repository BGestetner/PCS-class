const potato = document.querySelector('#potato');
const parts = document.querySelector('#parts');
let part = null;
let nextZIndex = 1;
potato.style.zIndex = 0;

parts.addEventListener('mousedown', (e) => {
    console.log(e);
    part = e.target;
    console.log(part);
    part.style.zIndex = nextZIndex++;
    window.addEventListener('mousemove', handleMouseMove);
    
});

function handleMouseMove(event) {
    console.log(event);
    part.style.left = `${event.clientX}px`;
    part.style.top = `${event.clientY}px`;
    console.log(`${event.clientX}px`, `${event}px`);
    window.addEventListener('mouseup', () => {
        window.removeEventListener('mousemove',handleMouseMove);
    
    });
};