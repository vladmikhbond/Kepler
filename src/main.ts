import { Space } from "./models/Space.js";  
import { View } from "./view/View.js";
import { Controller } from "./controller/Controller.js";
import { Planet } from "./models/Planet.js";
import { Rocket } from "./models/Rocket.js";
import { Nebula } from "./models/Nebula.js";
import { deserializeSpace, serializeSpace } from "./data.js";


const space = new Space();
//
// space.addPlanet(new Planet(500, 500, 0, 0, 1000, 50, "orange"))
// space.addPlanet(new Planet(800, 500, 0, 10, 1, 5, "blue"))
//
space.addPlanet(new Planet(100, 100, 1, 0, 100, 30, "red"))
space.addPlanet(new Planet(500, 500, 0, 0, 100, 30, "blue"))
space.addOrChangeRocket(new Rocket(3, space.planets[0], 5));
space.addOrChangeNebula(new Nebula(300, space.planets[1], 5, 300, 1, "polar"));

let ser = serializeSpace(space)
console.log(ser)

let space1 = deserializeSpace(ser)!;


//
const view = new View(space1);
export const controller = new Controller(space1, view);
export const KEY_PREFIX = "kepler.";

view.draw();

