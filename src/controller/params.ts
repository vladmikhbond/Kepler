const infoParams = <HTMLInputElement>(document.getElementById("infoParams"));
const planetParams = <HTMLInputElement>(document.getElementById("planetParams"));


export function getInfoParams()
{
    try {
        return (new Function("", 
            `return {${infoParams.value}};`
        ))();
    } catch {
        return errMesage("Grammar error", infoParams);
    }
}

export function getPlanetParams()
{
    try {
        return (new Function("", 
            `return {${planetParams.value}};`
        ))();
    } catch {
        return errMesage("Grammar error", planetParams);
    }
}



function errMesage(mes: string, el: HTMLInputElement) {
    alert (mes);
    el.style.backgroundColor = "pink";
    return null;
}
