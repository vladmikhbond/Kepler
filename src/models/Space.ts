import { glo, Point } from "../globals.js"; 
import { Nebula } from "./Nebula.js";

import {Planet} from "./Planet.js";
import { Rocket } from "./Rocket.js";


export class Space {
    planets: Planet[] = []
    rockets: Rocket[] = []
    nebulas: Nebula[] = []

    selectedPlanet: Planet | null = null
    selectedRocket: Rocket | null = null
    
    // constructor() {
    //     this.clear()
    // }

    clear() {
        this.planets = [];
        this.selectedPlanet = null;
        this.rockets = [];
        this.selectedRocket = null;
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
            let dist = planet.distTo(p);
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
            const q = new Point(planet.x + planet.vx * glo.Kvelo, planet.y + planet.vy * glo.Kvelo)
            if (q.distTo(p) <= 3) {
                return planet;
            }
        }
        return null;
    }

    //#endregion Planet
    
    //#region Rocket

    addRocket(rocket: Rocket) {
        this.rockets.push(rocket);
        this.selectedRocket = rocket;
    }

    deleteRocket(rocket: Rocket) {
        let idx = this.rockets.indexOf(rocket);
        if (idx != -1) {
            this.rockets.splice(idx, 1);
            if (this.selectedRocket === rocket) {
                this.selectedRocket = null; 
            }
        }
    }

    //#endregion Rocket

    //#region Nebula

    addNebula(nebula: Nebula) {
        nebula.space = this;
        let oldNebula = this.nebulas.find(o => o.mother == nebula.mother)
        if (oldNebula) {
            Object.assign(oldNebula, nebula)
        } else {            
            this.nebulas.push(nebula);
        }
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

