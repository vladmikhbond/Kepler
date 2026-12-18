import { Space } from "./models/Space.js";  
import { View } from "./view/View.js";
import { Controller } from "./controller/Controller.js";
import { Planet } from "./models/Planet.js";
import { Rocket } from "./models/Rocket.js";

 

const space = new Space(0, 0);
//
space.planets.push(new Planet(100, 100, 1, 0, 100, 30, "red"))
// space.planets.push(new Planet(100, 200, 1, 0, 100, 30, "blue"))
space.planets.push(new Rocket(3, space.planets[0], 80));
//
const view = new View(space);
export const controller = new Controller(space, view);
export const KEY_PREFIX = "kepler.";

view.draw();
