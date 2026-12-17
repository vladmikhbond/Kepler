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

    // Прискорення, яке створюють в точці planet всі планети, за викл. planet 
    //
    accelOfPlanet(planet: Planet) {
        let ax = 0, ay = 0;
        for (let other of this.planets) {
            if (other == planet)
                continue;
            let a = planet.accelFrom(other); 
            ax += a.x;
            ay += a.y;     
        }
        return {x: ax, y: ay};
    }

    //#endregion
       
    //#region for Rocket 


    // Прискорення, яке створюють в точці rocket всі планети, за викл. planet 
    //
    accelOfRocket(rocket: Rocket) {
        let ax = 0, ay = 0;
        for (let other of this.planets) {
            if (other == rocket.mother)
                continue;
            let a = rocket.accelFrom(other); 
            ax += a.x;
            ay += a.y;     
        }
        return {x: ax, y: ay};
    }

    //#endregion
       

    step() {
        // start of rockets
        for (let planet of this.planets) {
            let rocket = planet as Rocket;
            if (rocket && rocket.startTime == glo.time) {
                rocket.start();
            }
        }
        // step
        for (let p of this.planets) {
            let a = p instanceof Rocket ? 
                this.accelOfRocket(p) :
                this.accelOfPlanet(p);        
            p.step(a.x, a.y);
        }


        
    }
    
}

