export function getParams(el: HTMLInputElement)
{
    el.style.backgroundColor = "";
    try {
        return (new Function("", 
            `return {${el.value}};`
        ))();
    } catch {
        return errMesage("Grammar error", el);
    }
}


function errMesage(mes: string, el: HTMLInputElement) {
    alert (mes);
    el.style.backgroundColor = "pink";
    return null;
}
