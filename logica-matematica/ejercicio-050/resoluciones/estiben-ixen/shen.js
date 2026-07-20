function calcularPromedioCostos(costos) {
    if (costos.length === 0) {
        return "No hay costos para calcular el promedio.";
    }

    let suma = 0;

    for (let i = 0; i < costos.length; i++) {
        suma += costos[i];
    }

    let promedio = suma / costos.length;

    return `Promedio: ${promedio.toFixed(2)}`;
}

console.log("Caso normal:");
console.log(calcularPromedioCostos([350.5, 420.75, 389.2, 410.4]));

console.log("");

console.log("Caso borde:");
console.log(calcularPromedioCostos([]));

console.log("");

console.log("Caso adicional:");
console.log(calcularPromedioCostos([125.99, 240.5, 315.75, 199.8, 410.6]));