# Plantilla de solucion

## Analisis

- Entrada:
  - Un arreglo con los costos de varios viajes.
  - La cantidad de viajes registrados.

- Proceso:
  - Validar que exista al menos un costo.
  - Recorrer el arreglo y sumar todos los valores.
  - Calcular el promedio de los costos.
  - Redondear el promedio a dos decimales utilizando `toFixed(2)`.

- Salida:
  - El promedio de los costos con dos decimales.

## Reglas identificadas

1. La lista de costos no debe estar vacía.
2. El promedio se obtiene sumando todos los costos y dividiendo entre la cantidad de elementos.
3. El resultado final debe mostrarse con dos decimales.

## Pruebas

### Caso normal

Entrada:

Costos:

- 350.5
- 420.75
- 389.2
- 410.4

Resultado esperado:

Promedio: 392.71

### Caso borde

Entrada:

Costos:

[]

Resultado esperado:

No hay costos para calcular el promedio.

## Explicacion final

La solución funciona porque primero verifica que existan datos para procesar. Después recorre el arreglo para obtener la suma de todos los costos, calcula el promedio y finalmente aplica un redondeo a dos decimales para presentar un resultado preciso y fácil de interpretar.

## Sugerencia

Convierte cada regla del problema en una condicion clara antes de programar.