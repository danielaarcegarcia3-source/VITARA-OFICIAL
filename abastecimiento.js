/** Plan semanal para Gestión: cálculo local, no inventario ni prescripción. */
(() => {
  const V = window.Vitara;
  if (!V) return;
  const panel = document.createElement('section');
  panel.className = 'supply-planner';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'supply-title');
  panel.innerHTML = `<span class="eyebrow">SOLO EXPERIENCIA GESTIÓN / PLAN SEMANAL</span><h2 id="supply-title">¿Alcanza para esta semana?</h2><p id="supply-role">Para gestión de recursos: compara lo que tienes con lo que prevés usar en los próximos 7 días.</p><ol class="supply-steps"><li>Elige el recurso y una misma unidad.</li><li>Escribe cuántas unidades tienes y cuántas prevés usar en 7 días.</li><li>Si faltan, prepara una consulta y elige la sede antes de enviarla.</li></ol><form id="supply-form"><div class="supply-fields"><label>Recurso<input id="supply-resource" required maxlength="120" placeholder="Ej.: guantes de examen"></label><label>Unidad<select id="supply-unit"><option value="cajas">Cajas</option><option value="unidades">Unidades</option><option value="frascos">Frascos</option><option value="equipos">Equipos</option></select></label><label>¿Cuántas tienes?<input id="supply-stock" type="number" min="0" max="1000000" step="1" required placeholder="Ej.: 4"></label><label>¿Cuántas usarás en 7 días?<input id="supply-weekly" type="number" min="1" max="1000000" step="1" required placeholder="Ej.: 10"></label></div><button type="submit">Ver si alcanza →</button></form><output id="supply-result" aria-live="polite">Ejemplo: tienes 4 cajas y prevés usar 10 esta semana → faltarían 6 cajas.</output><button id="supply-prepare" type="button" hidden>Preparar consulta por lo que falta ↗</button><details class="supply-limits"><summary>Qué hace y qué no hace este cálculo</summary><p>Resta las existencias declaradas del uso previsto para 7 días, con un mínimo de cero. No consulta almacenes ni añade un margen de seguridad. No prescribe, compra, reserva ni autoriza traslados. No ingreses dosis, diagnósticos ni datos de pacientes. Nada se envía aquí: el operador de VITARA recibe la consulta solo cuando la confirmas en Solicitudes; no se envía automáticamente al hospital.</p></details>`;
  document.querySelector('.clinical-index').after(panel);
  const $ = s => panel.querySelector(s);
  let result;
  function invalidate() {
    result = null;
    $('#supply-prepare').hidden = true;
    $('#supply-result').textContent = 'Completa los datos y pulsa «Ver si alcanza». Nada se ha enviado.';
  }
  function role() {
    panel.hidden = V.store.get('g3.perfil', {})?.rol !== 'AGC';
    invalidate();
  }
  window.addEventListener('vitara:profile', role);
  window.addEventListener('vitara:session', role);
  role();
  $('#supply-form').addEventListener('input', invalidate);
  $('#supply-form').onsubmit = e => {
    e.preventDefault();
    if (panel.hidden || !$('#supply-form').reportValidity()) return;
    const stock = Number($('#supply-stock').value), weekly = Number($('#supply-weekly').value);
    const name = $('#supply-resource').value.trim(), unit = $('#supply-unit').value;
    if (!name || ![stock,weekly].every(Number.isSafeInteger)) return;
    const quantity = Math.max(0, weekly - stock);
    result = { name, quantity, unit };
    $('#supply-result').textContent = quantity > 10000
      ? `Faltarían ${quantity} ${unit}. Supera el límite de una consulta (10 000). Revisa tus cifras y la unidad; no recortamos la cantidad automáticamente.`
      : quantity === 0
        ? `Sí alcanza según tus datos: tienes ${stock} ${unit} y prevés usar ${weekly} en 7 días. No hace falta preparar una reposición con este cálculo.`
        : `Faltarían ${quantity} ${unit} esta semana: tienes ${stock} y prevés usar ${weekly}. Puedes preparar una consulta; aún no se ha enviado nada.`;
    $('#supply-prepare').hidden = quantity <= 0 || quantity > 10000;
  };
  $('#supply-prepare').onclick = () => {
    if (!result || panel.hidden) return;
    V.abrirVista('solicitudes', { item: result.name });
    document.querySelector('#sol-cantidad').value = String(result.quantity);
    document.querySelector('#sol-unidad').value = result.unit;
    document.querySelector('#sol-cat').value = result.unit === 'equipos' ? 'equipo' : 'otro';
    document.querySelector('#sol-pregunta').value = 'disponibilidad';
    document.querySelector('#sol-sede').focus();
  };
})();
