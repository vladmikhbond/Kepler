import { Space } from "./models/Space.js";  
import { View } from "./view/View.js";
import { Controller } from "./controller/Controller.js";
import { Planet } from "./models/Planet.js";
import { Rocket } from "./models/Rocket.js";

 

const space = new Space();
//
space.addPlanet(new Planet(100, 100, 1, 0, 100, 30, "red"))
// space.addPlanet(new Planet(100, 200, 1, 0, 100, 30, "blue"))
space.addRocket(new Rocket(3, space.planets[0], 80));
//
const view = new View(space);
export const controller = new Controller(space, view);
export const KEY_PREFIX = "kepler.";

view.draw();
