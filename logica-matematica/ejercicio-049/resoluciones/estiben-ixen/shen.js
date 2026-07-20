function clasificarDuraciones(duraciones) {
    if (duraciones.length === 0) {
        return "No hay películas para evaluar.";
    }

    let resultado = [];

    for (let i = 0; i < duraciones.length; i++) {
        if (duraciones[i] % 2 === 0) {
            resultado.push(`${duraciones[i]} minutos -> Par`);
        } else {
            resultado.push(`${duraciones[i]} minutos -> Impar`);
        }
    }

    return resultado;
}

console.log("Caso normal:");
console.log(clasificarDuraciones([90, 115, 100, 123]));

console.log("");

console.log("Caso borde:");
console.log(clasificarDuraciones([]));

console.log("");

console.log("Caso adicional:");
console.log(clasificarDuraciones([88, 101, 140, 95]));