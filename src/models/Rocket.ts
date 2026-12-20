import { Planet } from "./Planet.js";
import { glo } from "../globals.js"; 

// Тіло без маси
//
export class Rocket extends Planet  {
        mother: Planet              // материнська планета 
        startTime: number           // час старту
        v: number                   // скалярна швидкість відносно планети

        constructor(v: number, mother: Planet, startTime: number) { 
            super(0, 0, 0, 0, 0, 1, "black"  );      
            this.mother = mother;
            this.startTime = startTime;
            this.v = v;
        }

        get visible() {
            return this.startTime < glo.time;
        }

        start() {
            this.x = this.mother.x;
            this.y = this.mother.y;
            let motherV = Math.hypot(this.mother.vx, this.mother.vy);
            if (motherV == 0) {
                this.vx = this.v;
                this.vy = 0;
            } else {
                this.vx = this.mother.vx + this.v * this.mother.vx / motherV;
                this.vy = this.mother.vy + this.v * this.mother.vy / motherV;
            }
        }

}