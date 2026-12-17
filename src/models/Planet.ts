import {Point} from "../globals.js"

// Тіло помітної маси
//
export class Planet extends Point  {
    static G = 1

    vx: number
    vy: number
    m: number
    r: number
    color: string;
    
    constructor(x:number, y:number, vx:number, vy:number, m:number, r:number, color: string) { 
        super(x, y);      
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.m = m;
        this.r = r;
        this.color = color;  
    }


    // a - прискорення з боку зовнішньої сили
    step(ax:number, ay:number) {
        this.vx += ax;
        this.vy += ay;
                
        this.x += this.vx;
        this.y += this.vy;
    }

    // Прискорення від іншої планети
    accelFrom(other: Planet) {
        let dist = this.distTo(other);
        return {x: Planet.G * other.m * (other.x - this.x) / dist**3, 
                y: Planet.G * other.m * (other.y - this.y) / dist**3};
    }
}
