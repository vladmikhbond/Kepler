export const glo = 
{
    G: 0.5,    // стала гравітації Ньютона
    INTERVAL: 10,
    time: 0,         // time in ticks   
    Kvelo: 25,      // for velocity drawing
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

