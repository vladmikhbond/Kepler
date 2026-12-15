import { glo } from "../globals.js"; 

import {Planet, Point} from "./Planet.js";


export class Space {
    height = 0;
    width = 0;
    planets: Planet[] = [];


    selectedPlanet: Planet | null = null;
    

    // deleteSelected(mode: CreateMode) {
    //     if (mode == CreateMode.Plnet && this.selectedPlanet) {
    //         this.deletelanet(this.selectedPlanet);
    //     }
    // }

    constructor(w: number, h: number) {
        this.width = w;
        this.height = h; 
    }

    clear() {
        this.planets = [];
        this.selectedPlanet = null;
    }

//#region  Planet Suit

    deletelanet(p: Planet) {
        let idx = this.planets.indexOf(p);
        if (idx === -1)
            return;
        this.planets.splice(idx, 1);
        if (this.selectedPlanet === p) {
            this.selectedPlanet = null; 
        }       
    }

    // clearLostBalls() {
    //     for (let i = this.balls.length; i >= 0; i--) {
    //         let b = this.balls[i];
    //         if (b.x < -b.radius || b.x > this.width + b.radius ||
    //             b.y < -b.radius || b.y > this.height + b.radius)
    //             this.balls.splice(i, 1);
    //     }
    //     for (let i = this.links.length; i >= 0; i--) {
    //         let link = this.links[i];
    //         if (this.balls.indexOf(link.b1) === -1 || this.balls.indexOf(link.b2) === -1)
    //             this.links.splice(i, 1);
    //     }
    // }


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

    accelOf(planet: Planet) {
        let x = 0, y = 0;
        for (let other of this.planets) {
            if (other == planet)
                continue;
            let a = planet.accelFrom(other); 
            x += a.x;
            y += a.y;     
        }
        return {x, y};
    }
}

