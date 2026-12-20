export const glo = 
{

    INTERVAL: 10,
    time: 0,      // time in ticks 

    
    Kvelo: 100,      // for velocity drawing
    Kg: 1000,        // for gravity range
}

export const doc = 
{
    canvas: <HTMLCanvasElement>document.getElementById("canvas"),
    canvas2: <HTMLCanvasElement>document.getElementById("canvas2"),
    
    runButton: <HTMLSpanElement>document.getElementById("runButton"), 
    info: <HTMLSpanElement>document.getElementById("info"),
    scaleRange: <HTMLSelectElement>document.getElementById("scaleRange"),

    // params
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
    
    // Відстань до іншої точки
    distTo(other: Point) {
        return Math.hypot(this.x - other.x, this.y - other.y);
    }
}

export function cursorPoint(event: MouseEvent): Point {
    const canvasRect = doc.canvas.getBoundingClientRect();
    return new Point( event.x - canvasRect.left,  event.y - canvasRect.top)
}
 

export function takeFocusOff() {
    doc.canvas.focus();
}
