'use strict';
const form = document.getElementById('contact-form');
if (form) {
  const allowed = new Set(['Llaves', 'Cerraduras', 'Coordinación de un trabajo', 'Otra consulta']);
  form.hidden = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const motivo = document.getElementById('motivo').value;
    if (!allowed.has(motivo)) return;
    const detalle = document.getElementById('detalle').value.trim().slice(0, 400);
    const texto = `Hola, quisiera consultar a Cerrajería Nito por: ${motivo}.${detalle ? ` ${detalle}` : ''}`;
    const destino = `https://wa.me/5493814749567?text=${encodeURIComponent(texto)}`;
    window.open(destino, '_blank', 'noopener,noreferrer');
  });
}
