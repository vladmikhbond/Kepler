import {doc} from "../globals.js"

export function getInfoParams()
{
    try {
        return (new Function("", 
            `return {${doc.infoParams.value}};`
        ))();
    } catch {
        return errMesage("Grammar error", doc.infoParams);
    }
}

export function getPlanetParams()
{
    try {
        return (new Function("", 
            `return {${doc.planetParams.value}};`
        ))();
    } catch {
        return errMesage("Grammar error", doc.planetParams);
    }
}

export function getRocketParams()
{
    try {
        return (new Function("", 
            `return {${doc.rocketParams.value}};`
        ))();
    } catch {
        return errMesage("Grammar error", doc.rocketParams);
    }
}



function errMesage(mes: string, el: HTMLInputElement) {
    alert (mes);
    el.style.backgroundColor = "pink";
    return null;
}
