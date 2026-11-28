# VITARA · Guion de exposición y demostración

**15:00 incluidos clics, pausas y participación.** Daniela Arce y Dharma Valle conducen. Zoe Cabrera: **55 s en tres relevos (15 + 25 + 15)**. Rafael Carbajal: **45 s en tres relevos (15 + 15 + 15)**. Son tiempos objetivo de ensayo, no una duración certificada de lectura.

> Perú es el centro de la propuesta. La conversación avanza mediante preguntas y respuestas, sin reservar un bloque aislado para cada integrante. Las instrucciones entre corchetes no se pronuncian. La prueba principal es visitante → consulta → panel → respuesta → seguimiento. No se ha certificado aquí el despliegue ni OAuth real. Ver [DOCUMENTACION-DEMO-VIGENTE.md](DOCUMENTACION-DEMO-VIGENTE.md).

## Escaleta y relevos

| Reloj | Voces | Evidencia / propósito |
|---|---|---|
| 00:00–02:00 | Daniela ↔ Dharma | Chávez → INEI Perú → reflexión del equipo → problema y ODS 3 |
| 02:00–03:00 | Daniela ↔ Dharma | HTML, CSS, JavaScript, Three.js; API Node, POST/GET y JSON |
| 03:00–03:15 | Rafael | Verificación, validación y documentación |
| 03:15–04:00 | Dharma ↔ Daniela | PostgreSQL / JSON local; permisos y SSE |
| 04:00–04:25 | Daniela ↔ Dharma | Bienvenida, acceso visitante y Google sin fingir verificación |
| 04:25–04:40 | Zoe | Experiencia elegida, no cargo verificado |
| 04:40–05:40 | Daniela ↔ Dharma | Buscar → ficha → preparar consulta |
| 05:40–06:30 | Daniela ↔ Dharma | Perú: 24 departamentos y Callao; fuente y fecha |
| 06:30–07:20 | Dharma ↔ Daniela | La Libertad: reporte regional, no stock en vivo |
| 07:20–07:45 | Zoe | Adultos mayores y texto grande, elección voluntaria |
| 07:45–09:00 | Daniela ↔ Dharma | Gestión: 4 cajas, uso semanal 10, diferencia 6 |
| 09:00–09:45 | Daniela ↔ Dharma | Visitantes envían una consulta de ensayo y guardan código |
| 09:45–10:00 | Rafael | Comprobar registro real y contar resultados |
| 10:00–11:00 | Dharma ↔ Daniela | Panel privado → respuesta de ensayo → seguimiento |
| 11:00–12:00 | Daniela ↔ Dharma | Resultados reales, recarga y persistencia |
| 12:00–12:15 | Rafael | Límite de la evidencia y validación pendiente |
| 12:15–13:00 | Dharma ↔ Daniela | Alternativa local/LAN y base independiente |
| 13:00–13:20 | Daniela ↔ Dharma | Beneficio esperado en Perú, no impacto inventado |
| 13:20–13:35 | Zoe | Próxima prueba de comprensión y lectura |
| 13:35–15:00 | Daniela ↔ Dharma | Límites, mejora responsable y cierre |

**Interpretación:** respuestas naturales a la última idea, no preguntas de examen ni nombres anunciados en cada relevo. Quien no habla maneja la pantalla. Las esperas son parte del tiempo; no rellenarlas leyendo más funciones. Si falta tiempo, reducir mapa/3D, nunca el circuito de consulta. Ensayar 14:30 para dejar 30 s de margen.

---

# 1 · Del Perú al propósito · 00:00–02:00

**Daniela:**
> «La preocupación máxima del hombre debe ser el hombre mismo».
>
> Lo expresó el doctor Ignacio Chávez. Si ponemos a la persona en el centro, también tenemos que mirar lo que ocurre en nuestro país.

**Dharma:**
> En el Perú, el INEI informó que, entre enero y marzo de 2025, el **38,1 % de las personas con algún problema de salud acudió a un establecimiento en busca de atención**. No significa que el resto no recibiera ningún tipo de atención; sí nos invita a preguntarnos cómo acompañamos a quien necesita orientarse.

**Daniela:**
> De poco sirve que existan respuestas, si quienes las necesitan no pueden encontrarlas; de poco sirve que existan recursos, si no logramos hacerlos llegar. Porque el verdadero valor de la salud no está únicamente en lo que tenemos, sino en que nadie quede desconectado de aquello que necesita.

**Dharma:**
> Esa es nuestra reflexión. Pero una página no puede resolver por sí sola las distancias, el abastecimiento o la falta de personal. ¿Qué parte sí podemos trabajar?

**Daniela:**
> La conexión entre encontrar información, formular una necesidad y saber qué respuesta recibió. De ahí nace VITARA, una propuesta centrada en ciudadanía, personal de salud y gestión en el Perú.

**Dharma:**
> Nuestro vínculo principal es el **ODS 3, Salud y bienestar**. La infraestructura digital y el acceso comprensible a la información también se relacionan con los ODS 9 y 10. Ahora mostraremos qué construimos, sin confundir una propuesta con resultados que todavía no hemos medido.

**Fuentes de apertura:** Ignacio Chávez, citado por Ruy Pérez Tamayo en «Humanismo y medicina», Academia Mexicana de Ciencias: https://comunicacion.amc.edu.mx/wordpress2019/comunicados/humanismo-y-medicina. La reflexión «De poco sirve…» es del equipo, no de Chávez. INEI/ENAHO, T1-2025: https://www.gob.pe/institucion/inei/noticias/1192559-38-1-de-la-poblacion-con-algun-problema-de-salud-acudio-a-un-establecimiento-en-busca-de-atencion. El indicador incluye farmacias y boticas; no convertir el 61,9 % en personas sin ninguna atención ni atribuir el dato a una causa única. Es una referencia histórica, no una medición de noviembre de 2026.

# 2 · Cómo lo construimos · 02:00–04:00

[Mostrar Inicio y un esquema breve. No abrir terminal ni credenciales.]

**Daniela:**
> ¿Cómo pasamos de esa idea a algo que funciona? Con dos espacios: el portal del visitante y un panel privado del operador.

**Dharma:**
> En el **frontend** usamos **HTML** para estructurar, **CSS** para el diseño adaptable y **JavaScript** para búsquedas, formularios e interacciones. **Three.js** permite manipular los modelos 3D educativos.

**Daniela:**
> Pero el formulario no se queda solo en la pantalla.

**Dharma:**
> Exacto. El **backend**, con **Node.js**, recibe y valida los datos. Nos comunicamos mediante una **API**: **POST** envía una consulta y **GET** recupera su estado. La información viaja en formato **JSON**.

**Daniela:**
> Y que se vea bien no basta para decir que funciona. ¿Cómo distinguimos eso?

**Rafael · 03:00–03:15:**
> Con verificación: comprobar que el sistema hace lo previsto. Y con validación: comprobar si ayuda a las personas. La documentación separa lo implementado de lo pendiente; no son lo mismo.

**Dharma:**
> Esa separación también está en el almacenamiento. La modalidad pública configurada usa **PostgreSQL**; la alternativa local puede guardar archivos JSON privados. Son instalaciones distintas, no bases sincronizadas.

**Daniela:**
> ¿Y cómo se entera el operador de una consulta nueva?

**Dharma:**
> Con **SSE**, eventos enviados por el servidor para avisar que hubo cambios. El panel autorizado pide después los detalles. No difundimos el texto privado de las consultas en ese aviso general.

**Daniela:**
> Entonces vamos a seguir una necesidad desde el portal hasta su respuesta.

**Control técnico:** confirmar PostgreSQL antes de describir el despliegue. En Render se exige `DATABASE_URL`; nunca mostrarla. Google verifica identidad, no cargo; Gestión no da acceso al panel. No presentar Three.js como autoría propia de los modelos.

# 3 · Demo conversada · 04:00–11:00

## 04:00–04:40 · Acceso con decisión de la persona

[Portal público y enlace/QR autorizados. Dejar ver la bienvenida; se puede saltar con su botón. Entrar sin cuenta.]

**Daniela:**
> Esta es la bienvenida de VITARA. Podemos verla o saltarla. Para participar no necesitamos pedirles una cuenta personal.

**Dharma:**
> Google puede verificar nombre y correo si está configurado. Hoy podemos explorar sin conectarlo. ¿Y la experiencia de uso?

**Zoe · 04:25–04:40:**
> La elige la persona: Ciudadanía, Personal de salud o Gestión. Esa elección cambia las prioridades de la pantalla; no verifica un cargo ni concede permisos de administrador.

## 04:40–05:40 · De buscar a preparar una consulta

[Elegir Ciudadanía. Señalar un componente del ADN como máximo 8 s. Buscar un recurso del catálogo ensayado; abrir ficha y preparar consulta.]

**Daniela:**
> Empezamos en Ciudadanía. La parte visual ayuda a explorar, pero la tarea principal es encontrar una referencia y saber qué podemos hacer con ella.

**Dharma:**
> Buscamos un recurso. La ficha muestra información registrada; eso no confirma que hoy exista stock en una sede.

**Daniela:**
> Entonces, si necesito verificarlo, ¿el buscador ya está enviando mi pregunta?

**Dharma:**
> No. Primero prepara una consulta. Revisamos recurso, cantidad, unidad, sede y pregunta; solo se envía al confirmar. El código aparece cuando el servidor acepta el registro. Si hay un error, no simulamos un envío exitoso.

**Daniela:**
> Esa diferencia es importante: encontrar información no es recibir una reserva.

[Dejar el borrador sin enviar; no recomendar medicamentos ni dosis. Si Google no se probó, decir «La integración externa no forma parte de la evidencia validada de hoy». Nunca introducir un Gmail ficticio para fingir verificación.]

## 05:40–06:30 · Perú y territorio

[Abrir Mapa, una referencia con fuente/fecha. No recorrer todo el país.]

**Daniela:**
> ¿Por qué incorporar un mapa del Perú y no quedarnos en una lista?

**Dharma:**
> Porque el territorio importa. Mostramos los **24 departamentos y el Callao**, con referencias documentales para explorar. No implica cobertura confirmada en cada punto ni el mismo detalle en todos los lugares.

**Daniela:**
> Aquí revisamos fuente y fecha. Una dirección puede orientar, pero no equivale a una cita ni a disponibilidad confirmada. Esa es la diferencia entre mostrar un dato y prometer una atención.

## 06:30–07:20 · Profundizar sin exagerar

[Abrir Tablero SISMED; comparar solo dos redes o dos meses.]

**Dharma:**
> En La Libertad podemos profundizar con el reporte incorporado: comprende **339 IPRESS** y registra un indicador regional de disponibilidad de **92,9 %**, con corte al **31 de octubre de 2026**.

**Daniela:**
> ¿Eso significa que cualquier medicamento está disponible en todas esas sedes?

**Dharma:**
> No. Es un indicador agregado del reporte, no inventario en vivo por producto. Tampoco confundimos esas 339 IPRESS con la muestra local de fichas del directorio.

**Daniela:**
> Por eso mostramos el alcance y el corte: un porcentaje sin contexto puede dar una seguridad que el dato no permite.

**Comprobación obligatoria:** estas cifras provienen del reporte incorporado y `datos-reales-peru.js`. Abrir el documento regional primario conservado por el equipo antes de exponer; no presentar el archivo JS como auditoría independiente. Si no se puede comprobar el corte, omitir las cifras y enseñar solo la lectura de fuente/fecha.

## 07:20–07:45 · Una elección visible

[Zoe abre Comunidad, selecciona Adultos mayores y activa texto grande.]

**Zoe · 25 s:**
> También importa cómo leemos esa información. Aquí elijo Adultos mayores y activo texto grande. La preferencia queda en este dispositivo; no necesitamos pedir una edad exacta ni deducirla de Google. Puedo cambiar el público desde Inicio. Es una ayuda de lectura, no una certificación de accesibilidad.

## 07:45–09:00 · Gestión: una necesidad sencilla

**Daniela:**
> Ya vimos la consulta de una persona. ¿Qué cambia para quien organiza recursos?

[Cambiar a Gestión; plan semanal solo aquí. Introducir Guantes de examen / Cajas / Tengo 4 / Usaré 10. Pulsar Ver si alcanza.]

**Dharma:**
> Aparece este plan de siete días. Tengo cuatro cajas y preveo usar diez: faltarían seis. Es una diferencia sencilla que ayuda a formular la necesidad.

**Daniela:**
> ¿El sistema consultó el inventario de un hospital para calcularlo?

**Dharma:**
> No. Son valores que ingresamos nosotros, de ensayo. Al preparar la consulta se conservan cantidad y unidad; todavía tenemos que revisar la sede y confirmar el envío.

**Daniela:**
> Entonces no estamos comprando ni reservando. Estamos dejando una necesidad clara para que el operador pueda responderla.

[Mostrar borrador y diferencia 6. No llamarlo optimización de cadena de suministro. Si se envía el caso del equipo, guardar su código y distinguirlo de los registros de visitantes.]

## 09:00–10:00 · Ahora participa el público

**Daniela:**
> Ahora les toca. Por equipo, envíen una consulta: recurso «Guantes de examen — ensayo», cantidad dos, unidad cajas y alias «Mesa A» o «Mesa B». No escriban DNI, diagnósticos ni datos personales.

**Dharma:**
> Conserven el código privado. Vamos a comprobar que la consulta llegó al servidor y después recuperar su respuesta. Seleccionar una sede no significa que estemos contactándola automáticamente.

[Esperar 20–25 s. Panel privado ya autenticado en segunda ventana; no proyectar contraseñas. Anotar diferencia de registros antes/después.]

**Rafael · 09:45–10:00:**
> Aquí verificamos un resultado concreto: envío aceptado, registro en el panel y recuperación con código. Contamos consultas nuevas y equipos que completaron la tarea; siete pestañas no equivalen a siete dispositivos.

## 10:00–11:00 · La respuesta cierra el circuito

[Abrir la consulta de un visitante que autorice proyectarla.]

**Dharma:**
> Esta consulta llegó al panel. Para entrar aquí usamos una sesión independiente: elegir Gestión no concede este acceso.

**Daniela:**
> ¿Qué vamos a responder sin prometer algo que no verificamos?

**Dharma:**
> «Ensayo recibido por el operador de VITARA. No confirma existencias; consulta con la sede antes de desplazarte».

[Publicar respuesta. El visitante consulta con su código. No difundir todos los códigos.]

**Daniela:**
> Ahora recuperamos esa respuesta desde el lado del visitante. Respondida significa que se publicó una nota; no que se haya entregado un recurso.

**Dharma:**
> Ese es el circuito completo: una necesidad registrada, una respuesta identificable y una forma de volver a consultarla. No afirmamos que haya llegado a un hospital o al MINSA.

# 4 · Qué demostramos y qué falta · 11:00–13:00

[Completar con resultados reales; si falló algo, declararlo y usar la contingencia.]

**Daniela:**
> ¿Qué podemos afirmar después de esta prueba?

**Dharma:**
> Recibimos **[N] consultas nuevas** y publicamos **[R] respuestas**. **[E] equipos físicos** completaron el recorrido. Si un envío falló, no lo contamos como éxito.

**Daniela:**
> Podemos recargar y recuperar esta consulta con su código. Eso muestra persistencia en esta instalación, no una sincronización entre todas las versiones de VITARA.

[Recargar y recuperar una consulta de ensayo consentida.]

**Dharma:**
> Y mantenemos separadas identidad, experiencia de uso y administración. La persona decide si conecta Google; el operador necesita autorización propia. Tampoco pedimos datos clínicos para esta demostración.

**Daniela:**
> Con eso comprobamos el recorrido técnico. ¿Ya podemos decir que mejoramos el acceso a la salud?

**Rafael · 12:00–12:15:**
> Todavía no. Las pruebas técnicas no reemplazan la validación con beneficiarios. Falta observar tareas con personas reales, registrar errores y contrastar si entienden la información. La documentación debe conservar esa diferencia.

**Dharma:**
> También preparamos una alternativa local. Puede funcionar sin Internet si el servidor está activo y los equipos comparten una red local preparada.

**Daniela:**
> Pero es otra base. No recupera automáticamente los registros de la nube; y dos ventanas de una laptop no prueban el acceso de siete equipos por LAN.

**Dharma:**
> Si hoy esa red no se probó, lo declaramos pendiente. La alternativa se demuestra con las condiciones reales, no solo con la palabra «offline».

# 5 · Beneficio esperado y cierre · 13:00–15:00

**Daniela:**
> Volvamos al Perú. No prometemos resolver todas las barreras del sistema de salud. Proponemos reducir una desconexión concreta: información dispersa, una pregunta sin registro y una respuesta difícil de recuperar.

**Dharma:**
> El beneficio esperado necesita medirse. ¿Qué observaríamos primero?

**Zoe · 13:20–13:35:**
> Si una persona encuentra la orientación y entiende el siguiente paso. Probaríamos lectura y texto grande con usuarios reales, sin confundir activar una opción con demostrar que ya es accesible para todos.

**Daniela:**
> También mediríamos cuántas personas completan el envío, cuánto tardan y cuántas recuperan la respuesta. Esas medidas sí corresponden a lo que construimos; no equivalen a vidas salvadas ni a atención médica garantizada.

**Dharma:**
> VITARA no diagnostica, no prescribe, no reserva medicamentos ni garantiza stock o citas. Las consultas llegan al operador de esta instalación, no automáticamente a establecimientos o autoridades.

**Daniela:**
> El siguiente paso es validar con usuarios y personal de salud, corregir barreras y mantener fuentes actualizadas. Si buscamos una integración institucional, necesitamos acuerdos, permisos y datos verificables.

**Dharma:**
> También revisar las condiciones de alojamiento y los planes gratuitos antes de cada despliegue. Una herramienta responsable reconoce sus límites técnicos y operativos.

**Daniela:**
> Porque poner a la persona en el centro no es solo una frase de apertura: es procurar que entienda qué encontró, qué puede preguntar y qué respuesta recibió.

**Dharma:**
> Información con fuente, necesidades con seguimiento y límites claros.

**Daniela · últimos 10–15 s:**
> Ese es el aporte que queremos construir desde el Perú. Somos VITARA. La salud conecta. VITARA transforma.

---

# Preparación de la demo: instrucciones operativas

## A · Antes del turno — lista obligatoria

1. **Acordar con la organización** cómo entran los equipos visitantes. No improvisar una red alternativa ni un QR contrario al mecanismo asignado.
2. Comprobar que el servicio público tiene el commit de esta entrega. Abrir desde una segunda red/dispositivo: portal, envío, panel, respuesta y seguimiento. El hecho de que GitHub tenga un commit no prueba el despliegue.
3. Decidir de antemano si Google se demuestra: requiere variables privadas, callback exacto, Gmail autorizado y una prueba completa. Si no, visitante es la ruta principal; no bloquear el turno por OAuth. No usar `example.test` en el portal público ni habilitar banderas de test en producción.
4. Tener dos ventanas separadas: **visitante** y **operador**. Iniciar la sesión administrativa antes de proyectar. No compartir su URL con token, credenciales, `.env`, consola de Render ni pantallas de variables.
5. Preparar instalación local con Node y `node_modules` ya instalados. No depender de `npm install` durante una caída. Si se usará JSON, arrancar sin `DATABASE_URL`/`RENDER=true` en ese proceso local, sin borrar ni editar las variables del servicio público. El servidor escucha en `0.0.0.0:3000`.
6. Confirmar IP LAN real del anfitrión y firewall privado. Los visitantes usan `http://IP-DEL-ANFITRION:3000`; **no `localhost` de su equipo**. El panel local usa esa misma instalación.
7. Probar siete dispositivos físicos, no solo pestañas, cuando la organización los permita. Registrar fecha, versión, red, acciones, éxitos/fallos. Si falta, conservarlo como pendiente.
8. Revisar recursos cargados y ruta de demo. No descargar quirófanos grandes durante los siete minutos; mostrar sus tarjetas o un modelo precargado. No consumir la demo recorriendo los tres modelos.
9. Abrir una evidencia real de pruebas de la versión final, sin secretos. Los resultados históricos no sustituyen la ejecución actual. Tener a mano `AUDITORIA-VITARA.md`, `V_AND_V_MATRIZ.md`, esta guía y `DOCUMENTACION-DEMO-VIGENTE.md`.
10. Confirmar condiciones gratuitas actuales de alojamiento/base de datos y ausencia de servicios facturables habilitados. No prometer gratuidad eterna ni planes con tarjeta. El código no activa pagos; las cuentas/planes deben verificarse en sus paneles privados.
11. Anotar contadores iniciales; no borrar datos ajenos para que el panel se vea vacío. Utilizar alias y recursos marcados como ensayo. Borrar solo registros del ensayo con autorización al terminar.
12. Ensayar 14:30 para reservar 30 s de contingencia. Llevar cronómetro visible para el equipo.

## B · Hoja de acciones de visitantes

> Entra por el enlace que indique la organización → Explorar sin cuenta → Ciudadanía → Encontrar atención → Solicitar una verificación. Recurso: «Guantes de examen — ensayo». Cantidad: 2. Unidad: cajas. Selecciona una sede de referencia; no significa que estés contactándola. Alias no personal: Mesa A/B/C. Envía una vez y conserva el código. No compartas DNI, correo ni diagnósticos. Cuando el equipo expositor avise, consulta el estado con tu código.

Usar visitantes sin sincronización permite generar consultas reales en el servidor sin pedir correos reales ni consumir el cupo de siete perfiles consentidos. **Siete perfiles guardados no es el límite general de visitantes o solicitudes.** No mostrar públicamente todos los códigos. Elegir un visitante que autorice proyectar su consulta de ensayo.

## C · Evidencia de resultados: completar, no inventar

| Medida | Antes | Después | Interpretación |
|---|---|---|---|
| Total de consultas | ___ | ___ | La diferencia es el número nuevo del ensayo |
| Respondidas | ___ | ___ | Respuestas publicadas, no entregas |
| Equipos físicos que completaron el flujo | — | ___ | Contar dispositivos/equipos, no streams SSE |
| Errores observados | — | ___ | Registrar y explicar; no ocultarlos |
| Consulta recuperada tras recarga | — | Sí / No | Persistencia visible en esta instalación |
| Local con WAN desconectada y LAN activa | — | Sí / No / No probado | No confundir localhost de una laptop con acceso multiusuario LAN |

No exportar el listado de perfiles para mostrarlo al jurado. Si se usa un respaldo, que sea de ensayo y protegido: los archivos pueden contener consultas.

## D · Si algo falla

| Situación | Acción de pantalla | Frase honesta |
|---|---|---|
| OAuth falla | Entrar sin cuenta, sin rellenar Gmail ficticio | «La integración externa no respondió; el flujo principal no depende de ella». |
| Carga de modelo lenta | Cerrar visor y continuar con solicitud | «El modelo es educativo; priorizamos demostrar el circuito operativo». |
| Un visitante no recibe código | Revisar error y reintentar conscientemente; no contar como enviado | «No llegó confirmación del servidor; no vamos a inventar el registro». |
| SSE se interrumpe | Usar Actualizar si existe y declarar que fue manual | «La actualización automática se interrumpió; consultamos de nuevo el mismo servidor». |
| Sitio público no responde | Pasar a la instalación local preparada; compartir su enlace autorizado | «Esta es otra instalación y otra base. No estamos recuperando automáticamente los datos de la nube». |
| No hay red compartida | Mostrar cliente y panel locales en dos contextos; declarar el límite | «Podemos demostrar el flujo local en este equipo, pero hoy no acreditamos acceso LAN de siete dispositivos». |
| Nadie ha validado un dato de stock | Respuesta de ensayo, sin disponibilidad certificada | «Respondida significa que hay una nota del operador, no que exista el recurso». |
| Queda menos de un minuto de demo | Saltar mapas/3D, no el circuito | Conservar envío → panel → respuesta → seguimiento. |

## E · Correspondencia con la rúbrica

| Criterio (0–4) | Evidencia que verá el jurado | Evitar |
|---|---|---|
| 1. Problemática y ODS | INEI con denominador/periodo, beneficiarios, objetivo concreto, ODS 3 principal | Convertir el dato en causalidad o afirmar que resolvemos la infraestructura física |
| 2. Pertinencia e innovación | Dato con límites → consulta trazable; plan semanal solo para Gestión; personalización por experiencia/público | Presentar una galería 3D como la solución logística o una resta como optimizador |
| 3. Funcionamiento tecnológico | Solicitudes reales de visitantes, mismo servidor/panel, respuesta y recuperación; almacenamiento y alternativa local | Capturas preparadas haciéndolas pasar por acciones en vivo, SSE = personas, cloud = local |
| 4. Diseño, UX y accesibilidad | Selección de experiencia/público, simplificación semanal, foco visible, texto ampliable, menú progresivo | Afirmar cumplimiento WCAG o accesibilidad universal sin evaluación |
| 5. Comunicación y equipo | Cuatro voces repartidas, relevos claros, dominio del circuito y respuestas transparentes | Rafael/Zoe solo saludando; memorizar funciones que no pueden demostrar |

Rúbrica no otorga puntos automáticamente por cantidad de pruebas o pantallas. La solidez está en justificar decisiones y enseñar evidencia pertinente.

## F · Respuestas cortas para preguntas del jurado

- **¿Es stock en tiempo real?** No. El reporte tiene fecha de corte. Las consultas y respuestas del portal sí se registran durante el uso, pero no consultamos almacenes hospitalarios automáticamente.
- **¿Cómo saben que atienden una necesidad?** Hemos verificado el flujo y planteado tareas; la validación con beneficiarios reales y mediciones de impacto sigue pendiente.
- **¿Qué almacena?** Consultas, estados/respuestas y, solo con consentimiento, perfiles/actividad permitida. No guardamos mensajes del orientador ni pedimos información clínica. El servidor y el alojamiento pueden tener registros técnicos; no prometemos anonimato absoluto.
- **¿Para qué sirven el ADN y los modelos?** Para exploración educativa. Los componentes tienen correspondencia estructural; no diagnostican ni indican tratamientos.
- **¿Gestión es administrador?** No. Es una prioridad de contenido. Administración exige autenticación y permisos separados.
- **¿Cómo funciona el plan semanal?** Uso previsto menos existencias, mínimo cero. Ejemplo 10−4=6 cajas. Es una estimación declarada que prepara una consulta, no una compra ni una distribución automática.
- **¿Qué cambia por edad?** La orientación elegida y la lectura disponible; no hay perfilado automático de Google ni recomendaciones clínicas por edad. Seleccionamos el público al que se dirige la orientación, no una fecha de nacimiento.
- **¿Usaron IA?** Arena se utilizó como apoyo de desarrollo, junto con revisión y pruebas del equipo. El orientador local no se presenta como un médico ni como IA general conectada. No atribuir capacidades de un proveedor no configurado.
- **¿Es gratis?** La implementación no requiere licencias pagadas; usamos modalidades gratuitas verificadas por el equipo. Los planes externos tienen límites y deben revisarse; la alternativa local no contrata un servicio.

## Vocabulario técnico para dominar, no recitar

| Término | Qué significa aquí | Ejemplo que se puede señalar |
|---|---|---|
| HTML | Lenguaje de marcado que estructura el contenido; no es el motor de las interacciones | Formularios, títulos y etiquetas de campos |
| CSS | Reglas de presentación y adaptación de tamaños | Distribución móvil, colores, hovers y texto legible |
| JavaScript | Lenguaje de programación de las interacciones; también se ejecuta en servidor mediante Node.js | Filtros, cálculo semanal y envío del formulario |
| Frontend / backend | Interfaz del navegador / lógica y permisos del servidor | Visitante prepara consulta; servidor la valida y guarda |
| Three.js | Biblioteca JavaScript para gráficos 3D | Giro y selección de componentes del ADN; no crea automáticamente el GLB |
| Node.js | Entorno de ejecución, no un lenguaje aparte | Servidor HTTP y rutas de la API |
| API, POST y GET | Contrato entre interfaz y servidor; POST envía, GET consulta en estos ejemplos | POST /api/solicitudes; GET /api/solicitudes?codigo=... |
| JSON | Formato de datos; no es un lenguaje de programación ni PostgreSQL | Cuerpo de una petición; archivos privados en modalidad local |
| PostgreSQL | Base de datos relacional; usa SQL y requiere configuración privada | Persistencia pública con DATABASE_URL, sin mostrar su valor |
| SSE | Flujo de avisos del servidor al navegador; no es un chat bidireccional | Evento de cambio → panel actualiza sus datos autorizados |
| Validación y autorización | Datos admisibles / permiso para una operación | Rechazar cantidades inválidas; impedir listar consultas sin sesión |
| Playwright | Herramienta de automatización del navegador | Pruebas reproducibles de acceso, formularios y panel |

No llamar a HTML/CSS «los tres lenguajes de programación» junto a JavaScript, a Node.js «nuestro lenguaje», ni a SSE WebSocket. El servidor usa HTTP nativo de Node y dependencias como pg; no afirmar que el backend usa Express o Firebase. Un resultado de prueba no implica validación clínica.

## Fuentes y lectura de respaldo

1. Ignacio Chávez, citado por Ruy Pérez Tamayo en «Humanismo y medicina», Academia Mexicana de Ciencias: https://comunicacion.amc.edu.mx/wordpress2019/comunicados/humanismo-y-medicina
2. INEI, «38,1% de la población con algún problema de salud acudió a un establecimiento en busca de atención», T1-2025: https://www.gob.pe/institucion/inei/noticias/1192559-38-1-de-la-poblacion-con-algun-problema-de-salud-acudio-a-un-establecimiento-en-busca-de-atencion
3. «Rubrica_para_Code_Battle (1).pdf», 1 página, entregado por el equipo: cinco criterios, máximo 20 puntos por jurado.
4. «Consigna Oficial Code Battle — Concurso final 2026», entregada por el equipo: demostración pública/local, privacidad, costo cero, pruebas y exposición de cuatro integrantes.
5. «Documentación técnica Vitara.pdf», 11 páginas, entregada por el equipo: antecedente conceptual; correcciones de alcance en DOCUMENTACION-DEMO-VIGENTE.md.
6. Código de esta versión: server.mjs, server-services.mjs, server-persistence.mjs, google-auth.mjs, vitara-requests.js, abastecimiento.js y tests/. La rúbrica y los PDF no reemplazan comprobar la versión desplegada.
