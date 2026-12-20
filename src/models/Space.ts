import { glo, Point } from "../globals.js"; 
import { Nebula } from "./Nebula.js";

import {Planet} from "./Planet.js";
import { Rocket } from "./Rocket.js";


export class Space {
    planets: Planet[] = []
    rockets: Rocket[] = []
    nebulas: Nebula[] = []

    selectedPlanet: Planet | null = null
    
    // constructor() {
    //     this.clear()
    // }

    clear() {
        this.planets = [];
        this.selectedPlanet = null;
        this.rockets = [];
    }

    //#region Planet 
 
    addPlanet(planet: Planet) {
        this.planets.push(planet);
        this.selectedPlanet = planet;            
    } 

    deletePlanet(p: Planet) {
        let idx = this.planets.indexOf(p);
        if (idx != -1) {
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


    step() {

        // nebulas
        for (let nebula of this.nebulas) {
            if (nebula.startTime == glo.time) {
                nebula.start();
            } 
        }
        
        // rockets
        for (let rocket of this.rockets) {
            if (rocket.startTime == glo.time) {
                rocket.start();
            }
            let a = this.accelAtPoint(rocket, rocket.mother);
            rocket.step(a.x, a.y);
        }

        // planets
        for (let p of this.planets) {
            let ex = p.m ? p : (p as Rocket).mother 
            let a = this.accelAtPoint(p, ex);
            p.step(a.x, a.y);
        }   
    }

    // Прискорення, яке створюють в точці p всі планети, за викл. заданої 
    //
    accelAtPoint(p: Point, exPlanet: Planet) {
        let ax = 0, ay = 0;
        for (const planet of this.planets) {
            if (planet !== exPlanet) {             
                let dist = Math.hypot(exPlanet.x - planet.x, exPlanet.y - planet.y);
                ax += Planet.G * planet.m * (planet.x - p.x) / dist**3;
                ay += Planet.G * planet.m * (planet.y - p.y) / dist**3;     
            }
        }
        return {x: ax, y: ay};
    }

    
}

