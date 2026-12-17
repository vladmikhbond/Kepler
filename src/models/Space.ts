import { glo, Point } from "../globals.js"; 

import {Planet} from "./Planet.js";


export class Space {
    planets: Planet[] = [];


    selectedPlanet: Planet | null = null;
    

    constructor(w: number, h: number) {
    }

    clear() {
        this.planets = [];
        this.selectedPlanet = null;
    }

    //#region  Planet Suit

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

    //#endregion
       
    step() {
        for (let planet of this.planets) {
            let a = this.accelOf(planet);        
            planet.step(a.x, a.y);
        }
    }
    
    // Прискорення, яке створюють всі планети, за викл. planet в точці planet
    //
    accelOf(planet: Planet) {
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
}

