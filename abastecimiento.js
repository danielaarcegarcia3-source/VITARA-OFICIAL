/** Estimación logística local. Nunca infiere stock real ni autoriza traslados. */
(() => {
  const V = window.Vitara;
  if (!V) return;
  const panel = document.createElement('section');
  panel.className = 'supply-planner';
  panel.setAttribute('aria-labelledby', 'supply-title');
  panel.innerHTML = `<span class="eyebrow">DEL CUIDADO A LA ACCIÓN / ABASTECIMIENTO</span><h2 id="supply-title">Anticipa una falta.<br>Prepara el siguiente paso.</h2><p id="supply-role"></p><p>Simula una reposición con tus propios datos. No consultamos almacenes: esta estimación no verifica existencias ni recomienda dosis. Usa unidades logísticas del mismo recurso, sin datos de pacientes.</p><form id="supply-form"><div class="supply-fields"><label>Recurso y unidad<input id="supply-resource" required maxlength="120" placeholder="Ej.: guantes, cajas"></label><label>Existencias declaradas<input id="supply-stock" type="number" min="0" max="1000000" step="1" required value="0"></label><label>Consumo diario declarado<input id="supply-daily" type="number" min="0.01" max="100000" step="0.01" required value="1"></label><label>Días hasta reposición<input id="supply-days" type="number" min="1" max="365" step="1" required value="7"></label></div><button type="submit">Calcular necesidad →</button></form><output id="supply-result" aria-live="polite">Completa el recurso y calcula para preparar una consulta. Sin envíos automáticos.</output><button id="supply-prepare" type="button" hidden>Preparar consulta de abastecimiento ↗</button><p><small>Fórmula: máximo entre cero y redondeo superior de (consumo diario × días − existencias). Sin margen de seguridad añadido. No es una orden de compra, transferencia ni reserva; el operador de VITARA recibe la consulta solo cuando la confirmas en Solicitudes.</small></p>`;
  document.querySelector('.clinical-index').after(panel);
  const $ = s => panel.querySelector(s);
  let result;
  function role() {
    const r = V.store.get('g3.perfil', {})?.rol;
    $('#supply-role').textContent = r === 'POSTA' ? 'Para personal de salud: documenta la necesidad logística antes de consultar al operador.' : r === 'AGC' ? 'Para gestión: estima la brecha declarada y prepara una consulta trazable, sin autorizar movimientos de inventario.' : 'Para ciudadanía: puedes preparar una consulta de un recurso. Si no conoces el consumo de una sede, no lo inventes: usa el formulario de Solicitudes directamente.';
  }
  window.addEventListener('vitara:profile', role);
  window.addEventListener('vitara:session', role);
  role();
  $('#supply-form').addEventListener('input', () => { result = null; $('#supply-prepare').hidden = true; $('#supply-result').textContent = 'Datos modificados. Vuelve a calcular.'; });
  $('#supply-form').onsubmit = e => {
    e.preventDefault();
    const stock = Number($('#supply-stock').value), daily = Number($('#supply-daily').value), days = Number($('#supply-days').value);
    const name = $('#supply-resource').value.trim();
    if (!name || ![stock,daily,days].every(Number.isFinite)) return;
    const quantity = Math.max(0, Math.ceil(daily * days - stock));
    result = { name, quantity };
    $('#supply-result').textContent = `Según tus datos: cobertura estimada ${(stock / daily).toFixed(1)} días. Necesidad estimada para ${days} días: ${quantity} unidades declaradas. ${quantity > 10000 ? 'Supera el límite del formulario (10 000). Revisa la unidad logística; no se recorta la cantidad automáticamente.' : quantity === 0 ? 'No aparece una brecha en este cálculo; no se prepara una reposición.' : 'Puedes preparar la consulta y elegir una sede antes de confirmar.'}`;
    $('#supply-prepare').hidden = quantity <= 0 || quantity > 10000;
  };
  $('#supply-prepare').onclick = () => {
    if (!result) return;
    V.abrirVista('solicitudes', { item: result.name });
    document.querySelector('#sol-cantidad').value = String(result.quantity);
    document.querySelector('#sol-unidad').value = 'unidades';
    document.querySelector('#sol-cat').value = 'otro';
    document.querySelector('#sol-pregunta').value = 'disponibilidad';
    document.querySelector('#sol-sede').focus();
  };
})();
