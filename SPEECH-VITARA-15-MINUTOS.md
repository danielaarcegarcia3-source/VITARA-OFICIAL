# VITARA · Guion de exposición y demostración

**Duración: 15:00, incluyendo clics, carga y participación de visitantes.**
**Daniela Arce + Dharma Valle:** llevan la exposición y la demostración. **Zoe Cabrera:** 55 segundos. **Rafael Carbajal:** 45 segundos, Verification & Validation y documentación.

> Este documento está contrastado con la rúbrica adjunta (5 criterios, 0–4 cada uno, máximo 20), la consigna y el código de esta rama. El PDF «Documentación técnica Vitara» contiene funciones aspiracionales: no debe leerse como evidencia de implementación. La actualización técnica está en [DOCUMENTACION-DEMO-VIGENTE.md](DOCUMENTACION-DEMO-VIGENTE.md). No se ha certificado aquí el despliegue ni el acceso real con Google. Ensayar con cronómetro y ajustar silencios, no acelerar el discurso para rellenar.

## Dirección de la presentación

- **Historia central:** pasar de una duda sobre un recurso a una consulta registrada, una respuesta identificable y su seguimiento. Mapas, estadísticas y 3D apoyan esa historia; no sustituyen la función principal.
- **ODS principal: 3.** ODS 9 y 10 como vínculos complementarios. No enumerar tres ODS sin explicar qué aporta el sistema.
- **Tono:** claro, firme y cercano. Nada de actuar como pacientes, prometer curaciones o gritar una frase al unísono. Daniela abre con una pausa breve y contacto visual; Dharma explica señalando una evidencia, no recitando ocho módulos.
- **Manos:** quien no habla controla la pantalla. Zoe tiene una secuencia ensayada de tres acciones. Rafael no improvisa código ni terminales.
- **Lectura:** las instrucciones entre corchetes no se pronuncian. Las fuentes al pie no se leen completas.
- **Datos:** 38,1 % es un dato histórico nacional de T1-2025. El 92,9 % es el indicador del reporte regional incorporado, corte 31/10/2026, no stock actual de un medicamento. 25 territorios = **24 departamentos y Callao**. No decir «25 departamentos».

## Escaleta exacta

| Reloj | Voz principal | Qué sucede |
|---|---|---|
| 00:00–02:00 | Daniela ↔ Dharma | Apertura, dato, problema, beneficiarios y ODS |
| 02:00–04:00 | Daniela ↔ Dharma | Propósito, experiencias y arquitectura web–servidor–panel |
| 04:00–04:50 | Daniela | Acceso público y elección de experiencia |
| 04:50–05:40 | Dharma | Buscador → preparación de consulta |
| 05:40–06:30 | Daniela | Directorio nacional y diferencia entre referencia y confirmación |
| 06:30–07:20 | Dharma | Tablero regional y una interacción, sin recitar todos los indicadores |
| 07:20–08:15 | Zoe | Público y accesibilidad: adultos mayores + texto grande |
| 08:15–09:00 | Dharma | Gestión: ejemplo semanal 4 → 10 → faltan 6 |
| 09:00–10:00 | Daniela | Visitantes envían sus consultas y conservan códigos |
| 10:00–11:00 | Dharma ↔ Daniela | Una consulta aparece en el panel, respuesta y seguimiento del visitante |
| 11:00–11:45 | Rafael | Verification, Validation y documentación/evidencias |
| 11:45–13:00 | Dharma | Resultados medidos, procesamiento, persistencia, seguridad y alternativa local |
| 13:00–14:00 | Daniela | Beneficios esperados y qué mediríamos con usuarios |
| 14:00–14:40 | Dharma | Límites y mejoras, sin promesas clínicas |
| 14:40–15:00 | Daniela | Cierre |

Los espacios de la demo incluyen acciones y esperas. No se debe hablar encima de todos los clics. Daniela y Dharma pueden repartirse las respuestas posteriores; Zoe y Rafael deben poder explicar su propio tramo.

---

# 1 · Problemática y propósito · 00:00–02:00

### Daniela · 00:00–01:20

> «La preocupación máxima del hombre debe ser el hombre mismo».
>
> Lo expresó el doctor Ignacio Chávez. Y, sin embargo, según la Organización Mundial de la Salud, en 2023 unos **4600 millones de personas no estaban totalmente cubiertas por los servicios de salud esenciales**.
>
> [Pausa breve. Mirar al jurado.]
>
> De poco sirve que existan respuestas, si quienes las necesitan no pueden encontrarlas; de poco sirve que existan recursos, si no logramos hacerlos llegar. Porque el verdadero valor de la salud no está únicamente en lo que tenemos, sino en que nadie quede desconectado de aquello que necesita.
>
> Esa reflexión es el punto de partida de VITARA: conectar información confiable con una forma concreta de consultar y dar seguimiento.

**Fuentes de apertura:** la frase es un extracto de palabras de Ignacio Chávez citadas en «Humanismo y medicina» por Ruy Pérez Tamayo, publicado por la Academia Mexicana de Ciencias. La reflexión que comienza «De poco sirve» es del equipo, no de Chávez. [2](https://comunicacion.amc.edu.mx/wordpress2019/comunicados/humanismo-y-medicina)

El dato de 4600 millones corresponde a **cobertura incompleta de servicios esenciales en 2023**, según la ficha de la OMS publicada el 05/12/2025; no significa ausencia absoluta de atención ni es una cifra nacional del Perú. No sustituirlo por «4600 millones nunca reciben atención». [1](https://www.who.int/es/news-room/fact-sheets/detail/universal-health-coverage-(uhc))

### Dharma · 01:20–02:00

> En el Perú, el INEI informó que, en el primer trimestre de 2025, el **38,1 % de las personas con algún problema de salud acudió a un establecimiento en busca de atención**. No significa que el resto no recibiera ningún tipo de atención.
>
> Nuestra propuesta se centra en personas y familias, personal de salud y gestores. Se vincula principalmente con el **ODS 3, Salud y bienestar**; y, de forma complementaria, con el ODS 9, por la infraestructura digital, y el ODS 10, por la accesibilidad de la información.

**Fuente:** INEI, ENAHO, enero–marzo 2025, noticia de junio de 2025. El indicador incluye lugares de consulta como farmacias o boticas; no presentarlo como «solo hospitales». No convertir 61,9 % en personas sin ningún tipo de atención ni atribuirlo a una causa específica sin otra evidencia. https://www.gob.pe/institucion/inei/noticias/1192559-38-1-de-la-poblacion-con-algun-problema-de-salud-acudio-a-un-establecimiento-en-busca-de-atencion

---

# 2 · Solución y arquitectura · 02:00–04:00

### Dharma · 02:00–03:00

[Mostrar Inicio, sin recorrer todo el menú.]

> VITARA tiene dos espacios conectados: el portal del visitante y un panel privado para el operador.
>
> En el **frontend**, lo que ve el usuario, usamos **HTML** para estructurar el contenido, **CSS** para el diseño adaptable y **JavaScript** para las interacciones. La biblioteca **Three.js** permite representar y manipular los modelos 3D.
>
> El usuario elige Ciudadanía, Personal de salud o Gestión. Esa selección prioriza el contenido, pero no otorga permisos administrativos. También puede elegir el público al que dirige la orientación, sin compartir una fecha de nacimiento.
>
> El objetivo no es solo mostrar información: es convertir una necesidad en una consulta con seguimiento.

### Daniela · 03:00–04:00

[Mostrar un esquema sencillo; no abrir código.]

```text
Visitante → interfaz web → API de Node.js → almacenamiento privado
                                  ↓
                           aviso de cambio SSE
                                  ↓
                         panel del operador
                                  ↓
                 respuesta → consulta con código privado
```

> En el **backend**, usamos **Node.js**, que ejecuta JavaScript en el servidor. Allí se validan los datos y se controlan los permisos.
>
> El navegador se comunica con ese servidor mediante una **API**: rutas que reciben solicitudes y devuelven resultados. Por ejemplo, **POST** envía una nueva consulta y **GET** permite recuperar su estado. Los datos viajan en formato **JSON**.
>
> Para guardar los registros, la modalidad pública configurada utiliza **PostgreSQL**, una base de datos relacional. La alternativa local puede usar archivos JSON privados; no son dos bases sincronizadas.
>
> Finalmente, **SSE**, eventos enviados por el servidor, avisa al panel cuando hay cambios. El panel consulta los detalles con autorización, sin publicar el contenido privado en el canal general.
>
> Veamos ese circuito funcionando.

**Antes de decir «usamos PostgreSQL»:** comprobar el modo de almacenamiento del despliegue. En Render el servidor exige `DATABASE_URL`; no mostrarla. No decir que JSON y PostgreSQL se sincronizan entre sí. El esquema describe el flujo lógico, no una integración con MINSA.

---

# 3 · Demostración · 04:00–11:00

## 04:00–04:50 · Daniela · Acceso

[Proyectar el portal público. El enlace/QR ya debe estar disponible según lo que autorice la organización.]

> Este es el acceso público. Google puede verificar nombre y correo cuando la integración está configurada; la experiencia la elige la persona, no Google.
>
> Para participar hoy no pedimos cuentas personales: pueden entrar sin conectar una cuenta. Elijan Ciudadanía y no escriban DNI, diagnósticos ni datos de pacientes. En un momento les pediremos una consulta de ensayo con un alias de equipo.

[Entrar sin cuenta. Elegir experiencia; señalar el título y un componente del ADN durante **máximo 8 segundos**.]

**Si Google está probado antes del turno:** mostrar como máximo una cuenta del equipo, con consentimiento y sin proyectar innecesariamente su correo. **Si no está probado:** decir «El módulo de Google está implementado, pero esta integración externa no forma parte de la evidencia validada de hoy». No iniciar un flujo incierto delante del jurado. Nunca fingir verificación con un correo escrito.

## 04:50–05:40 · Dharma · Buscar y actuar

[Buscar un recurso disponible en el catálogo de la versión desplegada. Ensayar el término antes. Mostrar una ficha y preparar una consulta.]

> Una búsqueda reúne referencias que antes estaban dispersas. Aquí distinguimos el nombre y la presentación del recurso de su disponibilidad actual.
>
> Desde la ficha podemos preparar una consulta. Todavía no hemos enviado nada: revisamos recurso, sede, cantidad y pregunta. El código se genera únicamente cuando el servidor acepta el envío. Si falla, el sistema no inventa un resultado.

[No enviar aún este borrador si se reservará para el ejemplo logístico. No recomendar consumir un medicamento ni comparar dosis.]

## 05:40–06:30 · Daniela · Territorio con límites

[Abrir Mapas. Seleccionar **un** departamento; mostrar fuente/fecha de una referencia documental. Cambiar a La Libertad si queda tiempo.]

> El mapa representa los 24 departamentos y el Callao. Permite explorar referencias documentadas; no demuestra que exista un servicio confirmado en cada punto ni que todos los territorios tengan el mismo nivel de detalle.
>
> Ampliamos el directorio con 45 referencias documentales MINSA, además de la base regional. Cada ficha debe interpretarse con su fuente y fecha. Encontrar una dirección no es obtener una cita ni confirmar existencias: esa diferencia es parte de nuestra transparencia.

## 06:30–07:20 · Dharma · Reporte regional

[Abrir Tablero SISMED. Seleccionar un indicador y comparar dos redes o dos meses, **no ambos** si consume tiempo.]

> Aquí sí profundizamos en una región: el reporte incorporado de La Libertad comprende 339 IPRESS y muestra un indicador regional de disponibilidad de **92,9 %**, con corte al **31 de octubre de 2026**.
>
> No es stock en vivo ni significa que un producto esté disponible en todas las sedes. Al comparar, observamos diferencias en puntos porcentuales. Y distinguimos las 339 del reporte de la muestra local de 25 fichas: no mostramos una muestra como si fuera todo el universo.

**Fuente de estas cifras:** reporte y datos incluidos en la app, `datos-reales-peru.js` y la sección Fuentes. Antes de exponer, abrir el documento regional primario conservado por el equipo y comprobar el corte; no describir el archivo JavaScript como una auditoría oficial independiente.

## 07:20–08:15 · Zoe · Una tarea breve, visible y ensayada

[Quien controla la pantalla abre Comunidad / Bienestar y accesibilidad. Zoe pulsa **Adultos mayores**, activa **Tamaño de texto grande**, y lo desactiva al terminar si el siguiente bloque lo necesita.]

> La misma información no se presenta igual para todas las personas. Aquí podemos elegir orientación para niñas y niños con acompañamiento, jóvenes, adultos y adultos mayores.
>
> Por ejemplo, para adultos mayores destacamos los canales de orientación, el acompañamiento y la lectura ampliable. Al activar texto grande, el cambio se ve en la interfaz. La preferencia queda en este dispositivo; no necesitamos pedir una edad exacta ni deducirla de Google.
>
> La selección también se puede cambiar desde el inicio, sin volver a registrarse.
>
> Esto facilita la lectura, pero no sustituye una evaluación profesional ni constituye una certificación de accesibilidad.

**Tarjeta de Zoe:** «público → adultos mayores → texto grande → preferencia local». No hablar de arquitectura ni medicamentos. Objetivo: 55 s, incluidos los clics; nunca más de 1 min.

## 08:15–09:00 · Dharma · Gestión y plan semanal simple

[Volver a Inicio. Cambiar experiencia a Gestión. El plan semanal aparece solo aquí. Introducir **Guantes de examen / Cajas / Tengo 4 / Usaré 10**. Pulsar «Ver si alcanza».]

> Esta herramienta aparece solo en Gestión. El cálculo es sencillo: tengo cuatro cajas y preveo usar diez en siete días; faltarían seis.
>
> Son datos de ensayo, no stock consultado a un hospital. Al preparar la consulta se conservan cantidad y unidad. Después revisamos la sede y confirmamos el envío.
>
> No estamos comprando ni reservando materiales: registramos una necesidad para que el operador la responda.

[Mostrar la preparación; no describirla como una optimización de cadena de suministro. Si sobra tiempo, enviar este caso como una consulta del equipo y anotar su código.]

## 09:00–10:00 · Daniela · Interacciones de visitantes

[Los visitantes pueden tener el formulario preparado desde el principio. Dar una instrucción por vez.]

> Ahora les toca. Por equipo, envíen **una** consulta de ensayo: recurso «Guantes de examen — ensayo», cantidad dos, unidad cajas y un alias como «Mesa A». No agreguen nombres personales ni información médica.
>
> Al enviar, conserven el código privado. Eso nos permitirá comprobar dos cosas: que su acción llegó al mismo servidor que consulta el panel y que después pueden recuperar su respuesta.

[Esperar hasta 20–25 s. Dharma abre el panel privado en la segunda ventana **ya autenticada**, nunca escribe contraseñas en proyección. Contar consultas nuevas por diferencia respecto al inicio.]

> Vamos a informar lo que efectivamente haya ocurrido: número de consultas nuevas y equipos que lograron completarlas. Una conexión abierta no equivale por sí sola a una persona.

**No decir «los siete ya participaron» antes de contarlos.** Si hay menos de siete equipos disponibles, comunicar el número real y el condicionamiento de la organización. El requisito de siete dispositivos físicos no se acredita con siete pestañas de una laptop.

## 10:00–11:00 · Dharma ↔ Daniela · Cerrar el circuito

### Dharma

[Encontrar el código de un visitante en el panel y abrir Responder.]

> Esta consulta acaba de llegar. La administración necesita una sesión independiente: elegir Gestión en el portal no permite entrar aquí.
>
> Responderemos: **«Ensayo recibido por el operador de VITARA. No confirma existencias; consulta con la sede antes de desplazarte»**. Marcamos Respondida porque publicamos una respuesta, no porque hayamos entregado el recurso.

[Guardar. No marcar disponibilidad sin verificarla.]

### Daniela

[El visitante seleccionado consulta con su código; proyectar un navegador visitante, no la pantalla con datos privados del panel.]

> Con el mismo código recuperamos la respuesta. Este es el recorrido que queríamos demostrar: una necesidad registrada, una respuesta del operador y un seguimiento consultable. No es una cita médica ni una entrega garantizada.

---

# 4 · Panel, resultados y presentación técnica · 11:00–13:00

## Rafael · 11:00–11:45 · Verification & Validation y documentación

[Mostrar una sola evidencia guardada de pruebas de la versión final y la tabla de documentación, no ejecutar una suite de ocho minutos. Sustituir la cifra por el resultado final real si se desea mencionarla.]

> Distinguimos dos preguntas. **Verification:** ¿construimos correctamente el sistema? Usamos Playwright para automatizar recorridos del navegador y pruebas del servidor para revisar permisos y persistencia.
>
> **Validation:** ¿es útil para sus usuarios? Hoy demostramos un flujo funcional; falta evaluarlo con beneficiarios reales.
>
> La documentación corresponde a esta versión y registra fuentes, arquitectura, pruebas y límites. No confundimos clientes automatizados con dispositivos físicos ni una respuesta con atención recibida. Presentamos evidencia de lo comprobado, no promesas.

**Tarjeta de Rafael:** «Verification = construir bien; Validation = utilidad real; evidencia de esta versión; límites». Unas 80 palabras, objetivo 45 s. No necesita memorizar los nombres de todos los archivos.

## Dharma · 11:45–13:00 · Resultado y continuidad

[Mostrar los incrementos reales de solicitudes/estados del panel. Mantener correo/lista de perfiles privados fuera de la proyección.]

> En esta demostración recibimos **[N] consultas nuevas** y publicamos **[R] respuestas**. Son resultados del ensayo, no pacientes atendidos.
>
> El servidor valida lo recibido, limita peticiones y conserva los registros. La publicación utiliza PostgreSQL cuando está configurada; localmente, sin esa conexión, usamos JSON privado. No son dos bases sincronizadas.
>
> SSE avisa de cambios sin transmitir el contenido privado de las consultas. El panel recupera los detalles con autorización. No pedimos DNI, diagnósticos ni historias clínicas; los códigos deben guardarse como una llave de consulta.
>
> Si falla Internet, tenemos una instalación Node preparada en la red local: comparte el portal y las funciones principales entre equipos de esa red. Google y los enlaces externos sí necesitan Internet. Esa alternativa usa sus propios datos y no recupera automáticamente los de la nube.

**Acción de continuidad:** mostrar en una ventana local el portal y su panel con el mismo código local; 10–15 s. Para demostrar realmente caída de WAN, hacerlo manteniendo activa la LAN y con datos locales, según el protocolo de abajo. Si no se hizo ensayo físico, decir «alternativa preparada, pendiente de validación en esta red», no «funciona offline en cualquier equipo».

---

# 5 · Impacto, límites y cierre · 13:00–15:00

## Daniela · 13:00–14:00

> El valor de VITARA no está en acumular pantallas. Está en reducir la incertidumbre entre encontrar un dato y saber cómo actuar con él.
>
> Para ciudadanía, reúne búsqueda, directorio, orientación y consultas con seguimiento. Para el personal de salud, organiza recursos y preguntas sin incluir información clínica. Para gestión, permite comparar el reporte regional y preparar una necesidad semanal con cantidad y unidad.
>
> El impacto es **esperado**, no una reducción de viajes o tiempos que ya hayamos medido. Para validarlo evaluaríamos con usuarios si encuentran la fuente correcta, si completan una consulta sin ayuda y si comprenden la respuesta. También mediríamos errores y tiempo de tarea, sin exponer datos personales.
>
> La demostración de hoy evidencia el circuito digital. El siguiente paso es comprobar su utilidad fuera del aula con quienes realmente enfrentan esas barreras.

## Dharma · 14:00–14:40

> Nuestros límites son claros: **no diagnosticamos, no prescribimos y no garantizamos stock, citas ni atención**. El operador del portal no representa automáticamente a un hospital o al MINSA. Los modelos son educativos y las estadísticas tienen un territorio y una fecha de corte.
>
> Queremos mejorar la actualización de fuentes, probar accesibilidad con distintos usuarios y, solo con acuerdos y autorización, integrar sistemas oficiales. Lo que hoy no está conectado, no lo presentaremos como conectado.

## Daniela · 14:40–15:00

> No prometemos que un recurso aparecerá donde hace falta. Hacemos visible una necesidad y permitimos seguir su respuesta.
>
> Eso es VITARA: información con fuente, seguimiento y límites claros.
>
> **La salud conecta. VITARA transforma.** Gracias.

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
| 5. Comunicación y equipo | Cuatro intervenciones, relevos claros, dominio del circuito y respuestas transparentes | Rafael/Zoe solo saludando; memorizar funciones que no pueden demostrar |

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
2. OMS, «Cobertura universal de salud», 05/12/2025; dato de 2023 de 4600 millones sin cobertura completa de servicios esenciales: https://www.who.int/es/news-room/fact-sheets/detail/universal-health-coverage-(uhc)
2. INEI, «38,1% de la población con algún problema de salud acudió a un establecimiento en busca de atención», T1-2025: https://www.gob.pe/institucion/inei/noticias/1192559-38-1-de-la-poblacion-con-algun-problema-de-salud-acudio-a-un-establecimiento-en-busca-de-atencion
3. «Rubrica_para_Code_Battle (1).pdf», 1 página, entregado por el equipo: cinco criterios, máximo 20 puntos por jurado.
4. «Consigna Oficial Code Battle — Concurso final 2026», entregada por el equipo: demostración pública/local, privacidad, costo cero, pruebas y exposición de cuatro integrantes.
5. «Documentación técnica Vitara.pdf», 11 páginas, entregada por el equipo: antecedente conceptual; correcciones de alcance en DOCUMENTACION-DEMO-VIGENTE.md.
6. Código de esta versión: server.mjs, server-services.mjs, server-persistence.mjs, google-auth.mjs, vitara-requests.js, abastecimiento.js y tests/. La rúbrica y los PDF no reemplazan comprobar la versión desplegada.
