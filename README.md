# CROCANTIA | Acuerdo Salarial 2026-2027

Calculadora de haberes para las categorías de la escala (Inspector, Conductor Guarda Único Media Distancia, Auxiliares de Administración y las seis categorías de Taller). Parte del último valor cobrado (octubre 2026) y aplica los aumentos acumulativos del acuerdo. Es una página web de un solo archivo, sin dependencias de compilación.

## Qué incluye

- Resumen general con sueldo vigente, último y próximo aumento, viático, bono y próxima fecha de pago.
- Evolución salarial (tabla comparativa y línea de tiempo) con variación acumulada.
- Calculadora de haberes: sueldo bruto, descuentos de ley (19 % fijo), sueldo neto, medio aguinaldo (SAC) de diciembre, viáticos, bonos y total estimado a cobrar.
- Feriados trabajados y horas extras al 50 % cargados a mano. (El plus vacacional está pausado.)
- Título secundario para las categorías de Administración (monto de la escala visible en Resumen general, no remunerativo, opcional con un tilde en la calculadora).
- Viático para conductores en dos versiones, unificado (almuerzo o cena) y completo (almuerzo/cena + desayuno/merienda); las demás categorías no muestran viáticos.
- Pestaña Gatillo inflación: seguimiento de la cláusula gatillo, con el IPC mensual del INDEC acumulado contra el aumento pactado y un semáforo. Los datos oficiales se cargan en `IPC_PUBLICADO` dentro de `index.html`.
- Valor de una jornada laboral: para conductores (sueldo neto + viáticos) ÷ servicios; para las demás categorías, sueldo neto ÷ 24 días. El sueldo neto estimado se resalta en celeste.
- Escalafón: 1 % del sueldo básico por cada año de antigüedad (solo se ingresan los años).
- Bonos y pagos especiales, calendario de pagos y cláusula de revisión por inflación.
- Botón para compartir el resumen por WhatsApp.
- Configuración editable de sueldos, aumentos, viáticos, bonos y fechas, con los valores originales del acuerdo conservados como referencia. Los cambios se guardan en el navegador (localStorage).

## Uso

Abrir `index.html` en un navegador. No requiere servidor.

## Aviso

Los resultados son estimaciones orientativas. La liquidación oficial puede presentar diferencias según los conceptos y descuentos particulares de cada trabajador.

## Autoría y derechos

CROCANTIA fue creada por **esojsiulonayom**, tejedor de destinos en movimiento. © 2026 esojsiulonayom. Todos los derechos reservados. Ver el archivo `LICENSE`.
