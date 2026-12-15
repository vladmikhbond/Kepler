import { glo } from "./globals.js"; 
import { Space } from "./models/Space.js";  
import { View } from "./view/View.js";
import { Controller } from "./controller/Controller.js";
import { getInfoParams} from "./controller/params.js";

 

const space = new Space(0, 0);
const view = new View(space);
export const controller = new Controller(space, view);
export const KEY_PREFIX = "kepler.";

view.draw();
