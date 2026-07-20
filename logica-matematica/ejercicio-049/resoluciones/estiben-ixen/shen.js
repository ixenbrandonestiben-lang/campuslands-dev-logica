const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim();
let data;
try { data = input ? JSON.parse(input) : null } catch (e) { data = null }
if (!data) {
  data = { items: ["ok","bloqueado"], prioridad: "alta", regla: "revisar bloqueados primero" }
}
const items = Array.isArray(data.items) ? data.items : [];
const regla = (data.regla || '').toLowerCase();
let accion = 'ninguna';
let motivo = '';
if (/bloquead/.test(regla)) {
  const found = items.find(i => /bloquead/i.test(String(i)));
  if (found) {
    accion = 'revisar ' + found;
    motivo = 'la regla prioriza riesgos antes de tareas normales.';
  } else {
    accion = 'ninguna';
    motivo = 'no se encontro ningun elemento bloqueado.';
  }
} else if (data.prioridad === 'alta' && items.length) {
  accion = 'atender ' + items[0];
  motivo = 'prioridad alta: se atiende el primer elemento.';
} else if (items.length) {
  accion = 'revisar ' + items[0];
  motivo = 'accion por defecto: revisar primer elemento.';
} else {
  accion = 'ninguna';
  motivo = 'sin datos de items.';
}
console.log(JSON.stringify({ accion, motivo }, null, 2));
