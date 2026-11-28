# VITARA · Guion de exposición y demostración

**15:00 incluidos clics y pausas.** Daniela Arce lleva **la demostración, el control de pantalla y los términos de código**. Dharma Valle conduce con ella el problema, la utilidad y las conclusiones. El público explora en paralelo desde sus cuentas, sin tareas colectivas obligatorias. Zoe Cabrera: **55 s en tres relevos (15 + 25 + 15)**. Rafael Carbajal: **45 s en tres relevos (15 + 15 + 15)**. Son tiempos objetivo de ensayo, no una duración certificada de lectura.

> Perú es el centro de la propuesta. El diálogo principal es Daniela ↔ Dharma. Zoe y Rafael tienen frases breves, concretas y previamente ensayadas: sin improvisación, sin explicaciones técnicas y sin manejar clics. No se les hacen preguntas sorpresa. Sus tiempos incluyen pausas tranquilas; no deben alargar el texto para llenarlos. Las instrucciones entre corchetes no se pronuncian. La prueba principal es visitante → consulta → panel → respuesta → seguimiento. No se ha certificado aquí el despliegue ni OAuth real. Ver [DOCUMENTACION-DEMO-VIGENTE.md](DOCUMENTACION-DEMO-VIGENTE.md).

## Escaleta y relevos

| Reloj | Voces | Evidencia / propósito |
|---|---|---|
| 00:00–02:00 | Daniela ↔ Dharma | Chávez → INEI Perú → reflexión del equipo → problema y ODS 3 |
| 02:00–03:00 | Dharma introduce → Daniela explica | HTML/CSS/JS/Three; Node/API; POST/GET y JSON |
| 03:00–03:15 | Rafael | Revisión de pruebas y documentación, en palabras sencillas |
| 03:15–04:00 | Daniela → Dharma enlaza | PostgreSQL / JSON local; SSE; transición a demo |
| 04:00–04:25 | Daniela | Bienvenida y sesión del equipo; público explora a su ritmo |
| 04:25–04:40 | Zoe | Tres experiencias, explicadas con frases sencillas |
| 04:40–05:40 | Daniela; Dharma contextualiza | Buscar → ficha → preparar consulta |
| 05:40–06:30 | Dharma contextualiza; Daniela muestra | Perú: 24 departamentos y Callao; fuente y fecha |
| 06:30–07:20 | Daniela muestra; Dharma interpreta | La Libertad: reporte regional, no stock en vivo |
| 07:20–07:45 | Zoe habla; Daniela hace clics | Adultos mayores y texto grande |
| 07:45–09:00 | Daniela; Dharma conecta la utilidad | Mi próxima gestión: canal, fecha, calendario y estado personal |
| 09:00–09:45 | Daniela envía; Dharma enlaza | Caso del equipo en vivo; guardar código, sin espera colectiva |
| 09:45–10:00 | Rafael | Tres comprobaciones del caso, sin jerga |
| 10:00–11:00 | Daniela; Dharma explica el alcance | Panel privado → respuesta de ensayo → seguimiento |
| 11:00–12:00 | Daniela demuestra; Dharma contextualiza | Resultado del caso del equipo y recarga |
| 12:00–12:15 | Rafael | Qué falta probar con personas reales |
| 12:15–13:00 | Daniela → Dharma concluye | Alternativa local/LAN; base independiente |
| 13:00–13:20 | Daniela ↔ Dharma | Beneficio esperado en Perú |
| 13:20–13:35 | Zoe | Que la información se entienda; una idea sencilla |
| 13:35–15:00 | Daniela ↔ Dharma | Límites, mejora responsable y cierre |

**Interpretación:** Daniela conserva el ratón y explica las acciones mientras las realiza; Dharma solo ayuda con la pantalla si lo acordaron antes. El ping-pong se concentra en ambas, no en interrumpir cada clic. Zoe y Rafael entran después de una transición fija, con una tarjeta de sus tres frases; pueden hacer pausas y no deben improvisar. Las preguntas técnicas posteriores las toma Daniela. La demostración no depende de envíos, cuentas o velocidad del público. Si falta tiempo, reducir mapa/3D, nunca envío → panel → respuesta → seguimiento. Ensayar 14:30 para dejar 30 s de margen.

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

[Daniela explica la tecnología y controla la pantalla. Mostrar Inicio y un esquema breve; no abrir terminal ni credenciales. Dharma conecta las explicaciones con su utilidad.]

**Dharma:**
> La propuesta tiene que poder verse en una tarea concreta. Daniela, muéstranos cómo conectaste la página con el registro de una consulta.

**Daniela:**
> Tenemos dos espacios: el portal del visitante y un panel privado del operador. En el **frontend** usamos **HTML** para estructurar, **CSS** para el diseño adaptable y **JavaScript** para búsquedas, formularios e interacciones. **Three.js** permite manipular los modelos 3D educativos.
>
> El formulario no se queda en la pantalla. El **backend**, con **Node.js**, recibe y valida los datos. Mediante una **API**, **POST** envía una consulta y **GET** recupera su estado. La información viaja en formato **JSON**.

**Dharma:**
> Así, la persona no solo ve una página: puede dejar una pregunta registrada. También necesitamos comprobar que ese recorrido funciona.

**Rafael · 03:00–03:15:**
> Mi parte es revisar las pruebas y la documentación. Comprobamos que una consulta se guarde y que su respuesta pueda recuperarse. Si algo falla o falta probar, lo dejamos anotado.

**Daniela:**
> Técnicamente, eso es parte de la verificación. La validación con usuarios nos dirá después si el recorrido les resulta útil.
>
> Para guardar los registros, la modalidad pública configurada utiliza **PostgreSQL**. La alternativa local puede usar archivos JSON privados; no son bases sincronizadas.
>
> Y usamos **SSE**, eventos enviados por el servidor, para avisar al panel cuando hay cambios. El panel autorizado consulta los detalles, sin publicar el contenido privado en el aviso general.

**Dharma:**
> Veamos ahora cómo se traduce eso en la experiencia de una persona.

**Control técnico:** confirmar PostgreSQL antes de describir el despliegue. En Render se exige `DATABASE_URL`; nunca mostrarla. Google verifica identidad, no cargo; Gestión no da acceso al panel. No presentar Three.js como autoría propia de los modelos. Las preguntas técnicas del jurado las toma Daniela; no trasladarlas a Zoe o Rafael.

# 3 · Demostración a cargo de Daniela · 04:00–11:00

**Dinámica del público:** puede explorar desde sus propias cuentas o acceder como visitante, según lo autorizado. No se exige un envío simultáneo ni se espera a que todos terminen. Daniela realiza en vivo el caso completo con una sesión del equipo; el panel está abierto en otra ventana, ya autenticada. Los registros del público son opcionales y no se proyectan sin permiso. Si Google no se probó, se usa acceso visitante sin fingir verificación.

## 04:00–04:40 · Acceso con decisión de la persona

[Daniela muestra la bienvenida, accede con la sesión del equipo previamente comprobada o entra sin cuenta. No proyectar correos innecesariamente.]

**Daniela:**
> Esta es la bienvenida de VITARA. Podemos verla o saltarla. Yo voy a mostrar el recorrido completo desde esta sesión del equipo. Ustedes pueden explorar desde sus propias cuentas, a su ritmo; no necesitan enviar nada ahora.
>
> Google puede verificar nombre y correo si está configurado. También se puede entrar sin conectarlo.

**Zoe · 04:25–04:40:**
> Aquí podemos elegir Ciudadanía, Personal de salud o Gestión. Cada opción destaca información diferente. Podemos cambiarla después. Elegir Gestión no nos convierte en administradores: solo cambia lo que vemos primero.

## 04:40–05:40 · De buscar a preparar una consulta

[Daniela elige Ciudadanía. Señala un componente del ADN como máximo 8 s, busca un recurso ensayado y abre la ficha.]

**Daniela:**
> Empiezo en Ciudadanía. Podemos explorar el ADN, pero ahora voy a centrarme en una necesidad: buscar un recurso y preparar una consulta.
>
> Esta ficha muestra información registrada; no confirma que hoy exista stock en una sede. Desde aquí preparo la pregunta, reviso recurso, cantidad, unidad y sede. Todavía no he enviado nada: eso ocurre al confirmar.

**Dharma:**
> Esa separación evita confundir una referencia con una promesa de atención. La información orienta, pero no equivale a una reserva.

**Daniela:**
> Y el código solo aparece si el servidor acepta el registro. Si el envío falla, mostramos el error; no inventamos una confirmación.

[Dejar el borrador sin enviar. No recomendar medicamentos ni dosis.]

## 05:40–06:30 · Perú y territorio

[Daniela abre Mapa y una referencia con fuente/fecha; no recorre todo el país.]

**Dharma:**
> En el Perú, el territorio también importa. Una lista puede orientarnos, pero necesitamos saber a qué lugar corresponde cada referencia.

**Daniela:**
> Por eso incorporamos el mapa de los **24 departamentos y el Callao**. Aquí selecciono un territorio y abro una referencia. Revisamos su fuente y fecha; no afirmamos que todos los lugares tengan el mismo detalle.

**Dharma:**
> Encontrar una dirección no garantiza una cita ni disponibilidad actual. Mostrar ese límite también es parte de informar bien.

## 06:30–07:20 · Profundizar sin exagerar

[Daniela abre Tablero SISMED y compara solo dos redes o dos meses.]

**Dharma:**
> La Libertad permite mostrar una mirada regional más detallada, siempre considerando de qué reporte procede cada cifra.

**Daniela:**
> Este reporte incorporado comprende **339 IPRESS** y registra un indicador regional de disponibilidad de **92,9 %**, con corte al **31 de octubre de 2026**. Aquí cambio la comparación para observar la diferencia.
>
> No es inventario en vivo por producto ni significa que cualquier medicamento esté disponible en todas las sedes. Tampoco confundimos esas 339 IPRESS con la muestra local de fichas del directorio.

**Dharma:**
> Un porcentaje necesita contexto. Por eso mostramos su alcance y fecha, no solo un número llamativo.

**Comprobación obligatoria:** estas cifras provienen del reporte incorporado y `datos-reales-peru.js`. Abrir el documento regional primario conservado por el equipo antes de exponer; no presentar el archivo JS como auditoría independiente. Si no se puede comprobar el corte, omitir las cifras y enseñar solo la lectura de fuente/fecha.

## 07:20–07:45 · Una elección visible

[Daniela abre Comunidad, selecciona Adultos mayores y activa texto grande mientras Zoe habla. Zoe no tiene que controlar clics ni recordar rutas.]

**Zoe · 25 s:**
> La información también debe ser fácil de leer. Aquí vemos la opción Adultos mayores y el texto grande. La persona elige lo que le ayuda y puede cambiarlo después. No necesita dar su edad exacta. Esta opción facilita la lectura, aunque todavía debemos probarla con más personas.

## 07:45–09:00 · De la información a una gestión personal

**Dharma:**
> Encontrar un canal es un primer paso. También necesitamos que la gestión no se pierda cuando cerramos la página.

[Daniela vuelve a Inicio, abre Mi próxima gestión, elige Consultar mi afiliación al SIS y muestra el enlace sin introducir documentos. Elige una fecha futura y guarda.]

**Daniela:**
> Aquí elijo qué necesito hacer y cuándo quiero retomarlo. Puedo abrir el canal oficial y guardar mi próximo paso. No escribimos diagnósticos ni documentos: solo el tipo de gestión y su fecha.
>
> También puedo descargar este archivo e importarlo en mi calendario. VITARA no me envía una alerta automática ni agenda una cita; el aviso depende del calendario donde lo importe.

[Descargar .ics. Mostrar el selector de estado y la opción Borrar; no marcar una atención ficticia como resuelta.]

**Dharma:**
> El seguimiento lo lleva la persona: puede indicar que sigue pendiente, que ya contactó o que lo resolvió. No es una confirmación del servicio.

**Daniela:**
> Queda solo en este navegador y se puede borrar. Para una consulta de recurso, además tenemos el circuito del operador. Ahora voy a demostrarlo con un caso de ensayo.

## 09:00–10:00 · Daniela envía el caso en vivo

[Daniela abre Solicitudes y completa manualmente el caso; no proviene de una calculadora. No dar instrucciones colectivas ni esperar al público. Caso del equipo: Guantes de examen — ensayo, 6 cajas, alias Equipo VITARA. Datos de ensayo, sin información médica.]

**Daniela:**
> Voy a completar el caso desde esta sesión. El recurso dice «Guantes de examen — ensayo», la cantidad es seis cajas y el alias es «Equipo VITARA». Reviso y confirmo el envío.
>
> Al pulsar, JavaScript envía la consulta a la API. El servidor valida los datos y devuelve la confirmación con el código. Este es el código que guardaré para recuperar la respuesta.

[Esperar solo la respuesta del servidor y guardar el código; si falla, explicar y reintentar conscientemente. No presentar un registro anterior como envío en vivo.]

**Dharma:**
> Ya no tenemos solo un formulario preparado: tenemos una consulta registrada. Seleccionar una sede no significa que el sistema la contacte automáticamente.

**Rafael · 09:45–10:00:**
> Para revisar este paso comprobamos tres cosas: que el envío se confirme, que la consulta aparezca en el panel y que el código permita encontrarla. Si falla algo, lo registramos.

## 10:00–11:00 · Daniela responde y recupera

[Daniela cambia al panel privado ya autenticado y localiza el caso que acaba de enviar. No mostrar credenciales.]

**Daniela:**
> Ahora cambio al panel. Esta sesión del operador es independiente: elegir Gestión no da permiso para entrar aquí. Busco el registro que acabo de enviar y abro la respuesta.
>
> Publico: «Ensayo recibido por el operador de VITARA. No confirma existencias; consulta con la sede antes de desplazarte».

[Daniela guarda, vuelve al portal y consulta con el código del caso del equipo.]

**Dharma:**
> Respondida significa que hay una nota del operador; no que se haya entregado un recurso.

**Daniela:**
> Vuelvo al portal y uso el código. Aquí recupero la respuesta. Ese es el circuito completo: envío, registro en el panel, respuesta y seguimiento.

**Dharma:**
> La consulta llegó al operador de esta instalación. No afirmamos que se haya enviado automáticamente a un hospital o al MINSA.

# 4 · Qué demostramos y qué falta · 11:00–13:00

[Daniela continúa con el caso del equipo. No anunciar un número de participantes del público. Si se cuentan registros opcionales, separarlos del caso proyectado y usar resultados reales.]

**Dharma:**
> Lo importante no es cuántas personas pulsan a la vez, sino poder ver el recorrido de principio a fin. ¿Qué comprobamos con este caso?

**Daniela:**
> Que la consulta **[se registró / no se registró]**, que la respuesta **[se publicó / no se publicó]** y que **[pudimos / no pudimos]** recuperarla. Diremos lo que realmente haya ocurrido.
>
> Ahora recargo y consulto otra vez con el código. Si recuperamos el caso, mostramos persistencia en esta instalación, no una sincronización entre todas las versiones de VITARA.

[Daniela recarga y recupera; no leer todas las opciones entre corchetes.]

**Dharma:**
> Y no necesitamos pedir diagnósticos para esta tarea. La cuenta, la experiencia de uso y los permisos del operador siguen siendo cosas distintas.

**Rafael · 12:00–12:15:**
> También anotamos lo que falta. Que una función pase una prueba no significa que ya ayude a todas las personas. Todavía debemos probarla con usuarios reales y escuchar sus dificultades.

**Daniela:**
> Para la alternativa local, el servidor debe estar activo y los equipos deben compartir una red preparada. Puede usar archivos JSON privados; no recupera automáticamente los registros de la base pública.
>
> Dos ventanas de una laptop tampoco demuestran siete dispositivos conectados. Si esa prueba física no se realizó, queda pendiente.

**Dharma:**
> Esa diferencia nos permite explicar qué vimos hoy, qué condiciones necesita el sistema y qué falta comprobar, sin exagerar los resultados.


# 5 · Beneficio esperado y cierre · 13:00–15:00

**Daniela:**
> Volvamos al Perú. No prometemos resolver todas las barreras del sistema de salud. Proponemos reducir una desconexión concreta: información dispersa, una pregunta sin registro y una respuesta difícil de recuperar.

**Dharma:**
> El beneficio esperado necesita medirse. Empezamos por algo sencillo: que la información se entienda y ayude a decidir el siguiente paso.

**Zoe · 13:20–13:35:**
> Queremos que la persona entienda lo que encontró y sepa qué hacer después. Para mejorar la lectura, necesitamos escuchar a quienes usen la página y conocer qué les cuesta más.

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

1. **Acordar con la organización** cómo entran los equipos visitantes desde sus cuentas. Su exploración es paralela y opcional durante el discurso: no se les pide enviar a la vez. No improvisar una red alternativa ni un QR contrario al mecanismo asignado.
2. Comprobar que el servicio público tiene el commit de esta entrega. Abrir desde una segunda red/dispositivo: portal, envío, panel, respuesta y seguimiento. El hecho de que GitHub tenga un commit no prueba el despliegue.
3. Decidir de antemano si Google se demuestra: requiere variables privadas, callback exacto, Gmail autorizado y una prueba completa. Si no, visitante es la ruta principal; no bloquear el turno por OAuth. No usar `example.test` en el portal público ni habilitar banderas de test en producción.
4. Daniela controla dos ventanas separadas: **portal con sesión del equipo** y **operador**. Comprobar previamente la cuenta del equipo si se usa Google; el acceso visitante es la alternativa honesta. Iniciar la sesión administrativa antes de proyectar. No compartir su URL con token, credenciales, `.env`, consola de Render ni pantallas de variables.
5. Preparar instalación local con Node y `node_modules` ya instalados. No depender de `npm install` durante una caída. Si se usará JSON, arrancar sin `DATABASE_URL`/`RENDER=true` en ese proceso local, sin borrar ni editar las variables del servicio público. El servidor escucha en `0.0.0.0:3000`.
6. Confirmar IP LAN real del anfitrión y firewall privado. Los visitantes usan `http://IP-DEL-ANFITRION:3000`; **no `localhost` de su equipo**. El panel local usa esa misma instalación.
7. Probar siete dispositivos físicos, no solo pestañas, cuando la organización los permita. Registrar fecha, versión, red, acciones, éxitos/fallos. Si falta, conservarlo como pendiente.
8. Revisar recursos cargados y ruta de demo. No descargar quirófanos grandes durante los siete minutos; mostrar sus tarjetas o un modelo precargado. No consumir la demo recorriendo los tres modelos.
9. Abrir una evidencia real de pruebas de la versión final, sin secretos. Los resultados históricos no sustituyen la ejecución actual. Tener a mano `AUDITORIA-VITARA.md`, `V_AND_V_MATRIZ.md`, esta guía y `DOCUMENTACION-DEMO-VIGENTE.md`.
10. Confirmar condiciones gratuitas actuales de alojamiento/base de datos y ausencia de servicios facturables habilitados. No prometer gratuidad eterna ni planes con tarjeta. El código no activa pagos; las cuentas/planes deben verificarse en sus paneles privados.
11. Preparar el caso proyectado: Guantes de examen — ensayo, 6 cajas, alias Equipo VITARA; Daniela lo envía en vivo. No usar un registro anterior como si acabara de llegar. Anotar contadores iniciales solo si se medirán envíos opcionales; separarlos del caso del equipo. No borrar datos ajenos. Borrar solo registros del ensayo con autorización al terminar.
12. Ensayar 14:30 para reservar 30 s de contingencia. Llevar cronómetro visible para el equipo.

## B · Público en paralelo, sin detener la exposición

> Pueden explorar desde sus propias cuentas por el enlace autorizado, a su ritmo. También pueden entrar sin conectar una cuenta. Daniela mostrará el recorrido completo; no necesitan enviar una consulta durante la explicación. Si deciden probarlo, utilicen datos de ensayo, no información personal ni clínica, y conserven su código privado.

No esperar un envío colectivo ni pedir que todos lleguen a la misma pantalla. El caso central es el que Daniela crea en vivo desde la sesión del equipo: **Guantes de examen — ensayo / 6 cajas / Equipo VITARA**. Ella lo abre en el panel y recupera la respuesta desde el portal. La consulta llega al operador de VITARA, no automáticamente a la sede seleccionada.

Si una exigencia de la organización requiere participación física, coordinarla como prueba separada antes o después del recorrido principal, sin convertirla en evidencia ya obtenida. Siete perfiles guardados no son el límite general de solicitudes. No proyectar cuentas ni consultas del público sin consentimiento; entrar con cuenta tampoco obliga a activar la sincronización de perfiles.

## C · Evidencia de resultados: completar, no inventar

| Medida | Antes | Después | Interpretación |
|---|---|---|---|
| Total de consultas (separar caso del equipo y público opcional) | ___ | ___ | La diferencia es el número nuevo del ensayo |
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
| 2. Pertinencia e innovación | Dato con límites → consulta trazable; gestión personal con calendario y estado local; personalización por experiencia/público | Presentar una galería 3D como la solución logística o una resta como optimizador |
| 3. Funcionamiento tecnológico | Caso real de ensayo enviado por Daniela, mismo servidor/panel, respuesta y recuperación; público opcional en paralelo; almacenamiento y alternativa local | Capturas preparadas haciéndolas pasar por acciones en vivo, SSE = personas, cloud = local |
| 4. Diseño, UX y accesibilidad | Selección de experiencia/público, simplificación semanal, foco visible, texto ampliable, menú progresivo | Afirmar cumplimiento WCAG o accesibilidad universal sin evaluación |
| 5. Comunicación y equipo | Daniela demuestra y explica el código; Dharma articula la propuesta; Zoe/Rafael aportan frases sencillas y ensayadas | Rafael/Zoe solo saludando; memorizar funciones que no pueden demostrar |

Rúbrica no otorga puntos automáticamente por cantidad de pruebas o pantallas. La solidez está en justificar decisiones y enseñar evidencia pertinente.

## F · Respuestas cortas para preguntas del jurado

- **¿Es stock en tiempo real?** No. El reporte tiene fecha de corte. Las consultas y respuestas del portal sí se registran durante el uso, pero no consultamos almacenes hospitalarios automáticamente.
- **¿Cómo saben que atienden una necesidad?** Hemos verificado el flujo y planteado tareas; la validación con beneficiarios reales y mediciones de impacto sigue pendiente.
- **¿Qué almacena?** Consultas, estados/respuestas y, solo con consentimiento, perfiles/actividad permitida. No guardamos mensajes del orientador ni pedimos información clínica. El servidor y el alojamiento pueden tener registros técnicos; no prometemos anonimato absoluto.
- **¿Para qué sirven el ADN y los modelos?** Para exploración educativa. Los componentes tienen correspondencia estructural; no diagnostican ni indican tratamientos.
- **¿Gestión es administrador?** No. Es una prioridad de contenido. Administración exige autenticación y permisos separados.
- **¿El recordatorio agenda una cita o envía avisos?** No. Guardamos una gestión local y descargamos un .ics que la persona importa en su calendario. El calendario gestiona el aviso según sus ajustes. No se vincula a Google ni confirma atención; puede borrarse.
- **¿Qué cambia por edad?** La orientación elegida y la lectura disponible; no hay perfilado automático de Google ni recomendaciones clínicas por edad. Seleccionamos el público al que se dirige la orientación, no una fecha de nacimiento.
- **¿Usaron IA?** Arena se utilizó como apoyo de desarrollo, junto con revisión y pruebas del equipo. El orientador local no se presenta como un médico ni como IA general conectada. No atribuir capacidades de un proveedor no configurado.
- **¿Es gratis?** La implementación no requiere licencias pagadas; usamos modalidades gratuitas verificadas por el equipo. Los planes externos tienen límites y deben revisarse; la alternativa local no contrata un servicio.

## Vocabulario técnico para dominar, no recitar

| Término | Qué significa aquí | Ejemplo que se puede señalar |
|---|---|---|
| HTML | Lenguaje de marcado que estructura el contenido; no es el motor de las interacciones | Formularios, títulos y etiquetas de campos |
| CSS | Reglas de presentación y adaptación de tamaños | Distribución móvil, colores, hovers y texto legible |
| JavaScript | Lenguaje de programación de las interacciones; también se ejecuta en servidor mediante Node.js | Filtros, gestiones personales y envío del formulario |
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
6. Código de esta versión: server.mjs, server-services.mjs, server-persistence.mjs, google-auth.mjs, vitara-requests.js, gestion-personal.js, descubrir.js y tests/. La rúbrica y los PDF no reemplazan comprobar la versión desplegada.
