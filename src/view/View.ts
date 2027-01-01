import {glo, doc, Point} from "../globals.js";
import {Space} from "../models/Space.js";
import { Planet } from "../models/Planet.js";
import { Rocket } from "../models/Rocket.js";

export enum PrettyMode {Draft, Beauty};
export enum TraceMode {No, Yes};

export class View 
{    
    private space: Space
    private ctx = doc.canvas.getContext("2d")!
    private ctx2 = doc.canvas2.getContext("2d")!

    public prettyMode = PrettyMode.Draft
    public traceMode = TraceMode.No

    constructor(space: Space) {
        this.space = space;
    }

    clearTrace() {
        this.ctx2.clearRect(0, 0, doc.canvas2.width, doc.canvas2.height);
    }

    /**
     * Трансформація канвасу при масштабуванні.
     * @param canvas Канвас, який потрібно трансформувати.
     */
    transformation(canvas: HTMLCanvasElement) {
        const ctx = canvas.getContext("2d")!
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        ctx.translate(cx, cy);
        let q = 2**-glo.SCALE;
        ctx.scale(q, q);
        ctx.translate(-cx, -cy);
    }
    
    
    draw() {
        this.ctx.clearRect(0, 0, doc.canvas.width, doc.canvas.height);

        this.ctx.save()
        this.transformation(doc.canvas);

        for (let lanet of this.space.planets) {
            this.drawPlanet(lanet);  
        }
        for (let rocket of this.space.rockets) {
            this.drawRocket(rocket);
        }
        this.ctx.restore();
    }

    drawPlanet(p: Planet) {
        const ctx = this.ctx;
        ctx.lineWidth = p == this.space.selectedPlanet ? 2 : 1;
        ctx.strokeStyle = ctx.fillStyle = p.color;

        // The scaling of the planet's radius is less than the scaling of space.
        const r = p.r * (1.5**glo.SCALE)

        // If planet is hot its radius is vibrating 
        let dr =  p.hot * (-1)**(glo.time/5 |0)


        ctx.beginPath();
        ctx.arc(p.x, p.y, r + dr, 0, 2*Math.PI);
        if (this.prettyMode == PrettyMode.Beauty) {
            ctx.fill();
        } 
        else 
        {
            // draw velo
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
        const KVELO = 8;
        const ctx = this.ctx;

        ctx.beginPath();        
        if (ro.isFlying) {
            // line
            ctx.lineWidth = 2 * 1.5**glo.SCALE;
            ctx.strokeStyle = "black";

            // Define the rocket size
            let v = Math.hypot(ro.vx, ro.vy);
            if (v == 0) v = 1;
            // The scaling of the rocket's size is less than the scaling of space.
            v /= 1.5**glo.SCALE;
            let x = ro.x + ro.vx / v * KVELO;
            let y = ro.y + ro.vy / v * KVELO;

            ctx.moveTo(ro.x, ro.y);
            ctx.lineTo(x, y);
            ctx.stroke();

            this.drawTrace(ro);
        } else {
            // circle
            ctx.fillStyle = "black";
            ro.x = ro.mother.x;
            ro.y = ro.mother.y - 5;
            ctx.arc(ro.x - 2, ro.y, 2, 0, 2*Math.PI);
            ctx.fill();            
        }
    }
   
    drawTrace(p: Planet) {
        if (this.traceMode === TraceMode.Yes) {
            this.ctx2.save();
            this.ctx2.strokeStyle = "gray";
            this.transformation(doc.canvas2);
            this.ctx2.lineWidth = 2**glo.SCALE; // постійна товщина траси  
            this.ctx2.beginPath();
            this.ctx2.moveTo(p.x - p.vx, p.y - p.vy);
            this.ctx2.lineTo(p.x, p.y);
            this.ctx2.stroke();
            this.ctx2.restore();
        }
    } 
 
    
    // -------------------- gray things -------------------

    drawGrayCircle(x: number, y: number, p: Point) {
        const ctx = this.ctx;
        ctx.strokeStyle = "gray";
        ctx.lineWidth = 1;

        ctx.beginPath();        
        let r = Math.hypot(x - p.x, y - p.y)
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        //
        ctx.strokeText("R = " + r.toFixed(0), p.x + 5, p.y -5 );
    }

    // --------------------------- DOM --------------------------
    showTime() {        
        doc.info.innerHTML = `T=${glo.time}`;
    }

    showInfo(s: string) {        
        doc.info.innerHTML = s;
    } 
    

}
