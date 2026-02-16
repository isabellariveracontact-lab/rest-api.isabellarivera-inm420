import './style.scss'


let curX : number = 0;
let curY : number = 0;
let tgX : number = 0;
let tgY : number = 0;

document.addEventListener("DOMContentLoaded", () => {
    const bubble: HTMLDivElement = document.querySelector<HTMLDivElement>(".gradient__interactive")!;
    
    function move(): void {
        
        curX += (tgX - curX) / 4;
        curY += (tgY - curY) / 2;
        
        bubble.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px) 
        translate(-50%, -50%)`
        
        requestAnimationFrame(():void => {
            move();
        });
    }
    
    window.addEventListener("mousemove", (event : MouseEvent) :void => {
        tgX = event.clientX
        tgY = event.clientY
    });
    
    move();
})