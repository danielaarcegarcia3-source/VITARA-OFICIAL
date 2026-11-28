## 2026-11-27 · Casillas de Google completadas automáticamente

Se separa la conexión/autocompletado en `google-acceso.js`, independiente del módulo de áreas guiadas. Al recibir la identidad verificada se escriben directamente correo y nombre antes de notificar a otras capas; se conserva un alias elegido, pero no se deja vacío el usuario cuando no se escribió antes de conectar. Si el proveedor no entrega nombre, se propone la parte local de su correo verificado. El retorno que no recupera una cookie válida muestra un diagnóstico explícito, no anuncia una conexión sin datos.

Prueba nueva del recorrido exacto: pulsar Continuar con Google con **ambas casillas vacías**, volver, comprobar ambos valores y recargar, en escritorio y móvil y con áreas guiadas no disponibles. **16/16** OAuth/retorno aprobadas, `/tmp/vitara-google-casillas-final.log`; las siete pruebas de experiencia/intro también aprobaron en la pasada dirigida previa. Build y diff-check aprobados. Proveedor simulado, sin prueba real ni despliegue público certificado. Estos cambios están en la rama de trabajo: la web pública necesita desplegar esta versión.

---

## 2026-11-27 · Retorno de Google sin perder el acceso

- El retorno OAuth (éxito, cancelación o error) y las recargas del formulario pendiente omiten la bienvenida; se evita el destello de la intro desde el primer render. Las visitas nuevas y la repetición voluntaria mantienen la animación.
- Nuevo `acceso-retorno.js`: borrador en `sessionStorage` de usuario, correo escrito, experiencia, selección de sincronización y panel de privacidad; caducidad lógica de 24 horas. Se limpia al entrar, cerrar sesión o borrar datos locales. No contiene tokens, contraseñas ni marca de correo verificado. La respuesta tardía no reemplaza campos que el usuario acaba de editar.
- El botón envía esos campos por POST al origen configurado del callback, no por query string ni al proveedor. Cookie de borrador firmada `HttpOnly`, `SameSite=Lax`, `Secure` en HTTPS, 10 minutos; se entrega una vez al consultar la sesión. Solo se admiten campos acotados/roles conocidos y cuerpos de hasta 4096 bytes. La CSP permite el destino configurado y Google. La excepción de origen es exclusiva de navegación de formulario a `/api/google/start`: no habilita CORS/fetch externo, otras API ni permisos.
- Se conserva OAuth Authorization Code + PKCE, estado y cookie ligados, verificación del proveedor y cookie de identidad de un día. El borrador jamás acredita identidad ni sincroniza solo. El correo verificado prevalece sobre el escrito; hay confirmación explícita de Entrar. Un reintento fallido no borra una identidad anterior aún vigente. No se cambian ni crean credenciales privadas.
- **26/26 pruebas dirigidas**: `google-retorno`, `google-auth`, `acceso-experiencia`, `intro-sesion`, `inicio-restaurado`, `cierres-bienvenida`; log `/tmp/vitara-google-retorno-final.log`. Incluyen retorno exitoso simulado, cancelación, configuración pendiente, fallo de red, recarga, móvil, POST entre localhost/127.0.0.1, cookies reales de borrador, rechazo de CORS externo, manipulación/caducidad/límites del borrador y conservación de identidad previa. El proveedor externo se simula: no es un inicio real de Google.
- Servicios **34**, seguridad **102**, activos **70 + 25 texturas SHA-256**, build y diff-check aprobados. No se ejecutan toda la suite UI, PostgreSQL ni despliegue remoto. Pendiente del propietario: comprobar OAuth con una cuenta autorizada en el dominio público y las variables privadas ya configuradas. No se certifica la configuración de Google Cloud ni disponibilidad del proveedor.

---

## 2026-11-27 · Retirada de Mi próxima gestión

Petición expresa del propietario: eliminar la opción mostrada, sin sustituto. Se eliminan `gestion-personal.js` y CSS, sus cargas y selectores residuales. No hay formulario de fecha, calendario ni lista de gestiones en ninguna experiencia. Solicitudes, entrevista, ADN y catálogo se conservan. Los datos antiguos no se leen; Privacidad mantiene su borrado general de claves `vitara.*`, sin borrar preferencias o consultas ajenas de forma automática.

Documentación, guion y tarjeta ya no presentan la herramienta; el tramo correspondiente pasa a revisar el formulario de Solicitudes existente, sin cambiar frases de Zoe/Rafael. PDF regenerados. **5/5 pruebas dirigidas** aprobadas (`inicio-restaurado`, `adn-catalogo`), `/tmp/vitara-retira-gestiones.log`. No se repite suite completa. Build y diff-check comprobados.

---

## 2026-11-27 · Entrevista profesional aportada por el propietario

- Se ejecutó `git fetch origin` y se localizaron en `origin/main` los dos archivos subidos por el propietario: `images (2).png` y `redpandacompress_WhatsApp Video 2026-11-28 at 1.56.04 PM.mp4`. Se recuperaron únicamente esos activos, sin cambiar de rama ni mezclar main. Se integran bajo `assets/entrevista/` con nombres descriptivos.
- Identidad de bytes comprobada contra blobs originales: logo `f8ad9d0a01c510e98201478b3fc58aab6321367f`, video `2f8240ba9b90cdda1571a108ba43445beac6ab72`. Video 12 404 131 bytes, 114,47 s, H.264/AAC, 576×1040; audio original sin modificar. Poster derivado del fotograma a 5 s. Inspección visual de varios fotogramas y metadatos; no se afirma transcripción o revisión íntegra del discurso.
- Sección en **Fuentes y método**, priorizada tras la cabecera y separada del registro estadístico. Acceso visible desde Inicio que abre la vista, desplaza y enfoca el título. Logo original contextual, sin presentarlo como alianza/patrocinio. No se inventan citas, nombre/cargo o fecha de grabación. Entrevista exploratoria cualitativa ≠ aval institucional, validación de producto ni impacto clínico.
- Reproductor nativo con controles, audio original, `playsinline`, sin autoplay y preload none; pausa al cambiar de vista, ocultar pestaña y cerrar sesión. Pausa el audio ambiental al comenzar. Mensaje de error y enlace directo alternativo. No iframe ni proveedor remoto. La interfaz informa la ausencia de subtítulos/transcripción revisados; accesibilidad audiovisual completa pendiente.
- Se actualiza la antigua guía que decía no haber grabación: sus preguntas se conservan como preparatorias, no se presentan como respuestas/transcripción. Procedencia y alcance en `assets/entrevista/README.md`; autorización de imagen/voz y uso de marca a conservar por el propietario, no se inventa autorización institucional documentada.
- Verificación: **12/12 Playwright** (`entrevista-profesional`, `descubrir`, `inicio-restaurado`), `/tmp/vitara-entrevista.log`: navegación/foco, ausencia de autoplay, reproducción real y duración, pausa, fallo de recurso, logo, móvil 390 px y MP4 Range 206. Servicios **34**, seguridad **102**, activos **70 + 25 texturas SHA-256**, build y diff-check aprobados. Capturas escritorio/móvil revisadas en `.arena/`.
- No se repite toda la suite UI, PostgreSQL ni OAuth real. No se certifica despliegue público ni validación con beneficiarios. No se cambian el speech ni los parlamentos de integrantes.

---

## 2026-11-27 · Guion reordenado por el recorrido real y la consigna

Revisión solo editorial solicitada por Daniela: acceso e Inicio antes de arquitectura; luego las tres áreas reales y sus nueve subdivisiones, gestión personal y caso de envío, panel administrativo al final y recuperación del usuario. Se reduce ping-pong a relevos por bloques. Daniela conserva demo/código, Dharma problema/ODS/utilidad. Las seis intervenciones de Zoe/Rafael se comprobaron literalmente contra HEAD anterior: **sin cambios de texto**, solo nuevas entradas; 55/45 s objetivo conservados. Se vincula cada área al ODS 3, diferenciando función principal, complementarias y apoyo visual.

Se releyeron la consigna (multiusuario, persistencia, panel y red local) y la rúbrica adjuntas. La participación de los siete equipos se coordina en paralelo, sin detener el recorrido; el panel muestra resultados efectivamente recibidos y no se da por probada simultaneidad por contar pestañas. No se afirma impacto clínico ni validación con beneficiarios. La calculadora retirada no reaparece.

Se conserva el sentido de la apertura del usuario y su reflexión exacta. La cifra añadida por el usuario «21,1 millones sin acceso» no se confirmó en las búsquedas realizadas; se deja constancia de que requiere fuente y se usa una frase sin cifra en el texto pronunciado, no se la atribuye a INEI ni se inventa un año/denominador. INEI T1-2025 mantiene alcance documentado.

Guion, tarjeta y ambos PDF regenerados; orden y términos comprobados, tarjeta de una página. No cambia software ni se reejecutan sus pruebas. Tiempos son de ensayo, no duración certificada de lectura.

---

## 2026-11-27 · ADN coherente, retirada de calculadora y gestiones personales

### Cambios

- Se reescriben las seis relaciones educativas del ADN: A/complementariedad y copia, T/transcripción ADN-ARN, C/metilación y regulación, G/secuencia y variantes, desoxirribosa/estructura y estabilidad ADN-ARN, fosfato/continuidad y reparación. Se retiran botones al catálogo de medicamentos y alusiones a stock de las fichas; lectura complementaria al glosario NHGRI. Se mantienen GLB, seis mallas, colores, giro, ampliación y controles.
- Eliminado `abastecimiento.js`, su carga y estilos. Ya no existe «¿Alcanza para esta semana?» para ninguna experiencia.
- Nueva `gestion-personal.js` + CSS: Mi próxima gestión, visible después de la guía de Inicio para las tres experiencias. Cuatro gestiones predefinidas, canal oficial/consultas, fecha futura, guardado local explícito, hasta ocho registros, bloqueo de duplicados, estado manual, borrado e ICS importable. Campos libres clínicos inexistentes. No envía POST de participación/solicitudes, no sincroniza con Google, no crea citas ni notificaciones desde VITARA. El calendario importado aplica avisos según sus ajustes. Fechas locales flotantes, UID aleatorio con alternativa compatible con LAN HTTP y líneas ICS plegadas a 75 octetos UTF-8.
- Privacidad identifica las gestiones; el borrado general incluye su clave `vitara.*`. Compartidas dentro del mismo perfil del navegador, no entre cuentas/dispositivos. Errores de guardado se muestran; estados no acreditan atención. El borrado local no elimina copias importadas al calendario.
- Galería de 4 a 8 tipos: pulsioxímetro, electrocardiógrafo, autoclave de vapor y concentrador de oxígeno; cuatro ilustraciones IA genéricas nuevas, fichas, filtros y comparación. Referencias de fabricantes de 4 a 8: Nonin, GE HealthCare, Tuttnauer y CAIRE añadidos. Páginas oficiales leídas; fuentes detalladas en `assets/devices/README.md`. No se verifica representación, registro sanitario, soporte ni disponibilidad en Perú ni se vinculan las imágenes a modelos comerciales.
- Guion, tarjeta, README y documentación vigentes sustituyen la resta por la nueva gestión personal; caso de Solicitudes ahora se completa manualmente. Se mantiene Daniela a cargo del código/demo, tiempos objetivo y límites. PDF regenerados: 19 páginas y 1 página, texto comprobado.

### Verificación y límites

- Pruebas dirigidas: **21/21**, `/tmp/vitara-gestiones-adn.log`. Incluyen calendario, persistencia, estado manual/borrado, duplicados, límite, fecha, almacenamiento bloqueado/corrupto, contenido hostil, ausencia de POST, ADN coherente, imágenes/fabricantes, tres experiencias y móvil.
- Suite completa: **77/78**, 10,7 min, `/tmp/vitara-adn-gestiones-completa.log`. Falló `ecosistema.spec.js:149` con `THREE.WebGLProgram Shader Error 0 / 1282`, en los quirófanos originales. Repetición aislada **1/1 aprobada**, `/tmp/vitara-adn-gestiones-modelos-repeticion.log`. No se declara corregida la intermitencia GPU por pasar la repetición. La primera invocación CI no inició por el antiguo preview en puerto 3000; se detuvo ese preview y se ejecutó la tanda completa con puerto libre. El nuevo preview permanece en 3001.
- Servicios **34**, seguridad **102**, activos **67 + 25 texturas SHA-256**, build y diff-check aprobados. No se reejecutó PostgreSQL ni OAuth real; no se certifica despliegue, siete dispositivos físicos o importación del ICS en todos los calendarios.
- Revisadas capturas de gestiones escritorio/móvil y ficha de autoclave. Ancho móvil 390 px sin desbordamiento. Capturas intermedias en `.arena/` no versionadas.
- La herramienta busca facilitar continuidad de gestiones administrativas. No hay validación con beneficiarios ni impacto en acceso a salud medido: no prometer que el recordatorio evita abandonos o mejora resultados clínicos sin evaluación.

---

## 2026-11-27 · Reparto de exposición: Daniela demuestra y explica el código

Ajuste solicitado por Daniela, únicamente editorial:

- Daniela asume control de pantalla, demostración de principio a fin, vocabulario técnico y preguntas de código. Dharma mantiene el diálogo principal con ella, articulando problema, utilidad, interpretación y cierre.
- Zoe conserva 55 s y Rafael 45 s en tres relevos cada uno, ahora con frases sencillas y ensayadas, sin improvisación, preguntas sorpresa ni clics a su cargo. Rafael conserva revisión de pruebas/documentación, sin explicación de arquitectura.
- Público explora en paralelo desde sus cuentas, sin envío simultáneo obligatorio ni esperar a que todos completen una tarea. El caso proyectado lo envía Daniela en vivo: Guantes de examen — ensayo, 6 cajas, alias Equipo VITARA. Ella muestra panel, respuesta y recuperación. La participación física que exija la organización se coordina por separado y no se declara realizada.
- Se mantienen apertura Perú/INEI/Chávez, reflexión exacta, tiempo objetivo de 15 min y límites de privacidad, Google, stock y almacenamiento. Alternativa sin cuenta si la integración no se probó.
- Guion y tarjeta coherentes, PDF regenerados (19 páginas y 1 página); extracción de contenido, comprobaciones de reparto y revisión visual de tarjeta satisfactorias. `git diff --check` aprobado. No cambia el software ni se repiten sus pruebas; los resultados de la revisión anterior no son una nueva ejecución.

---

## 2026-11-27 · Bienvenida completa y diálogo centrado en Perú

- Causas corregidas: `vitara:google-ready` cerraba la intro al resolver la sesión; movimiento reducido usaba 250 ms al inicio y 500 ms al repetir. Ahora la identidad prepara campos sin descartar la bienvenida y el temporizador común de 9 s arranca en el siguiente fotograma. Se conserva salto explícito, repetición, ensamblaje de partículas y video original. Movimiento reducido mantiene su representación estática, no fuerza animaciones.
- Autocompletado conserva alias elegido/editado y experiencia; una respuesta tardía de Google no reabre el acceso ni roba foco después de entrar. El cierre de sesión limpia el nombre del formulario.
- Regresión final: **20/20 Playwright** (`tests/intro-sesion.spec.js`, `acceso-experiencia`, `cierres-bienvenida`, `ecosistema`), `/tmp/vitara-intro-regresion-final.log`. Incluye identidad simulada solo para pruebas, intro hasta ensamblaje/fase final/cierre, reducido, salto, repetición, alias, sesión tardía, roles, móvil, 3D y streaming del video. Hubo fallos previos de creación de contexto Chromium/SwiftShader después del ensamblaje animado; la prueba WebGL usa ahora navegador propio y la tanda final pasa completa. No es una prueba de OAuth real.
- Servicios **34**, seguridad **102**, recursos **63 + 25 texturas SHA-256**, build y diff-check aprobados. No se repitieron toda la suite UI, PostgreSQL, despliegue, OAuth real ni prueba física de siete dispositivos/LAN.
- Guion: apertura Chávez → INEI Perú T1-2025 → reflexión exacta del equipo; retirada la cifra mundial del guion. Conversación Daniela ↔ Dharma con Zoe **55 s en 15+25+15** y Rafael **45 s en 15+15+15**, repartidos durante la exposición. Se conservan total objetivo 15 min, terminología técnica y límites de evidencia. Requiere ensayo con cronómetro, no se certifica duración solo por escritura.
- PDF completo regenerado **18 páginas**, tarjeta **1 página**; extracción comprobada y tarjeta revisada visualmente. Guion también se entrega copiable en chat. Datos regionales condicionados a comprobación del documento primario antes de exponer.

---

## Ajuste editorial · acceso directo al guion y dominio técnico

El propietario no pudo abrir/descargar los archivos; el guion se proporciona también íntegro en la respuesta de chat para poder copiarlo, sin depender del visor. Se adopta el extracto propuesto de Ignacio Chávez, corroborado en «Humanismo y medicina» de la Academia Mexicana de Ciencias, y se conserva la reflexión propia «De poco sirve…». Se añade el contraste OMS de 4600 millones sin cobertura completa de servicios esenciales en 2023 (no ausencia de toda atención), manteniendo el dato nacional INEI con su alcance. Se amplían frontend/backend, funciones de HTML/CSS/JavaScript/Three.js, Node como entorno, API POST/GET, JSON, PostgreSQL y SSE con ejemplos de código reales, más glosario de defensa. Zoe 55 s, Rafael 45 s y total 15 min conservados. Solo documentos y PDF regenerados; no cambia el software ni se repiten sus pruebas.

---

## Ajuste editorial del guion

A petición del equipo: Zoe pasa a 55 s (07:20–08:15) y Rafael a 45 s (11:00–11:45). Se ajustan los tramos adyacentes de Dharma y se acortan sus ejemplos y el texto de Rafael sin cambiar el total de 15 minutos. Apertura reemplazada por «La injusticia social mata a gran escala», conclusión de la Comisión OMS de 2008 citada en una nota oficial en español del 06/05/2025; se distingue de la reflexión propia del equipo. PDF completo, tarjeta de una página y fuentes editables regenerados y comprobados. Solo documentos: no cambia código ni se repiten pruebas del software.

---

## Actualización · plan semanal solo Gestión, orientación y exposición

Petición del propietario: explicar/simplificar la calculadora, fijarla a una experiencia, retirar «Tu ruta», conservar especialización por experiencia/público y preparar una exposición con Daniela/Dharma al frente, Rafael V&V/documentación ≤1 minuto y Zoe web ≤1 minuto.

- Calculadora previa: 15 / 1,01 ≈14,9 días de cobertura; horizonte 7 días → no hay brecha. Se sustituye consumo diario/horizonte variable por cantidades enteras «tengo» y «usaré en los próximos 7 días», con unidad explícita. Solo se muestra en Gestión. Ejemplo 4 cajas frente a 10 → faltan 6 cajas; sin brecha no hay botón de preparar. Mantiene límites sin truncamiento, invalida resultado al editar y conserva la unidad real al formulario. El POST sigue requiriendo confirmación. No se afirma optimización de rutas, inventario en vivo ni compra.
- Eliminado el bloque completo «Tu ruta», sus checkboxes, botón y lógica de tareas. Se conservan las tres áreas y prioridades del rol. Nuevo selector de público destinatario de orientación (no fecha de nacimiento): niñez con acompañamiento, jóvenes, adultos y mayores; texto combina experiencia y público. Preferencia local sincronizada con Comunidad, nueva orientación para adultos, sin inferencia desde Google ni recomendaciones de dosis.
- Se aclaran mensajes del seguimiento: receptor/respuesta del operador, no notificación institucional o verificación en sede prometida por la app.
- Leídos íntegramente los PDF adjuntos: rúbrica 1 página (5 criterios ×4 =20), documentación 11 páginas y consigna 12 páginas. Se incorpora guion con reloj 15:00, demo de siete minutos, Zoe 45 s y Rafael 55 s, protocolo público/local, plan B, tabla de resultados para completar sin inventar y correspondencia de rúbrica. Apertura OMS y dato INEI contrastados en fuentes oficiales. Se explicita que 25 territorios son 24 departamentos y Callao y que las capacidades aspiracionales del PDF (rutas, teleconsulta propia, informes profesionales, autoría de GLB) no se pueden anunciar como implementadas. DOCUMENTACION-DEMO-VIGENTE.md actualiza el alcance sin modificar el PDF original.

**Validación:** 10/10 dirigidas inicialmente y **71/71 pruebas UI completas finales (9,2 minutos)**. Nuevas pruebas: Gestión exclusiva, cantidades/unidades/código real con un único envío confirmado; ausencia de ruta, públicos sincronizados/persistidos y móvil sin desborde. Servicios **34**, seguridad **102**, inventario **63 activos +25 hashes de texturas GLB**, build, diff-check aprobados. npm audit: 0 vulnerabilidades detectadas. No se repitió PostgreSQL en esta revisión (sin cambio del backend persistente; resultado local anterior 67). No se ejecutó prueba física de LAN/7 dispositivos, despliegue remoto, OAuth con cuenta real ni validación con beneficiarios. El guion exige registrar esos resultados y no convertir pruebas automáticas en evidencia física.

---

## Ajuste puntual · experiencia elegida en el inicio de sesión

Se vuelve visible el selector «¿Desde qué experiencia nos visitas?» con Ciudadanía, Personal de posta o salud y Gestión, debajo del bloque de Google. Se reutilizan los códigos y prioridades existentes; no se añaden cargos ni permisos. Google completa nombre/correo verificados, pero no infiere profesión. La elección se conserva en sessionStorage durante el retorno al mismo dominio y se limpia al entrar; el perfil local recuerda la experiencia para la siguiente visita. Si se inicia OAuth desde otro dominio, la elección puede hacerse de nuevo al volver al sitio público (sessionStorage no se comparte entre dominios). Sigue siendo modificable dentro del portal. No se cambia OAuth ni se afirma una prueba real del proveedor.

**Validación de este ajuste:** 15/15 dirigidas (cuatro nuevas para los tres perfiles y autocompletado/retorno simulado de Google/móvil, cinco de experiencia guiada y seis OAuth). Se comprueba prioridad real y rechazo 401 del listado administrativo para los tres perfiles. Sintaxis, build y diff-check aprobados. La suite completa anterior del ADN fue 65/65; no se repitió toda la suite para este ajuste del selector.

---

## Actualización · ADN ampliado, giratorio y componentes coherentes

El propietario aprobó el inicio restaurado y pidió solo ampliar la presencia del ADN, conservando título, colores, modelos inferiores y ampliación. Se mantiene ese alcance: sin cambios en OAuth, backend, credenciales ni datos.

- Columna del modelo más ancha y lienzo de 760 px en escritorio (650 px móvil), sin reintroducir marco. Composición adaptable: diagonal de 45° en escritorio, vertical cuando el lienzo es estrecho, horizontal si su relación ancho/alto supera 1,55. Selector manual Diagonal/Vertical/Horizontal más Adaptable. La cámara se reencuadra según la composición y la relación del lienzo, también al ampliar/restaurar. No se altera el GLB, no se deforma ni se sustituye por una ilustración.
- Grupo de presentación separado del giro axial: auto-rotación del modelo sobre su eje longitudinal, independiente de la composición. Se detiene al pasar el puntero, pausar, ocultar la pestaña o usar movimiento reducido. Arrastre/teclado y zoom conservados. Giro ajustado al tiempo entre fotogramas. La órbita vertical sigue disponible.
- Barra inferior y nueva leyenda quedan fuera del lienzo para no tapar extremos. Se conserva ampliación nativa/alternativa, Escape y recorrido de foco. Reencuadrar mantiene la composición elegida y cierra la separación de hebras.
- Seis componentes con el mismo color entre malla, marcador, leyenda y ficha. Seleccionar resalta las mallas de ese tipo y neutraliza los demás colores; cerrar restaura los colores. A↔T, C↔G, desoxirribosa y fosfato se explican según su función estructural. Se aclara que los seis puntos son ejemplos distintos del tipo de componente, **no necesariamente un único par de bases entre los puntos** ni un análisis atómico certificado. Se preservan fuentes y límites clínicos.
- Las anclas continúan en vértices reales. Para verificarlas se expone la ruta de nombres de nodos original (las mallas internas pueden llamarse Object_9, etc.; la identidad procede del ancestro Adenine_/Thymine_/Cytosine_/Guanine_/Deoxyribose_Sugar/Phosphate_). Cambiar a otra capa cierra la ficha para no dejar seleccionada una parte invisible.

**Validación:** tres nuevas pruebas: aumento de extensión horizontal de las anclas en diagonal respecto a vertical, selector/reencuadre/ampliación/regreso/zoom; seis rutas del GLB y correspondencia de fichas/colores/capas; giro real, pausa, movimiento reducido y móvil sin desborde. Dirigidas iniciales 8/8 y nuevas 3/3. **Suite completa final 65/65 aprobada en 8,7 minutos**, incluidos errores de consola y modelos quirúrgicos (sin ocultar mensajes). Inventario 63 activos y 25 hashes de texturas y build aprobados. Capturas locales inspeccionadas de diagonal, componente seleccionado y horizontal ampliado. No se ha verificado despliegue remoto ni Google real durante esta revisión.

---

## Revisión actual · restauración visual y acceso Google primero

- Se consultó `origin/main` sin cambiar de rama: commit de subida del propietario `364638c`, archivo `redpandacompress_FuturesInstitute_pindown.io_1795840235.mp4` de 20 732 215 bytes. Su blob `7db0951c9836333dc53e168e3461cd8aa95d6266` se incorpora como `VIDEOBANNER.mp4`; el MP4 anterior queda en el historial. No se han traído cambios ajenos de main. Reproducción, pausa y movimiento reducido comprobados con el nuevo archivo.
- Las experiencias antiguas no estaban borradas: estaban dentro de un details cerrado. Se retira esa envoltura. Vuelven el recorrido amarillo/coral/menta, tarjetas de modelos originales, historias y bloques de recursos, sin exigir «Más experiencias». La navegación progresiva y la prioridad por perfil se conservan al final del inicio, sin esconder los bloques visuales.
- ADN con transparencia real del lienzo, sin fondo rectangular, borde ni marco, título junto al modelo en escritorio y encima en móvil. Título ahora estático y legible también con animaciones desactivadas; se evita el antiguo opacity:0 dependiente de animación. Hovers y foco de teclado con coral, amarillo claro y celeste, con reducción de movimiento respetada.
- Calculadora de abastecimiento local: recurso/unidad, existencias, consumo diario y plazo declarados. Brecha = máximo(0, techo(consumo × plazo − existencias)). No infiere inventario real, no recomienda dosis, no ordena compras ni transfiere recursos. Invalida el resultado al editar, no permite preparar cantidades cero ni superiores a 10 000 (sin truncarlas); prepara solicitud real y enfoca la selección de sede. No hay envío hasta confirmación explícita en el formulario existente. Textos según ciudadanía, personal de salud o gestión; no concede permisos.
- Google: se elimina requisito de rellenar correo/nombre antes de iniciar OAuth. El proveedor verifica la cuenta al volver. Nuevo importador opcional del JSON oficial de cliente web: verifica formato y callback, crea .env.local con permisos 0600 y sin sobrescritura/impresión de secretos; el archivo se carga solo con start:local. **No crea clientes en Google, no configura Render, no prueba credenciales reales y no activa OAuth sin ellas.** No hay acceso al proyecto ni credenciales del propietario en Arena. Nunca se sustituye verificación por correos inventados.

Pruebas dirigidas iniciales: 19/19 (cinco correcciones, seis OAuth simuladas, cinco guiadas/ADN y tres nuevas). Servicios 34, seguridad 100 antes de ampliar dos rutas privadas, activos 63 y 25 hashes de texturas, build aprobados. **Validación final de la suite completa: 62/62 aprobadas (8 minutos), incluidos los tres modelos y sus errores de consola. Servicios 34, seguridad ampliada 102, activos y build aprobados; npm audit detectó 0 vulnerabilidades.** La primera pasada de esta revisión dejó 59/62: dos botones de zoom/órbita quedaban tapados por el ajuste de la barra de capas en dos filas y una prueba de Range tenía el tamaño del vídeo anterior escrito fijo. Se separaron los controles superiores de la barra inferior y se comprueba el tamaño real del MP4 nuevo; la siguiente pasada completa aprobó. Se habilita además la categoría ya soportada por el backend «Otro insumo o recurso logístico», utilizada por la consulta logística para no etiquetar insumos como medicamentos. La incidencia anterior de quirófanos en Chromium/SwiftShader se conserva como antecedente; ninguna prueba filtra errores de shader ni retira la comprobación.

---

# VITARA · Activos, territorios y participación

## Revisión anterior · vídeo restaurado, acceso sin bloqueo y datos que conducen a una consulta

- **Vídeo:** `VIDEOBANNER.mp4` (34 526 219 bytes) permanecía en el repositorio. Se reactiva en el fondo del acceso, sin la imagen estática ni poster descartados. Botón de reproducción/pausa; se pausa al entrar, al ocultar la pestaña y con movimiento reducido (la reproducción explícita manual sigue disponible). El MP4 original no cambia. Si el propietario tiene una versión corregida, todavía debe adjuntarla: los dos adjuntos de esta petición fueron imágenes, no un vídeo nuevo.
- **Encuadre:** la ilustración original `pastillasbotedeco.png` tenía mucho margen transparente. Se conserva intacta; se crea `assets/illustrations/medicamentos-encuadrado.png` con el mismo contenido, recorte alfa y 16 píxeles de seguridad. `object-fit:contain`, límites del contenedor y composición móvil en una columna evitan cortes o ampliación al 120%. Sin generación de imagen sustitutiva. Procedencia en el README de esa carpeta.
- **Estadística:** se conserva la estructura editorial, las cifras y sus fuentes/cortes. Fondo marfil/menta, textos oscuros, coral/ocre para acciones, pistas claras de selección. Nueva mesa bajo los gráficos: diferencia exacta segundo mes menos primero en puntos porcentuales, intercambio de meses y descarga de lectura con fuente y límites. Filtros de red y de valores menores al 91% en la muestra local, contador de filas visibles (no conteo nacional). Cada fila permite preparar una consulta del recurso que la persona escriba, sede elegida, cantidad y unidad. Se propagan al formulario existente sin envío automático; al confirmarlo se genera el código auténtico del backend y funciona el seguimiento. El aviso deja claro que lo recibe el operador del portal, no una integración automática con el hospital/MINSA ni una reserva.
- **Acceso:** usuario, correo y botón con marca G multicolor local, sin modo de prueba, distrito o profesión como requisito de entrada. La experiencia se cambia dentro del portal. Un Gmail escrito no se verifica; el botón de visitante limpia el correo, desmarca sincronización y permite entrar sin cuenta, incluso si se escribió antes un correo y Google no está configurado. Las pruebas ficticias del backend solo se habilitan con la doble condición `NODE_ENV=test` y `VITARA_ALLOW_DEMO_PROFILES=1`; no se aceptan en operación normal. Cuando existe configuración OAuth y la entrada viene de otro dominio (por ejemplo Arena), se redirige al dominio del callback **antes** de crear estado/cookies, para no intentar compartir cookies entre Arena y Render.

**Verificación:** cinco nuevas pruebas de vídeo real (avanza currentTime), reproducción manual/movimiento reducido, encuadre, paleta clara, comparación/descarga/filtros, móvil y solicitud de extremo a extremo; seis pruebas OAuth con proveedor simulado, incluida la redirección de dominio. Servicios **34**, seguridad **100**, PostgreSQL local desechable **67**, activos **63** y **25** hashes de texturas GLB, build y npm audit (0 vulnerabilidades detectadas) aprobados. El vídeo y el PNG originales tienen diff vacío.

**Resultado de la suite completa:** **58/59** en las dos pasadas extensas finales. La prueba restante es el visor de quirófanos que vuelve a registrar mensajes intermitentes `THREE.WebGLProgram: Shader Error ... VALIDATE_STATUS false` en Chromium/SwiftShader. El mismo recorrido aprobó en la ejecución dirigida de diez pruebas de ecosistema y en la última dirigida de doce (cinco de correcciones, ese visor y seis OAuth), **12/12**. Se ensayó un navegador GPU aislado, no resolvió la incidencia en la suite larga y se retiró ese cambio experimental. No se ocultan errores de consola, no se debilita su comprobación y **no se afirma que toda la suite esté verde ni que el problema 3D esté resuelto**. Los primeros fallos de selectores tras mover el botón Google dentro del formulario se corrigieron apuntando explícitamente al submit; los recorridos de perfiles ficticios se hacen solo vía backend de test, no desde un modo de prueba público.

**Pendiente externo:** crear/configurar el cliente OAuth de Google del propietario en Render y hacer un inicio real en el dominio público. No hay credenciales en este entorno ni acceso administrativo a ese proyecto de Google. El aspecto del botón y las pruebas simuladas no activan el proveedor ni prueban que un Gmail exista. No se ha comprobado este despliegue en Render/Neon real ni una versión de vídeo distinta a la que ya estaba en Git. Se conserva el ADN, atlas, estadísticas regionales y modelos/licencias de revisiones anteriores.

## Revisión anterior · ADN protagonista y experiencia progresiva

Se evoluciona la aplicación existente, sin reemplazar mapas, observatorio, modelos, servidor ni almacenamiento. No se modifican cifras, estadísticas o los 45 registros documentales de la revisión anterior.

- **ADN primero:** GLB original y licencia intactos. Se inspeccionaron sus ancestros con nombres químicos (23 mallas, seis grupos de componentes). Se aplican seis colores y se selecciona un vértice de una malla de cada grupo para cada número; las posiciones se reproyectan desde la geometría durante rotación/desdoblamiento. No son coordenadas arbitrarias sobre una imagen, pero tampoco una identificación atómica validada científicamente. Fichas de A/T/C/G, desoxirribosa y fosfato con distinción base/nucleótido y límites farmacogenómicos. Selección directa de malla con raycasting, instrucciones, capas, zoom, arrastre horizontal/vertical y órbita vertical opcional respetando movimiento reducido. Ampliación nativa y alternativa CSS, cierre y foco. Liberación del contexto al abandonar la página sin bfcache. El resto de experiencias de Inicio se conserva en un desplegable para no competir con el modelo.
- **Tres áreas:** Encontrar atención, Explorar recursos, Entender y organizar; cada una revela tres subcategorías. Los módulos anteriores y rutas siguen disponibles. La navegación lateral agrupa los enlaces originales, con opción explícita de expandirlos. Ciudadanía, personal de posta/salud y gestión priorizan áreas distintas, incluyen listas locales de preparación y conducen a solicitudes o comparación estadística. Cambiar perfil no cambia permisos administrativos. La clave interna AGC se conserva por compatibilidad, ahora con el rótulo Gestión.
- **Acceso:** se retiran imagen, poster y reproducción del fondo del login, distrito y correo de contacto no operativo del onboarding; se quita la redacción de rol opcional y los símbolos de marca ajena de bienvenida/chat/panel. El vídeo subido sigue en el inventario de activos, no se elimina del proyecto. Visitante no requiere sincronizar. Google verifica cuentas Gmail reales mediante Authorization Code + PKCE, estado ligado a cookie firmada, userinfo oficial y correo verificado. Los perfiles de prueba `example.test` no se hacen pasar por verificados. Secretos solo en servidor, cookies HttpOnly, separación de propósito, caducidad, límites y callback de un solo uso. Administrador sigue siendo independiente. [Configuración y límites](GOOGLE-ACCESO.md).
- **Solicitudes y administración:** cantidad entera 1–10000 y unidad controlada (no dosis), pregunta específica y referencia visual seleccionada de cinco activos existentes (cuatro ilustraciones IA y una miniatura de modelo, rotuladas como tales). Solo se guarda el identificador permitido de imagen, no URLs arbitrarias, fotos personales o datos clínicos. Campos propagados a almacenamiento local/PostgreSQL, API de seguimiento, backup/restauración y panel con textos escapados. Los registros anteriores conservan un vacío honesto para cantidad/imagen. No se suman magnitudes incompatibles ni se presentan como stock disponible.

**Verificación local final:** `npm test` **53/53** (Chromium/SwiftShader, un worker, 7,7 min); servicios **34**, seguridad **100**, PostgreSQL local desechable **67** (incluye cantidad/unidad/pregunta/imagen después de backup, restauración y reinicio); activos **61** y **25** hashes de texturas; build, `git diff --check` y `npm audit --audit-level=low` sin incidencias, 0 vulnerabilidades detectadas por npm en ese momento. Los recorridos antiguos usan intencionadamente la opción de navegación expandida; los nuevos prueban la experiencia inicial de tres áreas, prioridades, anclas del ADN, capas, ampliación, móvil y fallo del modelo. El recorrido privado de administración también comprueba cantidad e imagen, respuesta y seguimiento.

**Incidencias detectadas y corregidas:** lienzo 3D interceptaba botones, transformación heredada recortaba controles y un recorrido antiguo intentaba pulsar enlaces dentro de un grupo plegado. Una pasada completa intermedia mostró un error de shader de SwiftShader en un quirófano; dos repeticiones específicas posteriores y la pasada completa final terminaron sin ese error. No se desactivaron comprobaciones de consola ni se ocultaron errores del renderer. No se promete ausencia de fallos en todos los navegadores.

**Pendiente externo:** no hay OAuth de Google configurado ni inicio real probado en el proveedor. Las cinco pruebas OAuth incluyen respuestas simuladas y una integración con backend aislado para recuperación/rotación del token sin autoridad administrativa; no demuestran funcionamiento de la configuración real de Google. No se revalidó despliegue remoto en Render, disponibilidad clínica, siete dispositivos físicos, cumplimiento clínico/legal/WCAG ni configuración de firewall del propietario. PostgreSQL se probó solo localmente, nunca contra Neon real.

## Revisión anterior · referencias sanitarias en todo el Perú

Petición: investigar y añadir información de otros departamentos, no limitar el atlas a los registros de La Libertad.

**Investigación:** se consultó completa la página oficial MINSA «Solicitar servicios de oftalmología en establecimientos de salud en el Perú» (Gob.pe/14957), incluido su último cambio declarado **14/03/2025**, y el directorio nacional de Gob.pe que cita a RENIPRESS/SUSALUD. Se seleccionaron **45 referencias en los 24 departamentos y Callao** con nombre, dirección y un teléfono publicados; no se atribuyen servicios generales o capacidad actual a partir de una guía de especialidad. El directorio BVS/MINSA apareció en búsqueda pero falló su descarga; no se utiliza como fuente de los registros ni se mezclan sus contactos divergentes.

- `assets/territorios/directorio-salud.json`: datos factuales de selección, identificadores internos (no códigos RENIPRESS), fuente por registro, fecha de fuente separada de la consulta documental 27/11/2026. No se añaden stock, disponibilidad, horarios, categorías clínicas ni coordenadas inferidas. Distritos no transcritos permanecen nulos; Lima conserva los ámbitos DIRIS y Lima Región de la fuente. Los 45 registros incluyen 41 hospitales, 3 centros y 1 instituto según sus nombres, no una clasificación de complejidad.
- `mapa-real.js`: carga local bajo demanda, referencias y accesos rápidos por territorio, buscador por nombre/dirección, filtros de origen/tipo/distrito consignado, conteos explícitos de la selección (no totales sanitarios). Cada nueva ficha usa su fuente específica, dirección y teléfono con advertencia de vigencia, ausencia de horarios/stock y enlaces al documento y al directorio nacional. Se conservan las 25 entidades geográficas y los registros regionales existentes; no se modifica el tablero ni el inventario de La Libertad.
- Fallo de carga distinto de falta de establecimientos, reintento funcional y base regional aún disponible. Los vacíos de filtros no se interpretan como ausencia de servicios. No requiere un servicio de mapas, scraper, nueva clave ni conexión externa durante la exploración: el JSON documentado se distribuye con el proyecto.
- Registro de Fuentes ampliado con el alcance y fechas de esta selección. Metodología pública en `assets/territorios/README.md`. Los contactos de una guía de 2025 requieren reconfirmación antes de desplazarse.
- Servidor: se agrega a la lista pública **solo la ruta exacta** `assets/territorios/directorio-salud.json`. No se habilita la descarga general de JSON, perfiles, solicitudes o credenciales. No hay escrituras de estos registros en Neon ni cambios de autenticación.

**Pruebas:** cuatro nuevas para integridad/procedencia y los 25 territorios, consultas/filtros/inspector/accesos rápidos, error/reintento y móvil. Se actualiza la expectativa histórica del atlas que antes exigía cero registros fuera de La Libertad y el conteo del registro de Fuentes (ahora 10). **Resultado local: 43/43 UI aprobadas** (Chromium, un worker, 7,1 min), 34 comprobaciones de servicios, 96 de seguridad, 61 activos/25 hashes de texturas, build, diff y npm audit (0 vulnerabilidades detectadas). PostgreSQL y despliegue remoto no se revalidan en esta iteración; el almacenamiento no cambia. No se verifica telefónicamente la vigencia ni se afirma una investigación exhaustiva del padrón nacional.

## Revisión anterior · observatorio estadístico creativo

Petición: cambiar de forma sustancial la presentación del tablero, con más animación e interactividad profesional. Se añaden `estadisticas-experiencia.js` y `estadisticas-experiencia.css` después del renderer existente; no se sustituye la arquitectura, los datos, las tablas ni los mapas.

- Cabecera editorial petróleo, menta y amarillo suave: indicador destacado, anillo en escala 0–100 y navegación anterior/siguiente. Los 339 establecimientos se presentan como conteo, sin arco porcentual. Tarjetas numeradas con acentos por tema, medidores a escala real, selección y botón de desglose al inspector existente.
- Filtros Todos/Abastecimiento/Puntos de atención/Cobertura, con contador de indicadores visibles. El indicador destacado se mantiene dentro del grupo activo. Los ocho valores originales se verifican literalmente en pruebas; no hay conteo animado que pase por cifras inventadas ni miniseries ficticias.
- Comparador desplegable de dos de las 12 redes: barras con valores registrados, cálculo explícito `|A − B|` en puntos porcentuales, caso de misma red y aclaración de que no es un ranking de calidad asistencial. Cerrar devuelve el foco al botón de apertura.
- Histórico con anterior/siguiente y reproducción manual de meses reales cada 1,5 s, sin interpolación. Pausa al salir del tablero, ocultar la página, manipular el deslizador o los puntos y activar movimiento reducido. No arranca solo; el control de reproducción se desactiva con movimiento reducido y los controles manuales siguen disponibles.
- Referencia regional de 91 % señalada en las barras; no se presenta como una meta individual certificada por red. Las acciones Fuentes y método y Explorar los 12 meses navegan a destinos funcionales. Repetir animación reinicia únicamente la presentación, sin alterar datos ni hacer solicitudes de red.
- Presentación inicial con revelado escalonado, crecimiento de medidores y trazado del anillo; transiciones de selección y hover. Sin bucles decorativos continuos. Preferencia del sistema y ajuste interno de movimiento reducido respetados. Diseño móvil comprobado a 390 px, también con texto ampliado, sin desborde horizontal.

**Verificación local:** 39/39 UI aprobadas (Chromium, un worker, 6,8 min), incluidas cuatro nuevas del observatorio; 34 servicios, 96 seguridad, 61 activos/25 hashes de texturas, build, `git diff --check` y npm audit (0 vulnerabilidades detectadas). Inspección visual de escritorio y móvil. No se cambiaron backend, credenciales ni registros; PostgreSQL no se revalida en esta iteración de presentación. Despliegue remoto y siete dispositivos físicos no verificados.

## Revisión anterior · atlas completo, espacios y medicamentos

Nueva petición explícita: los puntos del ADN vuelven a tratar medicamentos, no biología. Se conserva el GLB original y se indica que es un soporte visual, sin localizaciones moleculares ni prescripciones. Los cinco temas son genéricos/DCI, verificación de disponibilidad, conservación, uso responsable y vencimiento/trazabilidad. Acciones a búsqueda, solicitudes, fuentes y orientación; portal oficial de DIGEMID enlazado. La respuesta local de orientación describe el cambio.

- Atlas: selector de 24 departamentos y Callao a partir del GeoJSON existente, ficha de forma territorial con atribución MPL 2.0, filtro del directorio por territorio y vacío explícito en lugares sin registros. No se inventan IPRESS ni imágenes departamentales. Se conservan las dos imágenes aportadas, con perspectiva, inclinación al puntero, flotación pausada fuera de vista, zoom y arrastre. Movimiento desactivable y respetuoso de preferencias. Los polígonos no son relieve ni cartografía legal actualizada.
- Bienvenida: «con una» es un grupo de palabras con espacio explícito; ya no depende de ocultar un salto de línea entre palabras contiguas.
- Modelos: seis focos por escena sobre acceso/fachada/cubierta/volúmenes/circulación del hospital, mesa/luminarias/carros/brazos/armarios/superficies del quirófano y estructura/equipamiento de Charité. No se añaden interiores inexistentes al hospital exterior; las anclas siguen siendo temáticas, no coordenadas técnicas verificadas. Charité conserva atribución y restricción no comercial.
- Plano: geometría, cotas y ambientes originales conservados. Seis selecciones por botón o teclado sobre el SVG, ficha explicativa, mobiliario ilustrativo reversible, recorrido conceptual opcional y acercamiento de selección/reencuadre. Se explicita que no acredita cumplimiento normativo ni es un plano de obra/inventario real.
- Accesibilidad: `exploracion-mejoras.js` aplica un aumento del 30 % a textos HTML incluso si sus reglas usan px, solo con `data-texto=grande`. Restaura estilos originales al desactivar, cubre contenido añadido y cambios de breakpoint, sin acumular aumentos. Las letras dentro de imágenes/SVG no se reinterpretan; el plano ofrece zoom y fichas HTML. Preferencia persistente existente y reflujo móvil preservados.
- Entrevista: `ENTREVISTA-SOCIOS-EN-SALUD.md` contiene exactamente tres preguntas exploratorias (barreras, proceso de recursos y evaluación crítica de VITARA). No se ha entrevistado a nadie ni se atribuyen opiniones, colaboración o aval institucional.

**Comprobaciones de esta revisión:** 35/35 UI aprobadas (Chromium, un worker, 6,2 min; incluye tres pruebas nuevas: 25 territorios y estados vacíos, capas/teclado/zoom del plano, texto opt-in/persistencia/restauración y navegación móvil); pruebas 3D existentes actualizadas a los nuevos contenidos. También aprobadas 34 comprobaciones de servicios, 96 de seguridad, 61 activos/25 hashes de texturas, build y npm audit (0 vulnerabilidades). PostgreSQL no se altera ni se revalida en esta iteración de presentación. Las 63 pruebas PostgreSQL pertenecen a la revisión anterior. No se prueba el despliegue remoto ni siete dispositivos físicos.

## Revisión anterior · alcance nacional, lectura y exploración del portal

Petición explícita posterior al panel: retirar La Libertad de la identidad de acceso y marca, suavizar el blanco, corregir texto ilegible en Fuentes, hacer interactivo el tablero, corregir los temas del ADN y ampliar la orientación.

- Acceso y marca identifican Perú. Se conservan los datos de La Libertad con su alcance regional, fuente y corte; no se convierten en estadísticas nacionales. Se elimina la expresión «botones decorativos» del título de Canales.
- `portal-ajustes.css`: base cálida muy leve `#faf8f3`, superficies casi blancas, títulos claros sobre el bloque oscuro de Fuentes y respuestas legibles también al equivocarse en el ejercicio. No cambia el diseño administrativo.
- SISMED: explicaciones de ocho indicadores en inspector, detalle por red, orden ascendente/descendente/alfabético y selector mensual accesible por teclado. Animaciones de barras y línea y hovers, sin interpolar cifras ni fabricar mediciones. Se corrige el span de relleno de barras que no tenía display de bloque. Movimiento reducido conserva el dato final sin animación.
- Cinco puntos sobre el GLB original del ADN: doble hélice, nucleótidos, complementariedad A–T/C–G, información genética y replicación semiconservativa. Se retiran PBP, COX-2, NS1, vacunas y estatinas de ese visor, incluidas acciones de solicitar fármacos. Los puntos se presentan como temas educativos, no localizaciones atómicas verificadas. Se añade enlace educativo NHGRI; no se afirma nueva validación del modelo ni de todos sus átomos.
- `orientation-knowledge.mjs` amplía la guía local: ADN, SISMED, SIS, 113/106, SUSALUD, bienestar mental, dengue, DCI, IPRESS/RENIPRESS, respaldos, alojamiento, IA y fuentes. Prioridad de emergencias preservada; no diagnostica, prescribe ni consulta stock. No se integra un proveedor de IA externo ni se simula IA general. Preguntas desconocidas y fallos conservan respuestas honestas. El módulo no se publica por HTTP; el chat no guarda historial persistente.

**Verificación:** 32/32 UI aprobadas (Chromium, un worker, 5,7 min), incluidas cuatro nuevas de identidad/ADN, indicadores/redes/meses, contraste/canales/móvil y conocimiento/urgencias/IA no configurada. También 34 comprobaciones de servicios, 96 de seguridad y 63 de PostgreSQL con base local desechable, 61 activos/25 coincidencias de texturas, build, diff y npm audit 0 aprobados. Inspección visual de Fuentes y gráfico; ningún dato de prueba se escribe en Neon. No son siete dispositivos físicos ni certificación clínica/WCAG.

Se actualiza la misma rama y PR #1, sin fusionar main. El usuario debe esperar el despliegue de este nuevo commit en Render y verificar el portal real; no se modifican secretos ni se garantiza el resultado remoto por las pruebas locales. Entrevista aún sin archivo recibido, no añadida.

## Revisión anterior · renovación del panel administrativo

El usuario eligió renovar **solo administración**, no el portal público. Se conserva el backend, PostgreSQL/JSON, autenticación, datos, modelos y rutas. El usuario aportó capturas de Render con despliegue exitoso, `/api/salud` operativo en modo `publico_postgres` y acceso administrativo correcto en https://vitara-oficial.onrender.com. No se recibió ninguna contraseña ni conexión privada. La persistencia tras reinicio del alojamiento, recuperación integral y siete dispositivos físicos siguen sin acreditarse.

- Nuevo `admin-panel.css`: paleta clara crema/menta con petróleo, contraste explícito, tipografía sans real (se elimina la referencia indefinida anterior), navegación lateral y adaptación móvil, tarjetas de resumen, login y diálogo coherentes. Se extrae el CSS anterior incrustado sin sustituir el proyecto ni cambiar los modelos del portal.
- Hover de elevación, flechas de navegación y giro de motivo decorativo; interacción por teclado, foco visible, fondo inerte y foco contenido en diálogos; Escape/cancelar devuelve el foco al botón de respuesta. Movimiento reducido y dispositivos sin hover tienen alternativas sin movimiento innecesario. No es certificación WCAG.
- Bandeja con búsqueda local sobre registros ya autenticados, filtros con `aria-pressed` incluido Cerradas, estados diferenciados, vacío orientador y error de consulta distinto de cero registros. Actualizaciones muestran conexión/reconexión real, no un indicador siempre activo.
- Se retira del resumen el 339 estático que parecía un conteo operativo. Se conserva en el portal su catálogo de referencia. No se inventan métricas, sedes por defecto ni disponibilidad: responder no significa stock confirmado, y las respuestas se atribuyen al equipo, no a una entidad pública.
- Perfiles, actividad consentida y borrado conservados; guía de prueba al final, reglas técnicas plegables y advertencia/confirmación antes de restaurar solicitudes. La descarga explica que no contiene perfiles ni credenciales.
- Entrevista a un funcionario de Socios en Salud propuesta por el usuario, **todavía no recibida ni integrada**. Pendientes archivo/enlace, identidad/cargo y autorización para publicación; no se inventan citas ni respaldo institucional.

**Verificación de esta revisión:** 28/28 pruebas UI aprobadas (Chromium, un worker, 5,2 min), incluidas cuatro nuevas de panel: acceso/estado real/navegación/CSP, filtros/búsqueda/respuesta con teclado/exportación/logout, móvil 390 y 320 px sin desbordamiento, y fallo de consulta sin conteos ficticios. Además 34 comprobaciones de servicios, 96 de seguridad, 61 activos/25 texturas SHA-256, build y npm audit 0 aprobados. Inspección visual de acceso, escritorio y móvil mediante capturas de almacenamiento temporal aislado: ningún registro de prueba se creó en Neon ni en la preview. El adaptador PostgreSQL no se modificó; sus 63 pruebas y CI del commit anterior terminaron aprobados, no se presentan como reejecutadas en esta revisión.

Subida en la misma rama de sesión/PR #1, sin fusionar main. El nuevo diseño requiere desplegar este commit en Render y verificarlo allí: la prueba local no confirma automáticamente la actualización pública. No se modifican los secretos del proveedor.

## Revisión anterior · PostgreSQL opcional y preparación Render + Neon

27/11/2026. El propietario creó el proyecto Neon VITARA Free. **No se ha conectado esta sesión a su base ni desplegado Render; no existe una nueva URL pública comprobada.** Guía paso a paso: `DESPLEGAR-RENDER-NEON.md`. No se pidieron ni publicaron contraseñas o cadenas de conexión.

- Adaptador `pg` opcional con TLS de certificado verificado y parámetros de URL sin posibilidad de sustituir SSL/host. La excepción sin TLS exige simultáneamente entorno test, autorización explícita, loopback y no estar en Render. No se usa la excepción en despliegue.
- Dos documentos JSONB privados en PostgreSQL, inicialización transaccional, copia de estado aislada, cola acotada de operaciones y revisión SQL optimista. Se espera confirmación antes de responder éxito o emitir eventos. Conflictos de otra instancia producen 409; los errores no cambian a JSON ni se muestran como registros guardados.
- Sin `DATABASE_URL`, se conserva el almacenamiento JSON privado local y las funciones previas. Render se niega a iniciar sin conexión PostgreSQL; evita perder registros por su disco efímero. Las bases local y nube no se sincronizan ni importan archivos automáticamente.
- Refresco del estado antes de operaciones persistentes, límites de cuerpo conservados (16 KiB participación / 1 MB solicitudes y respaldo), comprobación de salud SQL y cierre de conexiones en SIGTERM. Sesiones y SSE siguen por proceso: recomendado un único servicio; reiniciar requiere relogin administrativo.
- Nuevo test PostgreSQL crea y elimina su propia base aleatoria exclusivamente en un servidor local de pruebas. GitHub Actions incorpora PostgreSQL desechable, no credenciales de Neon. No se incluyen binarios, bases ni participantes de ensayo en el repositorio.

**Resultados locales de esta revisión:** 63 comprobaciones PostgreSQL aprobadas (persistencia tras reinicios Node, actividad, siete clientes concurrentes, capacidad, idempotencia, respuesta, respaldo/restauración, eliminación, hash administrativo persistido, conflictos, fallos sin fallback, salud y SSL obligatorio); 34 de servicios y 96 de seguridad aprobadas en JSON local. **24/24 pruebas UI aprobadas** (Chromium, un worker, 5,2 min). Inventario de 61 activos y 25 hashes de texturas, build, sintaxis y diff aprobados; npm audit: 0 vulnerabilidades conocidas. Son pruebas locales, no una auditoría de la infraestructura de Neon/Render ni siete dispositivos físicos.

Pendiente: introducir secretos solo en Render, desplegar esta rama, verificar HTTPS/conexión real, reinicio y recuperación del alojamiento, enlace con laptop apagada, ensayo LAN sin WAN y siete dispositivos físicos. Respaldo de solicitudes no incluye participación: la recuperación integral PostgreSQL exige un respaldo privado separado y un ensayo de restauración. No se han cambiado facturación, firewall Windows ni router; no se ha configurado IA externa. Licencias originales intactas.

## Revisión anterior · equipo, entrada multicolor y panel automático

Petición del usuario: incorporar nombres, ampliar animaciones, reforzar protecciones y revisar solicitudes/panel antes de volver a subir.

- Nombres proporcionados por el usuario: **Daniela Arce, Dharma Valle, Zoe Cabrera y Rafael Carbajal**, incorporados en Fuentes / Equipo y README. Se conserva una distribución de roles propuesta para confirmar, sin inventar responsabilidades acordadas.
- Entrada con seis colores (menta, cian, violeta, coral, dorado y verde), partículas del logo durante el ensamblaje, símbolos de salud diferenciados, órbitas con cometas, aurora, señal expansiva suave y parallax de cursor. El logo mantiene su identidad al completar el ensamblaje. Respeta movimiento reducido, salto, pausa al ocultar y móviles. Sin nuevos archivos multimedia pesados. Inspección visual estática en 1440 y 390 px, sin errores de página/desbordamiento. Una captura dinámica headless agotó su tiempo por composición; se repitió con movimiento reducido, videos detenidos y espera de carga/dibujo, no se presenta como prueba de rendimiento en dispositivos físicos.
- Participación genera avisos SSE **sin datos personales** al registrar, cambiar actividad y borrar. El panel hace una consulta autenticada y mantiene respaldo cada 15 s. Prueba del servidor real confirma aparición del perfil y del evento sin clic manual. Consultas cancelables y revisiones de sesión descartan respuestas antiguas tras logout; se limpian listas y formulario de respuesta.
- Nueva prueba de principio a fin: formulario de visitante → código persistido → aparición automática en panel → respuesta administrativa → seguimiento de visitante incluso tras recargar y volver a entrar. Se corrigió que la categoría `servicio` se redujera a medicamento y se retiró la invitación a consultar un código de muestra inexistente. Las pruebas no crean datos en la preview.
- Se limita SSE a **16 conexiones por IP** y 80 globales; 200 conexiones TCP máximas, además de los controles previos. Rechazo comprobado del stream 17 desde una IP. No se anuncia resistencia universal a ataques ni se modifica el router/firewall del usuario. Nueva guía `RED-SEGURA-CONCURSO.md`, incluida regla Windows limitada a Node/puerto/subred privada y cómo retirarla.
- Charité se conserva por petición del usuario, con autoría y condición CC BY-NC 4.0 intactas. “Descarga libre” no elimina la condición no comercial. No se inventan permisos para otros medios aportados.

### Verificación de la ampliación

**24/24 UI aprobadas**, suite completa, Chromium, un worker, 4,9 min; **96 comprobaciones de seguridad/integración**, **34 de servicios**, **61 activos** y 25 coincidencias de texturas SHA-256. `npm audit` sin vulnerabilidades conocidas, build y diff sin errores. Las pruebas de administración se migraron de proxies híbridos a procesos reales aislados: un token de un servidor no debe aceptarse en otro. Se mantuvo esa protección y se corrigió el montaje de pruebas, no se relajaron permisos.

El CI de GitHub de la entrega anterior terminó **aprobado**: [ejecución 46066727793](https://github.com/danielaarcegarcia3-source/VITARA-OFICIAL/actions/runs/46066727793). El nuevo commit debe ejecutar sus propios controles; no extrapolar el resultado anterior. Continúan pendientes el enlace público completo, el ensayo de siete dispositivos físicos y confirmación de permisos de medios aportados. Código se sube a la misma rama/PR #1, sin fusionar main.

## Revisión anterior · consigna, seguridad y preparación para GitHub

Se leyó íntegramente el PDF de la consigna aportado el 27/11/2026. Matriz en `CONSIGNA-CUMPLIMIENTO.md`; no se declara cumplimiento total ni se contrata un servicio de pago.

- Se detectó y corrigió una exposición real: los SSE públicos incluían códigos privados, recursos, alias y respuestas. Ahora solo invalidan y comunican contadores; el panel consulta registros con autorización. Nueva prueba UI del servidor real confirma actualización automática, escape HTML de un registro histórico y borrado autorizado.
- Se corrigió DELETE en el router principal, la validación de origen de rutas antiguas y la confianza en forwarded-host. Escape de salida del panel, CSP con hashes de scripts conocidos, límites de cuerpo y timeouts, escritura confirmada antes de actualizar memoria, arranque cerrado ante corrupción y códigos generados con crypto. Reintentos con clave aleatoria, no por coincidencia de alias/texto de otro usuario.
- Solicitudes nuevas en `data/` o volumen privado. La base histórica de la raíz sigue localmente y se ignora en Git: no se publica ni importa automáticamente. Las credenciales de configuración y perfiles siguen ignoradas. No se han creado cuentas reales ni participantes ficticios en la preview.
- Los SDK de Firebase no tenían imports activos: retirados sin actualizar a ciegas. **npm audit completo: 0 vulnerabilidades conocidas**, frente a 21 iniciales. Firestore inactivo cerrado por defecto. El firewall se describe como filtro HTTP básico, no como blindaje ni certificación de red.
- Créditos distribuidos en `CREDITOS.txt`, licencia Apache 2.0 de Draco añadida y comprobada procedencia de sus archivos glTF frente a Three 0.158.0. Derechos de medios aportados no acreditados por la herramienta: confirmación del propietario pendiente. Charité sigue bajo condición no comercial. No se inventan permisos.
- Herramientas históricas de “prueba” que ejecutaban un servidor simulado sustituidas por entradas al test del servidor real, con datos aislados. Matriz V&V y afirmaciones obsoletas de 12 dispositivos/tiempos/certificación actualizadas. Se prepara workflow CI de lectura, sin secretos y con acciones fijadas por commit; su ejecución remota depende de permisos/disponibilidad de GitHub y no se asume aprobada por haber pasado localmente.

### Resultados locales finales

**23/23 pruebas UI aprobadas** en Chromium headless, un worker, 5,0 minutos. **88 comprobaciones de seguridad/integración** del servidor real, **34 de servicios**, **61 activos** y 25 texturas SHA-256 dentro de los GLB. **0 alertas conocidas en npm audit**, build y `git diff --check` aprobados. El test integrado usa siete clientes SSE simultáneos y siete registros concurrentes: no son dispositivos físicos.

### Pendientes de entrega y despliegue

Subida explícita comprobada: commit de implementación `07b7f3043744e60bd9d59df684fdc7e2158cc961` en origin/arena/ccf66afb-vitara-oficial. [PR #1 abierto y fusionable](https://github.com/danielaarcegarcia3-source/VITARA-OFICIAL/pull/1); main sin fusionar. GitHub inició la verificación automática, cuyo resultado debe consultarse en el PR. No confundir las pruebas locales aprobadas con un resultado remoto aún pendiente. No fusionar `main` ni activar un despliegue estático como sustituto de Node. Falta publicar y verificar un enlace gratuito completo, identificar cuatro integrantes con sus nombres autorizados, confirmar permisos de medios aportados y ensayar siete dispositivos físicos, LAN sin WAN y recuperación integral. Sin proveedor externo de IA ni datos clínicos reales. La consulta de configuración administrativa de Actions devolvió 403; no se cambiaron políticas ni facturación.

## Revisión anterior · globo electrónico, cierres y puntos 3D

- Se incorporó la imagen `image-2.png` aportada por el usuario como `assets/welcome/globo-referencia.png`, combinada con una rejilla proyectada y señales electrónicas. El logo oficial se ensambla en el centro del globo. Los seis iconos de salud ahora también se muestrean y ensamblan a partir de partículas: no aparecen solo como trazos ya dibujados. Nuevo módulo completo `bienvenida-holografica.js`, con límite aproximado de 30 fps, pausa al ocultarse, secuencia de 9 segundos, salto y estado estático para movimiento reducido. No es un nuevo mapa legal ni un modelo clínico.
- Fallo concreto corregido: `#inspector-close` existía sin listener. Ahora cierra el inspector, elimina el estado dividido y restaura el foco. Se añadieron cierres explícitos al menú móvil y a la paleta de navegación; se verificaron fondo, Escape, pestañas, notificaciones y diálogos. Cancelar la edición de perfil no guarda valores. Los diálogos nativos ya no disparan simultáneamente el Escape de las capas del fondo.
- Se ampliaron hospital, quirófano y Charité de 3 a **6 focos educativos cada uno**: **18 puntos** entre esos tres visores. Los cinco puntos del ADN se conservan. Se añaden accesibilidad, preparación, privacidad, dispositivos, consumibles, mantenimiento, trazabilidad y licencia; no se infiere ubicación técnica certificada de componentes ni estado real de una sede. Los GLB se mantienen intactos.
- Se comprobó el estado del remoto: los cambios de esta sesión continúan **sin commit ni push**, y la rama de sesión aún no existía en `origin` al consultar. No se ha publicado el sitio ni cambiado `main`. Nuevo documento `PUBLICAR-VITARA.md` distingue código en Arena, subida a GitHub, alojamiento estático y plataforma Node completa.
- Se permite configurar almacenamiento de solicitudes en un volumen privado mediante `VITARA_REQUESTS_FILE` o `VITARA_DATA_DIR`, conservando por defecto el archivo local original. No se migraron ni borraron datos existentes automáticamente.

### Validación vigente

**22/22 pruebas UI aprobadas** en Chromium headless, un worker, 4,9 minutos; incluyen todos los cierres citados, ensamblaje real del logo y símbolos, móvil y las seis fichas de cada quirófano (incluido abrir/cerrar el último capítulo). **34 comprobaciones de servicios**, **58 activos verificados** y 25 texturas coincidentes por SHA-256 con sus GLB. Build y `git diff --check` sin errores. Inspección visual del globo con logo central en 1440 px y 390 px, sin errores de página.

Siguen pendientes antes de un uso público con datos reales: revisión de vulnerabilidades del árbol existente, permisos de publicación de medios y licencia no comercial de Charité, validación de fuentes sanitarias, HTTPS, secretos y volumen persistente del alojamiento. Ningún resultado se presenta como una auditoría de producción ni una prueba clínica. El proveedor externo de IA sigue sin configurar.

## Ampliación anterior · dispositivos, ayuda y acceso administrativo

Se conserva la revisión anterior y se añade una vista nueva `tecnologia`, enlazada al menú, pestañas, paleta y registro consentido de visitas. `descubrir.js/css` contiene la galería y las nuevas experiencias sin sustituir los módulos originales.

- **4 ilustraciones IA nuevas** (monitor, ecógrafo, bomba de infusión y DEA), declaradas como genéricas y no comerciales. Fichas modales con tres puntos temáticos por dispositivo; búsqueda y filtro, selección de hasta tres dispositivos, tabla de comparación educativa, lista personal de seis preguntas y descarga de una lista de consulta. No hay precios, especificaciones inventadas, stock o cotizaciones.
- **4 referencias de fabricantes** con enlaces oficiales: Philips, Siemens Healthineers, Dräger y B. Braun. Fuentes y limitaciones en `assets/devices/README.md`. No se afirma representación local, autorización, registro sanitario, alianzas ni equivalencia entre imágenes y productos. La referencia de B. Braun se confirmó por resultado de búsqueda del sitio oficial; la extracción completa de esa página falló.
- **Canales**: selector de intención con cinco rutas, menú interactivo de siete opciones del 113, checklist de preparación sin captura de síntomas y tarjeta de contactos VCF. Se corrigió el menú antiguo en la base existente, particularmente salud mental (opción 5), SIS (opción 4), Hospital Digital (opción 2) y SUSALUD (opción 7), siguiendo el portal oficial del MINSA consultado el 27/11/2026. La orientación no es triaje y la emergencia tiene acción directa sin cuestionario.
- **Fuentes**: taller de trazabilidad de cuatro temas y tres etapas (origen/contexto/límites), tres ejercicios de lectura crítica con respuesta explicada, búsqueda de las nueve fuentes existentes y guía de administración. Se conservaron la tabla, sus cifras, fuentes y fechas históricas.
- **Bienvenida**: se suman seis símbolos de salud vectoriales (cruz, pulso, hélice, cápsula, estetoscopio y corazón) con conectores y señales en movimiento alrededor del logo de partículas. Se respetan el salto y movimiento reducido.
- **Acceso al panel**: enlace directo en el menú, formulario inicial abierto cuando está autorizado, guía de prueba de tres pasos y clave aleatoria de configuración habilitada solo en el servidor de la vista previa. La clave se entrega en un archivo privado dentro de `data/`, excluido de Git, build y HTTP; no hay usuario o contraseña de cuenta precreados. El propietario elige sus credenciales, no las comunica en el chat. La configuración se cierra tras crear el primer administrador. Las pruebas NO crean el administrador de la vista previa.

### Verificación actual de la ampliación

- **19/19 pruebas UI aprobadas**, Chromium headless, un worker, 3,6 minutos. Incluyen las 13 regresiones previas y seis nuevas pruebas de alta inicial guiada, dispositivos/filtros/hotspots/comparación/descargas, proveedores/teclado, ayuda/113/contactos, transparencia/quiz/fuentes y adaptación móvil.
- **34 comprobaciones de servicios aprobadas** en almacenamiento aislado, incluyendo visitas al nuevo módulo. Las cuentas y siete perfiles de prueba se eliminan al terminar; no se añaden registros ficticios al portal.
- **56 activos verificados**, incluidos los cuatro dispositivos nuevos, y 25 texturas con coincidencia SHA-256 dentro de sus GLB originales. `npm run build` y `git diff --check` sin errores.
- Inspección visual de dispositivos, canales, fuentes, bienvenida ampliada y alta administrativa. Sin errores de página en esa inspección; anchura móvil comprobada a 390 px.
- No se configuró un proveedor externo de IA ni se altera esa limitación previa del chat. No se ejecutó la suite histórica que genera solicitudes. No se afirma una auditoría WCAG ni validación en dispositivos físicos.

## Revisión anterior · territorios y participación

- Perú: **25 polígonos departamentales** y La Libertad: **12 polígonos provinciales**, extruidos con Three.js. Geometría GeoJSON simplificada de `juaneladio/peru-geojson` (MPL 2.0), no siluetas manuales. Fuente, derivación y hashes en `assets/geo/README.md`. Listado con teclado, selección, giro, zoom y alternativa 2D. Colores categóricos y altura visual, no stock ni topografía. Tablas sanitarias e imágenes originales conservadas.
- Bienvenida: **3.374 partículas** muestreadas del logo oficial, convergencia electrónica, trazas y HUD. Salto, repetición, pausa al ocultarse y movimiento reducido. Base blanca predeterminada con opción editorial persistente.
- Formulario ampliado con correo y territorio opcional. Sincronización voluntaria con consentimiento, máximo **7 perfiles**, retención de 30 días. API y persistencia atómica privada en `data/participacion.json`; no se han añadido usuarios de muestra al portal. Datos y clave de dispositivo eliminables desde Participación. El correo no está verificado.
- Administración autenticada: perfiles, correo, presencia reciente y hasta 200 interacciones por persona. Actualización cada 15 s; sin textos de búsquedas ni chat. Retirados el contador de dispositivos simulados, las credenciales públicas y los accesos/confirmaciones locales que fingían éxito sin servidor. Tokens aleatorios de 8 h, hash scrypt para el administrador creado por configuración inicial. Requiere secretos del operador; sin ellos el acceso permanece cerrado.
- Chat funcional de guía local, con límites explícitos. Adaptador de IA externa por endpoint HTTPS compatible con Chat Completions, clave/modelo privados en el servidor y consentimiento en el chat. **No se ha configurado ni probado un proveedor externo**: no se afirma que ya responda preguntas generales mediante IA. La guía local no inventa respuestas. Mensajes no persistidos por VITARA; si se activa un proveedor este recibe la consulta. Ver requisitos de red y privacidad en `CONFIGURACION-VITARA.md`.
- Detectado y corregido un fallo real de concurrencia: el limitador antiguo consumía el mismo presupuesto de 180 solicitudes/min para imágenes, scripts, modelos y API. Cargas sucesivas detrás del proxy podían impedir iniciar la bienvenida. Ahora separa activos (1800/min) y API (180/min) por IP, además de los límites propios por operación.

### Resultado de validación de esta revisión

- **13/13 pruebas UI aprobadas**, Chromium headless, un worker, aproximadamente 3 minutos. Incluyen registro consentido, consulta y borrado; administración con 7 registros temporales aislados y cierre; mapas 25/12, tema y chat; y las 10 regresiones del ecosistema anterior, incluidos los GLB originales.
- **33 comprobaciones de servicios aprobadas**: persistencia real tras reconstruir el servicio, 7 registros aislados, capacidad, autorización, origen, consentimiento, actividad permitida, eliminación y chat local. Directorios temporales eliminados al terminar; ningún usuario ficticio en el portal.
- **52 archivos verificados**, 25 texturas coincidentes por SHA-256 con sus GLB y hashes/número de features geográficas comprobados.
- `npm run build`, comprobaciones de sintaxis y `git diff --check` sin errores. Capturas de inspección visual de bienvenida, formulario, ambos mapas y chat; ningún error de página en esa inspección.
- No se ejecutó la suite histórica que modifica solicitudes. Las pruebas UI son de escritorio y viewport móvil en Chromium, no certificación WCAG ni verificación física de siete equipos.

### Archivos añadidos en esta revisión

`territorio-3d.js`, `assets/geo/*`, `conexion.js/css`, `server-services.mjs`, `admin-participacion.js/css`, `tests/conexion.spec.js`, `scripts/test-services.mjs` y `CONFIGURACION-VITARA.md`. Se integran en los módulos existentes sin reescribir el proyecto.

## Integración de activos de la revisión anterior

Se recuperaron **solo los tres archivos añadidos** en el commit remoto `49dbae0` («archvios extra») de `origin/main`, sin cambiar de rama ni sobrescribir la aplicación modificada:

| Archivo | Tamaño exacto | Uso |
|---|---:|---|
| `VIDEOBANNER.mp4` | 34 526 219 bytes | Fondo original del acceso, silenciado y con control de pausa |
| `hospital_operating_room.glb` | 30 706 944 bytes | Sala de operaciones, en Equipamiento |
| `modelodehosipitalvisitaVR3D.glb` | 46 555 604 bytes | Recorrido educativo del quirófano Charité, en Planos |

**Aclaración de identidad:** el archivo llamado «visitaVR» contiene «Charité University Hospital – Operating Room» de ChrisRE. No es una habitación de hospitalización. Se muestra su identidad real y la licencia **CC BY-NC 4.0, uso no comercial**. El otro quirófano es de Chenchanchong, CC BY 4.0. Sus metadatos se leyeron directamente de los GLB.

## Arranque

El checkout tiene `index.html`, scripts, estilos, servidor y activos **en la raíz**.

```bash
npm install
npm start
```

Abrir `http://localhost:3000`. El servidor escucha en `0.0.0.0`; el navegador usa rutas relativas para la API. El panel institucional permanece en `admin.html`.

La interfaz también puede abrirse con Live Server desde la raíz. La presentación estática no sustituye las API Node, la persistencia de solicitudes ni SSE.

```bash
npm run build
```

Produce `dist/frontend/`, configurado para Firebase Hosting. No incluye `solicitudes.json`, el servidor ni dependencias Node. Las reglas Firestore existentes permanecen en `rules.rules`. No se añadieron credenciales ni se activaron servicios remotos.

## Nueva dirección visual e interacción

- Paleta combinada: **turquesa, amarillo suave, coral, azul petróleo y verde**, sobre fondo cálido.
- Hero editorial con tipografía de contraste y arco de visualización del ADN real.
- Splash con logo original, líneas de conexión animadas, nodos temáticos, progreso y opción de saltar.
- Secuencia de acceso mantenida: **bienvenida → nombre/rol local → ecosistema**. Puede volver a verse la bienvenida desde el acceso.
- El video del acceso se activa después del splash. Tiene pausa/reproducción manual, fallback gráfico y respeto por la preferencia de movimiento reducido.
- Selector «Conecta a tu manera»: medicamento, orientación y territorio; contenido e imagen contextual, navegación con teclado y acciones hacia módulos existentes.
- Galería editorial de los tres espacios clínicos con **capturas de sus modelos reales**, no imágenes generadas.
- Índice de espacios 3D y recorrido por capítulos.
- Tres puntos educativos por cada espacio clínico, proyectados desde coordenadas del modelo a pantalla; conservan su relación espacial al girar y acercar.
- Fichas tipo presentación interactiva: abrir/cerrar, anterior/siguiente, pregunta contextual, acción relacionada y contador de puntos visitados en esa sesión del visor.
- Los cinco puntos del ADN conservan su información original y añaden anterior/siguiente.
- Composiciones de galería, bandas, rutas editoriales, listas, fichas y tarjetas con perfiles distintos; no se uniformó toda la aplicación en una cuadrícula de tarjetas iguales.
- Estados de error con reintento y contenido accesible. No se fabrican modelos de respaldo con geometría primitiva.

Los puntos son **focos educativos**: no son un inventario técnico certificado, una identificación clínica automática ni una auditoría del quirófano. El movimiento de cámara es una ayuda de exploración, no un recorrido físico validado.

## Motor 3D y rendimiento

Motor oficial Three.js con GLTFLoader, DRACOLoader y OrbitControls, normalización por Box3, centrado y ajuste de escala. Los decodificadores se sirven localmente para que el funcionamiento LAN no dependa de un CDN externo.

- Los GLB grandes solo se descargan cuando la persona pulsa cargar.
- Progreso de descarga real en bytes y porcentaje cuando existe Content-Length.
- Los espacios clínicos no giran automáticamente al cargar; se puede activar la rotación con un botón.
- Renderizado bajo demanda: cambios de cámara, resize o transición de ficha. No se vuelve a dibujar continuamente un espacio que permanece inmóvil.
- Se pausa el renderizado de los espacios fuera de vista, con el acceso superpuesto o con la pestaña del navegador oculta.
- Densidad de píxel limitada a 1.5 en los espacios clínicos.
- Se conserva la geometría y los materiales originales; no se han sustituido los archivos grandes por modelos simplificados ficticios.
- Soporte HTTP Range para multimedia y Content-Length en archivos, de modo que el video pueda solicitar fragmentos en lugar de descargarlo completo antes de empezar.
- Caché revalidable para JS/CSS/JSON y versión de recursos de esta edición para evitar cargar código antiguo en la vista previa.

Se probaron los cuatro GLB presentes y el hospital glTF con sus texturas externas. Draco está configurado; no se afirma haber probado un archivo comprimido que no figure en este inventario.

## Uso de todos los activos gráficos

`assets-manifest.json` contiene el inventario y sus asociaciones actuales.

| Activo | Integración |
|---|---|
| `logo VITARA.jpeg` | Bienvenida, acceso, marca sobre el riel lateral, favicon y pie |
| `adn.glb` | Hero con interacción molecular |
| `low_poly_hospital.glb` | Hospital exterior con puntos educativos |
| `scene.gltf` + `scene.bin` | Fuente alternativa del mismo hospital, no un modelo distinto |
| `hospital_operating_room.glb` | Quirófano con capítulos, fichas y controles |
| `modelodehosipitalvisitaVR3D.glb` | Charité, con capítulos, fichas y atribución no comercial |
| `MAPADELALIBERTAD3D.png`, `mapadelperu3d.png` | Atlas, territorio y rutas contextuales |
| `imagenmanosysalud.jpg` | Atención humana, fondo de respaldo del acceso y comunidad |
| `manomedicadeco.png` | Orientación y ruta de asistencia, sin diagnóstico automatizado |
| `pastillasbotedeco.png`, `pastillasdeco.png`, `pastillasdeco2.png` | Buscador y ruta de medicamentos |
| `suerodeco.png` | Banda de insumos, acceso funcional al buscador |
| `VIDEOBANNER.mp4` | Acceso personalizado |
| `videobannerBUSCADOR.mp4` | Ambiente del buscador |
| `videoparabanner.mp4` | Comunidad y orientación |
| `GIF BANNER.gif` | Acento de comunidad, oculto al reducir movimiento |
| `MUSICADEFONDO.mp4` | Audio flotante bajo demanda, volumen, play/pause y onda |

### Todas las texturas están asociadas

Se extrajeron los bloques de imagen embebidos de los GLB y se compararon mediante **SHA-256** con las imágenes sueltas:

- Texturas Adenine / Double_helical → ADN.
- Colore y Names_and_details → hospital exterior; además son referencias externas del `scene.gltf`.
- Mat3d66, Standard, Material_70 y reflector → quirófano de Chenchanchong.
- Mitte_OP_Tex1 a Tex4 → quirófano Charité.

`unassignedTextures` queda vacío. Estas imágenes ya se utilizan dentro de los materiales de sus modelos; descargarlas otra vez o asignarlas arbitrariamente a otras superficies no sería una integración correcta.

Las miniaturas en `assets/previews/` son renders de los modelos originales. Sus autores, fuentes y licencias se indican en la galería y en `assets/previews/README.md`.

## Archivos principales

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Documento único, acceso y todas las vistas/formularios existentes |
| `ecosistema.css` / `ecosistema.js` | Base visual anterior, perfil local, medios y reproductor |
| `experiencia.css` / `experiencia.js` | Segunda dirección editorial, rutas contextuales, galería, bienvenida y navegación de capítulos del ADN |
| `model-hotspots.js` | Motor de puntos educativos, fichas, cámara, capítulos y estados visitados |
| `vitara-spaces.js` | Carga de modelos, progreso, renderizado bajo demanda y controles |
| `vitara-home.js` | ADN original y su información molecular |
| `src/engine3d.js` | Fuente del motor oficial y utilidades de encuadre |
| `vendor/vitara-three.js`, `vendor/draco/` | Motor empaquetado y decodificadores locales |
| `mapa-real.js` | Atlas e inventario territorial filtrable |
| `server.mjs` | API, persistencia y SSE conservadas; rutas reales, MIME, Range y bloqueo de archivos privados |
| `scripts/build-static.mjs` | Distribución estática sin datos privados del servidor |
| `tests/ecosistema.spec.js` | Pruebas de navegación, modelos, medios y adaptación móvil |

## Correcciones de base que se conservan

- Se eliminó la segunda copia idéntica de `index.html`, sin perder ningún ID funcional original.
- Se repararon las rutas inexistentes a `frontend/`, `backend/`, `css/`, `js/` y `assets/3d/` del checkout original.
- La base existente `solicitudes.json` no se borró ni se reescribió. Un almacenamiento nuevo empieza vacío, sin solicitudes inventadas.
- Se reparó la escala inicial del ADN y el encuadre de los espacios.
- Se habilitaron texturas blob y WebAssembly de manera acotada en la CSP; la vista previa puede embeberse en los dominios Arena/E2B declarados.
- Se sustituyó la constelación de esferas por un atlas de los mapas originales. El atlas original y las tablas territoriales siguen disponibles; la nueva revisión reemplaza las siluetas esquemáticas por polígonos reales.
- Los contenedores de mapas tienen altura explícita y recálculo al abrir su vista.
- Los datos del servidor no se sirven como archivos estáticos.

## Datos, mapas y privacidad

No se añadieron cifras sanitarias, pacientes, existencias ni establecimientos inventados. Se conservaron las fuentes y fechas declaradas en el proyecto. Eso **no equivale a una nueva verificación independiente** de sus cifras.

Los mapas originales son ilustraciones sin georreferenciación. No se colocaron rutas arbitrarias como si fueran indicaciones reales. El visor territorial nuevo usa los polígonos GeoJSON simplificados descritos arriba. El directorio usa únicamente la base local y no afirma contener los 339 registros completos.

El nombre de usuario se guarda en `g3.perfil` del dispositivo y no se envía a la API de solicitudes. En la revisión vigente se añade una API separada para sincronizar el perfil solo con consentimiento. Es personalización, **no autenticación**; el rol elegido no concede permisos institucionales. Cerrar la sesión retira el nombre y pausa el audio. Se conserva la opción de borrar todos los datos locales.

## Verificación

```bash
npx playwright install chromium
npm test
```

También puede usarse un navegador instalado:

```bash
CHROMIUM_PATH=/ruta/al/chromium npm test
```

**10 regresiones de la revisión anterior, incluidas en las 13 aprobadas actualmente**:

1. Secuencia, validación del nombre, persistencia y cierre.
2. Diez vistas, búsqueda, atlas, filtros y fichas.
3. ADN/hospital reales, glTF externo, encuadre y hotspots.
4. Navegación móvil a 390 px y ausencia de desbordamiento horizontal.
5. Recursos públicos y bloqueo de archivos privados.
6. Fallo del ADN sin sustituto ficticio.
7. Audio pausado inicialmente, volumen, IDs únicos y movimiento reducido.
8. Ambos quirófanos nuevos: carga real, fichas, anterior/siguiente, capítulos y cierre con Escape.
9. Selector editorial por teclado, galería bajo demanda y bienvenida repetible.
10. Inventario completo, miniaturas, solicitudes Range y rechazo de rangos inválidos.

Las pruebas no crean solicitudes ni ejecutan la suite histórica de concurrencia. Esta sigue disponible como `npm run test:concurrency`, solo para una copia de pruebas porque genera solicitudes de demostración.

## Límites antes de producción

- El archivo VR subido es un quirófano, no una habitación de hospitalización; para un recorrido de habitación hará falta ese modelo específico.
- La licencia de Charité es no comercial. Revisar autorización antes de un uso comercial.
- Revisar las fuentes sanitarias y fechas contra documentos oficiales.
- Configurar credenciales administrativas por variables de entorno y revisar el endurecimiento del servidor antes de publicarlo. El acceso por nombre no sustituye la autenticación institucional.
- En la revisión inicial, `npm audit --omit=dev` detectó 21 vulnerabilidades en el árbol existente (1 baja, 9 moderadas, 10 altas, 1 crítica). No se aplicó una migración forzada que pudiera romper Firebase.
- No se afirma una auditoría completa WCAG, una prueba física multi-dispositivo ni compatibilidad verificada en todos los móviles. Las validaciones realizadas son las enumeradas arriba.
