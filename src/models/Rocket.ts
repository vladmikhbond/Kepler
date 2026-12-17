import { Planet } from "./Planet.js";

export class Rocket extends Planet  {
        mother: Planet
        startTime: number
        visible: boolean = false
        v: number

        constructor(v: number, mother: Planet, startTime: number) { 
            super(0, 0, 0, 0, 0, 1, "black"  );      
            this.mother = mother;
            this.startTime = startTime;
            this.v = v
        }

        start() {
            this.x = this.mother.x
            this.y = this.mother.y
            let V = Math.hypot(this.mother.x, this.mother.y)
            this.vx = this.mother.vx + this.v * this.mother.vx / V
            this.vy = this.mother.vy + this.v * this.mother.vy / V
            this.visible = true
        }



}