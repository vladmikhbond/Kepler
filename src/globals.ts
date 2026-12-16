export const glo = 
{

    INTERVAL: 10,
    time: 0,      // time in ticks (1 sec = 1000/INTERVAL ticks)

    
    Kvelo: 100,      // for velocity drawing
    Kg: 1000,        // for gravity range

}

export const doc = 
{
    canvas: <HTMLCanvasElement>document.getElementById("canvas"),
    canvas2: <HTMLCanvasElement>document.getElementById("canvas2"),
    
    createModeButton: <HTMLSpanElement>document.getElementById("runButton"), 
    info: <HTMLSpanElement>document.getElementById("info"),
    // params
    infoParams: <HTMLInputElement>(document.getElementById("infoParams")),
    planetParams: <HTMLInputElement>(document.getElementById("planetParams")),

}
