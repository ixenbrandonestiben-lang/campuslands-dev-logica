# Plantilla de solucion

## Analisis

- Entrada:
  - Un arreglo con la duración en minutos de varias películas de miedo.

- Proceso:
  - Validar que el arreglo no esté vacío.
  - Recorrer cada duración utilizando un ciclo.
  - Verificar si cada duración es divisible entre 2 mediante el operador módulo (`%`).
  - Clasificar cada película según el resultado de la divisibilidad.

- Salida:
  - Una lista indicando para cada película si su duración es par o impar.

## Reglas identificadas

1. La lista de duraciones no debe estar vacía.
2. Si una duración es divisible entre 2, se clasifica como par.
3. Si una duración no es divisible entre 2, se clasifica como impar.

## Pruebas

### Caso normal

Entrada:

Duraciones:

- 90
- 115
- 100
- 123

Resultado esperado:

90 → Par

115 → Impar

100 → Par

123 → Impar

### Caso borde

Entrada:

Duraciones:

[]

Resultado esperado:

No hay películas para evaluar.

## Explicacion final

La solución funciona porque primero verifica que existan datos para procesar. Luego recorre cada duración y utiliza el operador módulo para comprobar si el número es divisible entre dos. Dependiendo del resultado, clasifica cada película como de duración par o impar y presenta la información de forma organizada.

## Sugerencia

Convierte cada regla del problema en una condicion clara antes de programar.