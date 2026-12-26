export const glo = 
{
    G: 0.5,          // стала гравітації Ньютона
    INTERVAL: 10,    // time interval between steps
    time: 0,         // time in ticks  
    
    SCALE: 0,        // двійковий логарифм масштабу зображення на канвасі (0, 1, ...)
    Kvelo: 25,       // for velocity drawing
}

export const doc = 
{
    canvas: <HTMLCanvasElement>document.getElementById("canvas"),
    canvas2: <HTMLCanvasElement>document.getElementById("canvas2"),
    
    runButton: <HTMLSpanElement>document.getElementById("runButton"), 
    info: <HTMLSpanElement>document.getElementById("info"),
    scaleRange: <HTMLSelectElement>document.getElementById("scaleRange"),

    // params input
    infoParams: <HTMLInputElement>(document.getElementById("infoParams")),
    planetParams: <HTMLInputElement>(document.getElementById("planetParams")),
    rocketParams: <HTMLInputElement>(document.getElementById("rocketParams")),
    nebulaParams: <HTMLInputElement>(document.getElementById("nebulaParams")),
       
}

//
export class Point {
    x: number;
    y: number;
    
    constructor(x:number, y:number) {
        this.x = x;
        this.y = y;
    }
}

export function cursorPoint(event: MouseEvent): Point {
    const canvasRect = doc.canvas.getBoundingClientRect();
    return new Point( event.x - canvasRect.left,  event.y - canvasRect.top)
}
 

export function takeFocusOff() {
    doc.canvas.focus({ preventScroll: true });
}

//----------------------------------------------------------
export function splashAnime(x: number, y: number) {
    const ctx = doc.canvas.getContext("2d")!
     
    for(let t = 0; t<10; t++) {
        setTimeout(() =>{
            let r = t * 2;
            ctx.beginPath();
            ctx.fillStyle = t % 2 ? "red" : "yellow";
            ctx.arc(x + r, y, r, 0, 2*Math.PI);
            ctx.fill()
        }, t*10);
    }
}