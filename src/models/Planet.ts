// Тіло помітної маси
//
export class Planet   {
    static G = 10    // стала гравітації Ньютона

    x: number
    y: number
    vx: number
    vy: number
    m: number
    r: number
    color: string;
    
    constructor(x:number, y:number, vx:number, vy:number, m:number, r:number, color: string) {       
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

}
