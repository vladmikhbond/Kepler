import { glo, doc, Point, takeFocusOff, cursorPoint } from "../globals.js";
import { Nebula } from "../models/Nebula.js";
import {Planet} from "../models/Planet.js";
import { Rocket } from "../models/Rocket.js";
import { Space } from "../models/Space.js";
import { TraceMode, View } from "../view/View.js";
import { getParams} from "./params.js";
import { deserializeSpace, serializeSpace } from "../data.js";

export enum TimeMode {Stop, Play};
export enum CreateMode {Info, Planet, Rocket, Nebula};


export class Controller 
{
    space: Space;
    view: View;

    private _timer = 0;   // base field for timeMode property
    private _createMode = CreateMode.Planet;
    private _mousePos = new Point(0, 0);     // do not delete this!

    constructor(space: Space, view: View) {
        this.space = space;
        this.view = view;
        
        // set UI    
        this.timeMode = TimeMode.Stop;
        this.createMode = CreateMode.Planet;
        const ps = getParams(doc.infoParams);
        this.setModelSize(ps.h, ps.w);
        //
        this.addEventHandlers();
        this.addDataHandlers() 
        //
        doc.scaleRange.dispatchEvent(new Event("change"));
    }




    set timeMode(v: TimeMode) {
        if (v == TimeMode.Play) {
            this._timer = setInterval(() => {
                this.step();
            }, glo.INTERVAL);
        } else {
            clearInterval(this._timer);
            this._timer = 0;
        }
    }

    get timeMode(): TimeMode {
        return this._timer ? TimeMode.Play : TimeMode.Stop;
    }

    set createMode(value: CreateMode) 
    {
        let infoStyle = document.getElementById("infoParams")!.style;
        let planetStyle = document.getElementById("planetParams")!.style;
        let rocketStyle = document.getElementById("rocketParams")!.style;
        let nebulaStyle = document.getElementById("nebulaParams")!.style;
        
        infoStyle.display = planetStyle.display = rocketStyle.display = nebulaStyle.display = "none";

        // switch mouse handlers
        switch (value) {
            case CreateMode.Info:
                this.setInfoHandlers();
                infoStyle.display = "inline"; 
                break;
            case CreateMode.Planet:
                this.setPlanetHandlers();
                planetStyle.display = "inline";
                break;   
            case CreateMode.Rocket: 
                rocketStyle.display = "inline"; 
                break;
            case CreateMode.Nebula: 
                nebulaStyle.display = "inline"; 
                break;
        }
        this._createMode = value;
    }

    get createMode() {
        return this._createMode;
    }

    step() { 
        glo.time++;
        this.space.step()
        this.view.draw();
        // time indicator
        this.view.showTime(); 
    }

    addEventHandlers() 
    {
        // Start-stop the model time
        doc.runButton.addEventListener("click", () => 
        {
            this.timeMode = this.timeMode == TimeMode.Stop ? 
                            TimeMode.Play : 
                            TimeMode.Stop;
        });

        // Open help page
        document.getElementById("helpButton")!.addEventListener("click", () => 
        {
            window.open("help.html", "_blank")?.focus();
        });

        // Clear Space
        document.getElementById("clearButton")!.addEventListener("click", () => 
        {       
            this.space.clear();   
            this.timeMode = TimeMode.Stop;
            glo.time = 0;
            this.view.draw();
            this.view.clearTrace();
            this.view.showTime();
        });


        // Set Create Mode
        document.getElementById("createModeSel")!.addEventListener("change", (e: Event) =>
        {
            let str = (e.target as HTMLSelectElement).value;
            const key = str as keyof typeof CreateMode;
            this.createMode = CreateMode[key];
            // reset scale
            doc.scaleRange.value = "0";
            doc.scaleRange.dispatchEvent(new Event("change"));
        });       

        // Pretty mode: Draft-Beauty toggle 
        //
        document.getElementById("prettyModeCb")!.addEventListener("click", () => {
            this.view.prettyMode = 1 - this.view.prettyMode;
            this.view.draw();

        });  
        
        // Scale
        //
        doc.scaleRange.addEventListener("change", (e) => {
            glo.SCALE = +(<HTMLInputElement>(e.target)).value;
            this.view.clearTrace();
            this.view.draw();
        });  
        
        // Trace mode: Yes-No toggle
        document.getElementById("traceModeCb")!.addEventListener("click", () => {
            this.view.traceMode = 1 - this.view.traceMode;
            if (this.view.traceMode === TraceMode.No) {
                this.view.clearTrace();
            }
        });

        // Кey commands
        doc.canvas.addEventListener("keydown", (e) => {
            switch (e.key) {
                // step execution
                case '1':
                    this.timeMode = TimeMode.Stop;
                    this.step();
                    break;
                case 'Delete':
                    switch (this.createMode) {
                        case CreateMode.Planet:
                            if (this.space.selectedPlanet) {
                                this.space.deletePlanet(this.space.selectedPlanet);
                            }
                            break;
                        case CreateMode.Rocket:
                            if (this.space.selectedPlanet) {
                                this.space.deleteRocket(this.space.selectedPlanet);
                            }
                            break;
                        case CreateMode.Nebula:
                            if (this.space.selectedPlanet) {
                                this.space.deleteNebula(this.space.selectedPlanet);
                            }
                            break;
                    }   
                    this.view.draw();
                    break;
            }
        });

        // Info params keydown
        doc.infoParams.addEventListener("keydown", (e: KeyboardEvent) => 
        {   
            if (e.key == "Enter") {
                const ps = getParams(doc.infoParams);
                this.setModelSize(ps.h, ps.w);
                takeFocusOff();
            }      
        });  
 

        // Planet params keydown
        doc.planetParams.addEventListener("keydown", (e: KeyboardEvent) => 
        {   
            if (e.key == "Enter") {
                const ps = getParams(doc.planetParams);
                const planet = this.space.selectedPlanet;
                if (planet) {
                    if (ps.m != undefined ) planet.m = ps.m;
                    if (ps.vx != undefined ) planet.vx = ps.vx;
                    if (ps.vy != undefined) planet.vy = ps.vy;
                    if (ps.color != undefined ) planet.color = ps.color;
                }
                takeFocusOff();
                this.view.draw();
            }      
        });  

        // Rocket params keydown
        doc.rocketParams.addEventListener("keydown", (e: KeyboardEvent) => 
        {   
            if (e.key == "Enter") {
                const ps = getParams(doc.rocketParams);
                const mother = this.space.selectedPlanet;
                if (mother) {
                    this.space.addOrChangeRocket(new Rocket(ps.v, mother, ps.st));
                    takeFocusOff();
                    this.view.draw();
                }
            }      
        });  

        // Nebula params keydown
        doc.nebulaParams.addEventListener("keydown", (e: KeyboardEvent) => 
        {   
            if (e.key == "Enter") {
                const mother = this.space.selectedPlanet;
                if (mother) {
                    const ps = getParams(doc.nebulaParams);
                    if (ps) {
                        this.space.addOrChangeNebula(
                            new Nebula(ps.n, mother, ps.st, ps.nebulaR, ps.veloK, ps.distr));
                    }
                }
                takeFocusOff();
                this.view.draw();
            }      
        });  

    }

    // повертає серіалізовану модель у вигляді рядку JSON
    getCurrentModelAsJson(): string {  
        return serializeSpace(this.space);
    }

    // оновлює модель з рядку JSON
    setCurrentModelWithJson(jsonStr: string ) {
        const space = deserializeSpace(jsonStr);
        if (space) {
            Object.assign(this.space, space);
            this.timeMode = TimeMode.Stop;
            glo.time = 0;
            this.view.clearTrace();
            this.view.draw();
            this.view.showTime();    
        } else {
            console.error("Cannot desrialize JSON");
        }
    }

    addDataHandlers() 
    {
        const sceneSelect = <HTMLSelectElement>document.getElementById("sceneSelect");
        const sceneName = <HTMLInputElement>document.getElementById("sceneName");
        const saveSceneButton = <HTMLButtonElement>document.getElementById("saveSceneButton");
        const removeSceneButton = <HTMLButtonElement>document.getElementById("removeSceneButton");

        function fillSavedSelect() {
            const keys = Object.keys(localStorage);
            keys.sort();
            sceneSelect.innerHTML = "";
            // Add options to savedSelect element. One option for every key.
            keys.forEach((key) => {
                const option = document.createElement("option");
                option.value = key;
                option.textContent = key;
                sceneSelect.appendChild(option);
            });
        }

        // Зберегти сцену в базі даних
        //
        saveSceneButton.addEventListener("click", () => {
            if (!sceneName.value) 
                return;
            const script = this.getCurrentModelAsJson();          
            localStorage.setItem(sceneName.value, script);
            fillSavedSelect();
        });
        
        // Завантажити сцену з бази даних
        // 
        sceneSelect.addEventListener("click",   () => {
            let key = sceneSelect.selectedOptions[0].value;
            const val = localStorage.getItem(key);
            if (val) {
                this.setCurrentModelWithJson(val);

            } else {
                alert("This scene is not in the repository.");
            }
        });     
 
        // Видалити сцену з бази даних
        //
        removeSceneButton.addEventListener("click", () => {
            let key = sceneName.value;
            const val = localStorage.getItem(key);
            if (val) {
                localStorage.removeItem(key);
                fillSavedSelect();
                // Show the first scene
                if (sceneSelect.options.length > 0) {
                    sceneSelect.dispatchEvent(new Event("change"));
                }
            }

        });

        fillSavedSelect();
        this.view.draw();

    }

    setPlanetHandlers() 
    {
        // --------------- inner functions ---------------------

        // Do the planet selected and show its params
        // 
        const selectPlanet = (planet: Planet) => {
            this.space.selectedPlanet = planet;
            doc.planetParams.value = `m: ${planet.m}, color: '${planet.color}', ` + 
                    `vx: ${planet.vx.toFixed(2)},  vy: ${planet.vy.toFixed(2)}`;
        };
        // ----------------------------------------------------

        let shift = {x: 0, y: 0};              // зсув курсору миші від центра планети
        let planet: Planet | null = null;      // обрана планета
        let planetVelo: Planet | null = null;  // планета, чія швидкість обрана
        let isMousePressed = false;

        doc.canvas.onmousedown = (e) => {
            isMousePressed = true;
 
            const p = new Point(e.offsetX, e.offsetY);
            planetVelo = this.space.planetVeloAtPoint(p);
            if (planetVelo) {
                return;
            }
            
            planet = this.space.planetAtPoint(p);
            shift = {x: e.offsetX, y: e.offsetY};
            if (planet) {
                // в p0 вносим зсув курсора від центра планети
                shift = {x: planet.x - shift.x, y: planet.y - shift.y};
                selectPlanet(planet);
            }
            
        };

        doc.canvas.onmousemove = (e) => {
            let p = cursorPoint(e);
            this._mousePos = p;
            // change mouse cursor on velo
            doc.canvas.style.cursor = this.space.planetVeloAtPoint(p) ? "pointer" : "auto";

            if (!isMousePressed) 
                return;

            if (planetVelo) {
                planetVelo.vx = (p.x - planetVelo.x) / glo.Kvelo;
                planetVelo.vy = (p.y - planetVelo.y) / glo.Kvelo;
                this.view.draw();
                return;
            }
            if (planet) {
                planet.x = p.x + shift.x;
                planet.y = p.y + shift.y;
                this.view.draw();
                return;
            }
            // creating a new ball
            this.view.draw();
            this.view.drawGrayCircle(shift.x, shift.y, p);
        };

        doc.canvas.onmouseup = (e) => {
            // оновлюємо параметри планети
            if (planet) 
                selectPlanet(planet);
            if (planetVelo) 
                selectPlanet(planetVelo);

            if (!planet && !planetVelo) {
                let p = cursorPoint(e);
                let r = Math.hypot(shift.x - p.x, shift.y - p.y);
                // create a new planet with params
                if (r > 2) {
                    let ps = getParams(doc.planetParams);
                    const K = 0.1
                    let m = K * r * r | 0
                    let newPlanet = new Planet(shift.x, shift.y, 0, 0, m, r, ps.color);
                    this.space.planets.push(newPlanet);
                    selectPlanet(newPlanet);
                }
            }
            this.view.draw();
            isMousePressed = false;
        }

    }

    setInfoHandlers() {
        
          doc.canvas.onmousemove = (e) => {
              let a = this.space.accelAtPoint(new Point(e.offsetX, e.offsetY), null);
              let aScalar = Math.hypot(a.x, a.y).toFixed(3); 
              this.view.showInfo(`a=${aScalar} (${a.x.toFixed(1)}, ${a.y.toFixed(1)})`)
          }       
    }

    setModelSize(h: number, w: number) {
        document.documentElement.style.setProperty('--canvas-width', w+'px');
        document.documentElement.style.setProperty('--canvas-height', h+'px');
        doc.canvas.height = h;
        doc.canvas.width = w;
        doc.canvas2.height = h;
        doc.canvas2.width = w;
        this.view.draw();
    }


}

