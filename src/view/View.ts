import {glo, doc, Point} from "../globals.js";
import {Space} from "../models/Space.js";
import { Planet } from "../models/Planet.js";
import { Rocket } from "../models/Rocket.js";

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

    clearTrace() {
        const ctx2 = doc.canvas2.getContext("2d")!;
        ctx2.clearRect(0, 0, doc.canvas2.width, doc.canvas2.height);
    }

    draw() {
        const ctx = doc.canvas.getContext("2d")!;
        ctx.clearRect(0, 0, doc.canvas.width, doc.canvas.height);
        
        for (let p of this.space.planets) {
            this.drawPlanet(p);  
        }
        for (let p of this.space.rockets) {
            this.drawRocket(p);
        }
    }

    drawPlanet(p: Planet) {
        const ctx = doc.canvas.getContext("2d")!;
        ctx.lineWidth = p == this.space.selectedPlanet ? 2 : 1;
        ctx.strokeStyle = ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 2*Math.PI);

        if (this.prettyMode == PrettyMode.Beauty) {
            ctx.fill();
        } 
        else 
        {
            // velo
            const vx = p.x + p.vx * glo.Kvelo;
            const vy = p.y + p.vy * glo.Kvelo;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(vx, vy);
            ctx.fillRect(vx - 1, vy - 1, 2, 2);
            ctx.stroke();
        }
        this.drawTrace(p);
    }

    drawRocket(ro: Rocket) {
        const KVELO = 5;
        const ctx = doc.canvas.getContext("2d")!;
        ctx.beginPath();
        ctx.lineWidth = ro == this.space.selectedPlanet ? 2 : 1;
        ctx.fillStyle = "black";
        
        if (ro.visible) {
            // line
            ctx.beginPath();
            ctx.moveTo(ro.x, ro.y);
            ctx.lineTo(ro.x + ro.vx * KVELO, ro.y + ro.vy * KVELO);
            ctx.stroke();
            this.drawTrace(ro);
        } else {
            // circle
            ro.x = ro.mother.x;
            ro.y = ro.mother.y - 5;
            ctx.arc(ro.x - 2, ro.y, 2, 0, 2*Math.PI);
            ctx.fill();            
        }

    }
   
    drawTrace(p: Planet) {
        if (this.traceMode === TraceMode.Yes) {
            const ctx2 = doc.canvas2.getContext("2d")!;
            ctx2.fillStyle = "gray";
            ctx2.fillRect(p.x-0.5, p.y-0.5, 1, 1);
        }
    } 
 
    
    // -------------------- gray things -------------------

    // drawGrayLine(p0: Point, p: Point) {
    //     const ctx = <CanvasRenderingContext2D>doc.canvas.getContext("2d");
    //     ctx.strokeStyle = "gray";
    //     ctx.lineWidth = 1;
    //     ctx.beginPath();
    //     ctx.moveTo(p0.x, p0.y);
    //     ctx.lineTo(p.x, p.y);
    //     ctx.stroke();
    // }

    drawGrayCircle(x: number, y: number, p: Point) {
        const ctx = <CanvasRenderingContext2D>doc.canvas.getContext("2d");
        ctx.strokeStyle = "gray";
        ctx.lineWidth = 1;
        ctx.beginPath();        
        let r = Math.hypot(x - p.x, y - p.y)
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
