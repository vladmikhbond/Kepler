import { Planet } from "./Planet.js";
import { glo, Point } from "../globals.js"; 
import { Space } from "./Space.js";

//
export class Nebula {
        mother: Planet              // материнська планета 
        startTime: number           // час старту
        n: number
        space: Space | null = null
        
        constructor(n: number, mother: Planet, startTime: number) {   
            this.n = n    
            this.mother = mother;
            this.startTime = startTime;
        }

        start() {
            for (let i = 0; i < this.n; i++) {
                const x = Math.random() * 100 + this.mother.x;
                const y = Math.random() * 100 + this.mother.y;
                this.space?.addPlanet(new Planet(x, y, 0, 0, 1, 1, this.mother.color));
            }  
            this.space?.deletePlanet(this.mother);          
        }

}