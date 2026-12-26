import { glo, Point, splashAnime } from "../globals.js"; 
import { Nebula } from "./Nebula.js";

import {Planet} from "./Planet.js";
import { Rocket } from "./Rocket.js";


export class Space {
    planets: Planet[] = []
    rockets: Rocket[] = []
    nebulas: Nebula[] = []

    selectedPlanet: Planet | null = null

    clear() {
        this.planets = [];
        this.selectedPlanet = null;
        this.rockets = [];
        this.nebulas = [];
    }

    //#region Planet 
 
    addPlanet(planet: Planet) {
        this.planets.push(planet);
        this.selectedPlanet = planet;            
    } 

    deletePlanet(p: Planet) {
        let idx = this.planets.indexOf(p);
        if (idx != -1) {
            this.deleteRocket(p);
            this.deleteNebula(p);
            this.planets.splice(idx, 1);
            if (this.selectedPlanet === p) {
                this.selectedPlanet = null; 
            }
        }
    }

    // Find a planet at a point
    //
    planetAtPoint(p: Point) {
        for (let planet of this.planets) {
            let dist = Math.hypot(planet.x - p.x, planet.y - p.y);
            if (dist < Math.max(5, planet.r) ) {
                return planet;
            }
        }
        return null;
    }

    // Find a planet which velocity is at a point
    //
    planetVeloAtPoint(p: Point) {
        for (let planet of this.planets) {
            let dist = Math.hypot(planet.x + planet.vx * glo.Kvelo - p.x, planet.y + planet.vy * glo.Kvelo - p.y);
            if (dist <= 3) {
                return planet;
            }
        }
        return null;
    }

    //#endregion Planet
    
    //#region Rocket

    addOrChangeRocket(rocket: Rocket) {
        let oldRocket = this.rockets.find(o => o.mother == rocket.mother)
        if (oldRocket) {
            Object.assign(oldRocket, rocket)
        } else {            
            this.rockets.push(rocket);
        }
    }

    deleteRocket(planet: Planet) {
        let rocket = this.rockets.find(r => r.mother == planet)
        if (!rocket) return;
        let idx = this.rockets.indexOf(rocket);
        if (idx != -1) this.rockets.splice(idx, 1);
    }



    //#endregion Rocket

    //#region Nebula

    addOrChangeNebula(nebula: Nebula) {
        nebula.space = this;
        let oldNebula = this.nebulas.find(o => o.mother == nebula.mother)
        if (oldNebula) {
            Object.assign(oldNebula, nebula)
        } else {            
            this.nebulas.push(nebula);
        }
    }

    deleteNebula(planet: Planet) {
        let nebula = this.nebulas.find(n => n.mother == planet)
        if (!nebula) return;
        let idx = this.nebulas.indexOf(nebula);
        if (idx != -1) this.nebulas.splice(idx, 1);
    }

    //#endregion Rocket

    elimPlanet() {
        
        const eats = (p1: Planet, p2: Planet) => {
            // p1 eliminate p2
            let mm = p1.m + p2.m;
            p1.r *= Math.sqrt(mm / p1.m);
            p1.vx = (p1.m * p1.vx + p2.m * p2.vx) / mm;
            p1.vy = (p1.m * p1.vy + p2.m * p2.vy) / mm;
            p1.m = mm;
            p1.hot = Math.sqrt(p2.m)
            this.deletePlanet(p2);
        }

        const D = 5
        for (let i = 0; i < this.planets.length - 1; i++) {
            let p1 = this.planets[i];
            for (let j = i + 1; j < this.planets.length; j++) {
                let p2 = this.planets[j];
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                if (dist < p1.r + p2.r + D) {
                    if (p1.m > p2.m)  {
                        eats(p1, p2);
                        j++;
                    } else {
                        eats(p2, p1);
                        i++;
                    }
                }
            }
        }   
    }

    elimRocket() {
        const D = 2
        for (let i = 0; i < this.rockets.length; i++) {
            let ro = this.rockets[i];
            if (!ro.isFlying) 
                continue;
            for (let pl of this.planets) {
                // if (pl == ro.mother)
                //     continue;

                let dx = pl.x - ro.x, dy = pl.y - ro.y;
                let dvx = pl.vx - ro.vx, dvy = pl.vy - ro.vy;
                if (dx * dvx + dy * dvy >= 0) // > 0 - точки віддаляються
                    continue;
    
                const dist = Math.hypot(ro.x - pl.x, ro.y - pl.y);
                if (dist < pl.r + D) {
                    this.rockets.splice(i, 1);
                    i++;
                    splashAnime(ro.x, ro.y);
                }
            }
        }   
    }

    step() {
        // поглинання планет
        this.elimPlanet();
        this.elimRocket();

        // start of nebulas
        for (let nebula of this.nebulas) {
            if (nebula.startTime == glo.time) {
                nebula.start(); 
            } 
        }
        
        // step and start of rockets
        for (let rocket of this.rockets) {
            if (rocket.startTime == glo.time) {
                rocket.start();
            }
            let ap = this.accelAtPoint(rocket, rocket.mother);
            // зіткнення  ракет
            // if (Math.hypot(ap.x, ap.y) > 0.1) {
            //     this.deleteRocket(rocket.mother);
            //     break;
            // }
            rocket.step(ap.x, ap.y);
        }

        // step of planets
        for (let p of this.planets) {
            let a = this.accelAtPoint(p, p);
            p.step(a.x, a.y);
        }   
    }

    // Прискорення, яке створюють в точці всі планети, за викл. додаткової 
    //
    accelAtPoint(point: Point, extraPlanet: Planet | null) {
        let ax = 0, ay = 0, aMax = 0, planetMax = null;

        for (const planet of this.planets) {
            if (planet !== extraPlanet) {             
                const dist = Math.hypot(point.x - planet.x, point.y - planet.y);
                const a = glo.G * planet.m / dist**2;
                ax += a * (planet.x - point.x) / dist;
                ay += a * (planet.y - point.y) / dist;
                if (a > aMax) {
                    aMax = a;
                    planetMax = planet;
                }     
            }
        }

        return {x: ax, y: ay, p: planetMax};
    }

}

