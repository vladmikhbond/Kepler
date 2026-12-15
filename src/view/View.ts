import {glo, doc} from "../globals.js";
import {Space} from "../models/Space.js";
import { Planet, Point } from "../models/Planet.js";


export enum PrettyMode {Draft, Beauty};
export enum TraceMode {No, Yes};

export class View 
{

    private space: Space;

    public prettyMode = PrettyMode.Draft;
    public traceMode = TraceMode.No;

    constructor(space: Space) {
        this.space = space;
    }

    // constructor(box: Space) {
    //     this.space = box;
    //     // modes from index.html
    //     let el = <HTMLInputElement>document.getElementById("prettyModeCb");
    //     this.prettyMode = el.checked ? PrettyMode.Beauty : PrettyMode.Draft;
    //     el = <HTMLInputElement>document.getElementById("traceModeCb");
    //     this.traceMode = el.checked ? TraceMode.Yes : TraceMode.No;
    // }

    // clearTrace() {
    //     const ctx2 = doc.canvas2.getContext("2d")!;
    //     ctx2.clearRect(0, 0, doc.canvas2.width, doc.canvas2.height);
    // }

    draw() {
        const ctx = doc.canvas.getContext("2d")!;
        ctx.clearRect(0, 0, doc.canvas.width, doc.canvas.height);
        
        for (let p of this.space.planets) {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.arc(p.x, p.y, p.r, 0, 2*Math.PI);
            ctx.fill();
        }
    }
   

    private drawPretty() {
        // TODO
    }    

    
    // -------------------- gray things -------------------

    drawGrayLine(p0: Point, p: Point) {
        const ctx = <CanvasRenderingContext2D>doc.canvas.getContext("2d");
        ctx.strokeStyle = "gray";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
    }

    drawGrayCircle(p0: Point, p: Point) {
        const ctx = <CanvasRenderingContext2D>doc.canvas.getContext("2d");
        ctx.strokeStyle = "gray";
        ctx.lineWidth = 1;
        ctx.beginPath();
        let x = p0.x, y = p0.y;
        let r = Math.hypot(p0.x - p.x, p0.y - p.y)
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        // print sum energy
        ctx.fillText("R = " + r, p.x, p.y );
    }

    // -----------------------------------------------------
    showTime() {        
        doc.info.innerHTML = `T=${glo.time}`;
    }   
}
