import { glo, Point } from "../globals.js"; 

import {Planet} from "./Planet.js";
import { Rocket } from "./Rocket.js";


export class Space {
    planets: Planet[] = [];


    selectedPlanet: Planet | null = null;
    

    constructor(w: number, h: number) {
    }

    clear() {
        this.planets = [];
        this.selectedPlanet = null;
    }

    //#region for Planet 

    deletePlanet(p: Planet) {
        let idx = this.planets.indexOf(p);
        if (idx === -1)
            return;
        this.planets.splice(idx, 1);
        if (this.selectedPlanet === p) {
            this.selectedPlanet = null; 
        }       
    }


    // find a planet under point
    planetUnderPoint(p: Point) {
        for (let planet of this.planets) {
            let dist = planet.distTo(p);
            if (dist < Math.max(5, planet.r) ) {
                return planet;
            }
        }
        return null;
    }

    // find a ball which velocity is under a point
    planetVeloUnderPoint(p: Point) {
        for (let planet of this.planets) {
            const q = new Point(planet.x + planet.vx * glo.Kvelo, planet.y + planet.vy * glo.Kvelo)
            if (q.distTo(p) <= 3) {
                return planet;
            }
        }
        return null;
    }

    // Прискорення, яке створюють в точці p всі планети, за викл. однієї 
    //
    accelAtPoint(p: Point, exPlanet: Planet) {
        let ax = 0, ay = 0;
        for (let other of this.planets) {
            if (other == exPlanet || ! other.m )
                continue; 
            let dist = p.distTo(other);
            ax += Planet.G * other.m * (other.x - p.x) / dist**3;
            ay += Planet.G * other.m * (other.y - p.y) / dist**3;     
        }
        return {x: ax, y: ay};
    }



    //#endregion
       
    //#region for Rocket

    //#endregion
       

    step() {
        // start of rockets
        for (let p of this.planets) {
            if (p instanceof Rocket && p.startTime == glo.time) {
                p.start();
            }
        }

        // step
        for (let p of this.planets) {
            let ex = p.m ? p : (p as Rocket).mother 
            let a = this.accelAtPoint(p, ex);
            p.step(a.x, a.y);
        }   
    }
    
}

