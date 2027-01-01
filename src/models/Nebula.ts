import { glo } from "../globals.js";
import { Planet } from "./Planet.js";
import { Space } from "./Space.js";

//
export class Nebula 
{
    mother: Planet              // материнська планета 
    startTime: number           // час старту
    n: number                   // кількість чсток
    space: Space | null = null
    r: number                   // радіус туманності 
    k: number                   // частина часток, що обертаються протилежно
    
    constructor(n: number, mother: Planet, startTime: number, r=200, k=0.5) {   
        this.n = n    
        this.mother = mother;
        this.startTime = startTime;
        this.r = r;
        this.k = k;
    }


    start()
    {    
        let n = this.n
        let proto = this.mother
        let space = this.space;

        let pieces = Nebula.splitOnPieces(n, this.r, proto);

        // set init velocities
        let accels = Nebula.calcAccelerate(proto.m, this.r);

        for (let piece of pieces) {            
            let r = Math.sqrt(piece.x**2 + piece.y**2);
            let v = Math.sqrt(accels[r|0] * r);
            let angle = Math.atan2(piece.y, piece.x) + Math.PI / 2;

            let dir = Math.random() > this.k ? 1 : -1;                           
            piece.vx = dir * v * (Math.cos(angle));
            piece.vy = dir * v * (Math.sin(angle));
        }

        // find center of mass
        let msum = 0, mx = 0, my = 0, mvx = 0, mvy = 0; 
        for (let p of pieces) {
            mx += p.x * p.m;
            my += p.y * p.m;
            mvx += p.vx * p.m;
            mvy += p.vy * p.m;
            msum += p.m;

        }
        mx /= msum;
        my /= msum;
        mvx /= msum;
        mvy /= msum;
        
        // final places & velocities of pieces
        for (let piece of pieces) {
            piece.x += proto.x - mx;  
            piece.y += proto.y - my;
            piece.vx += proto.vx - mvx;  
            piece.vy += proto.vy - mvy;
            space?.addPlanet(piece);
        }

        this.space?.deletePlanet(this.mother);

    }


    static calcAccelerate(M:number, R:number):number[] 
    {
        let arr = new Array(R|0 + 1).fill(0);
        
        for (let p = 1; p <= R; p += 1) {
            arr[p] = doubleIntegralPolar(p);
        }
        return arr;

        // --------------- local function -------------------

        function doubleIntegralPolar(p:number):number 
        {
            const n = 200; // кількість вузлів обчис. решітки
            const dw = Math.PI / n;
            const dz = R / n;

            let force = 0;
            for (let w = 0; w < Math.PI; w += dw) 
            {
                let cosW = Math.cos(w + dw/2); 
                let p2cosW = 2 * p * cosW; 

                for (let z = 1; z < R; z += dz) {
                    let r = Math.sqrt(z**2 + p**2 -  z *  p2cosW);
                    if (r) {
                        let rx = p - z * cosW;
                        force += rx / r**3;
                    }
                } 
            } 
            const dm = M / n**2;    // тут dm збільшено вдвічі
            force *= dm * glo.G;

            // NOTE: negative values are forbidden (they are possible when n is too small)
            return force > 0 ? force : 0;
        }

    }

    static splitOnPieces(n: number, nebulaR: number, proto: Planet): Array<Planet> {
        let pieces: Array<Planet> = [];
        let m = proto.m / n;
        let r = proto.r / n**0.5;
        // Розподіл рівномірний по куту (від 0 до 2PI) і по відстані (від 0 до nebulaR)         
        while (n) 
        { 
            let dist = Math.random() * nebulaR;
            let angle = Math.random() * 2 * Math.PI;
            let x = dist * Math.cos(angle);
            let y = dist * Math.sin(angle);
            let piece = new Planet(x, y, 0, 0, m, r, proto.color);
            pieces.push(piece);
            n--;      
        }
        return pieces;
        
    }


}