# VITARA · Documentación vigente para la exposición

Este documento actualiza el alcance del PDF «Documentación técnica Vitara.pdf» aportado por el equipo. **No se ha modificado ese PDF original.** El guion que corresponde al sistema presentado es [SPEECH-VITARA-15-MINUTOS.md](SPEECH-VITARA-15-MINUTOS.md). Las fechas/commits de pruebas deben leerse en `AUDITORIA-VITARA.md`; los resultados históricos no son una certificación del sitio público.

## 1. Problema, objetivo y beneficiarios

- **Problema abordado:** información sanitaria dispersa y dificultad de convertir una duda sobre un recurso en una consulta con seguimiento. No se demuestra que la plataforma resuelva barreras de transporte, concentración comercial, costos o infraestructura física.
- **Objetivo:** facilitar búsqueda, orientación con fuentes y registro/seguimiento de consultas de recursos al operador del portal.
- **ODS principal:** 3, Salud y bienestar. Vínculos complementarios con ODS 9, infraestructura digital, y 10, accesibilidad de la información.
- **Experiencias declaradas:** Ciudadanía, Personal de posta o salud, Gestión. Reordenan áreas y cambian la orientación; no acreditan profesión ni otorgan permisos administrativos.
- **Público destinatario de orientación:** niñas y niños con acompañamiento, jóvenes, adultos y adultos mayores. La elección se recuerda localmente y se sincroniza entre el selector de Inicio y Comunidad. No se infiere de Google ni se solicita fecha de nacimiento. No hay recomendaciones de tratamientos por edad.

## 2. Inventario real frente al PDF conceptual

| En el PDF adjunto | Alcance que sí puede demostrarse | Qué no afirmar |
|---|---|---|
| Búsqueda universal avanzada | Búsqueda y filtros sobre los recursos incorporados | Búsqueda en todos los hospitales o stock nacional en vivo |
| Generador de informes profesionales | Lectura y comparación del reporte; descarga de lectura disponible en el tablero | Informes clínicos profesionales o analítica certificada |
| Asistente virtual | Orientador local con respuestas delimitadas; integración externa opcional si se configura | Médico virtual, diagnóstico o IA general activa sin proveedor |
| Mapa inteligente | Geometría de 24 departamentos y Callao; 12 provincias de La Libertad; referencias documentales | 25 departamentos, cobertura uniforme, citas o existencia actual de recursos |
| Coordinación de consultas remotas | Canales oficiales y solicitudes al operador con código | Agendamiento, confirmación/reprogramación de consultas médicas, videollamadas propias |
| Optimización de rutas de distribución | **No hay optimizador de rutas.** Plan semanal de recursos declarado, solo en Gestión | Despachos, cálculo de recorridos, compras o traslados automáticos |
| Análisis de necesidades comunitarias | Indicadores del reporte y solicitudes recibidas, sin inferir representatividad de una muestra de ensayo | Prevalencia real o cobertura poblacional derivada de siete visitantes |
| Notificaciones centralizadas | Avisos locales y actualizaciones SSE del sistema | Alertas epidemiológicas oficiales actualizadas automáticamente |
| Modelos creados en Blender | Se usan GLB originales de terceros con autoría/licencias indicadas en CREDITOS.txt y la interfaz | Atribuir al equipo autoría de modelos descargados o decir que fueron validados clínicamente |

## 3. Plan semanal simplificado — únicamente Gestión

Antes había cuatro entradas con consumo diario decimal, horizonte variable y un cociente de días de cobertura. Se sustituye por una tarea concreta y fija:

1. Recurso y unidad logística (cajas, unidades, frascos o equipos).
2. Cantidad que la persona declara tener.
3. Cantidad que prevé usar en los próximos **7 días**.

`faltan = máximo(0, uso semanal previsto − existencias declaradas)`.

Ejemplo de ensayo: **Guantes / cajas / tengo 4 / usaré 10 → faltarían 6 cajas**. Si tiene 15 y prevé usar 7, se muestra que alcanza y no se habilita una consulta de reposición. No se calculan dosis ni márgenes de seguridad. Solo enteros, sin redondeos ocultos. Si faltan más de 10 000 no se recorta la cantidad para sortear el límite del formulario.

El botón prepara recurso, cantidad, unidad y categoría en Solicitudes. La persona revisa la sede y confirma; solo entonces se envía el POST y se obtiene un código real. El receptor es el operador de VITARA, no un hospital/MINSA conectado automáticamente. La selección Gestión hace visible la herramienta; no constituye control de acceso a datos sensibles porque el cálculo es local y no contiene inventario privado.

Se elimina completamente el bloque «Tu ruta», sus tareas y el botón asociado. Los históricos `vitara.tasks.*` que pudieran existir en un navegador antiguo no se muestran ni se envían; no se usan en el nuevo flujo.

## 4. Arquitectura y flujo de una consulta

- Frontend HTML/CSS/JavaScript; Three.js y modelos locales para el 3D.
- HTTP de Node.js (`server.mjs`), servicios de autenticación/participación (`server-services.mjs`), persistencia (`server-persistence.mjs`), OAuth (`google-auth.mjs`). Se usa la dependencia `pg` para PostgreSQL; no decir que todo el sistema carece de dependencias.
- El visitante envía `POST /api/solicitudes`; el servidor valida, limita, aplica idempotencia y persiste antes de confirmar el resultado.
- La consulta devuelve un código privado. El visitante consulta `GET /api/solicitudes?codigo=...` para su seguimiento. Conocer ese código da acceso a esa consulta; debe protegerse.
- El operador entra con credenciales independientes en `/admin.html`. Revisa y responde mediante las rutas autorizadas del servidor.
- SSE `/api/eventos` notifica cambios. El canal general no lleva el texto de consultas, sus códigos ni correos. El panel obtiene los detalles con autorización.
- Estado **Respondida** = una respuesta del operador publicada; no prueba disponibilidad, cita, entrega ni atención médica. La interfaz de seguimiento lo aclara.

## 5. Dos modalidades de almacenamiento, no dos réplicas sincronizadas

| Modalidad | Configuración/almacenamiento | Alcance |
|---|---|---|
| Pública en Render | `DATABASE_URL` privada a PostgreSQL; TLS verificado según configuración | Persistencia fuera del disco efímero. Render exige esa variable; si PostgreSQL falla, el servidor no sustituye silenciosamente los datos por JSON. |
| Local | Sin `DATABASE_URL` en ese proceso, datos JSON privados y escritura atómica | Un proceso escritor en la instalación. Los participantes LAN utilizan el mismo servidor anfitrión. |
| Preferencias | localStorage/sessionStorage del navegador | Experiencia, público destinatario, accesibilidad y estado local. No son por sí solos una base compartida de interacciones. |

`GET /api/salud` informa `almacenamiento: postgres` o `json-local`. Puede comprobarse ese campo sin enseñar ninguna cadena de conexión. Cambiar de instalación no traslada las consultas; no hay sincronización nube–local. Un backup de solicitudes no es automáticamente un backup integral de PostgreSQL, perfiles y credenciales.

## 6. Privacidad, seguridad y simultaneidad

- No pedir DNI, diagnóstico, historia clínica ni imágenes de pacientes. Usar alias no personales y recursos de ensayo durante la exposición.
- Explorar y crear una consulta no requiere conectar Google. Sincronizar perfiles es opcional y requiere consentimiento; máximo siete perfiles guardados, hasta 30 días según configuración. **No equivale a máximo siete visitantes conectados.**
- Google verifica la cuenta, no el cargo ni la edad. Se requieren cliente emitido por el titular, variables privadas y comprobación real en el dominio público. No usar credenciales ficticias para simular producción.
- Contraseñas administrativas protegidas con scrypt; sesiones/tokens y permisos controlados en servidor; validación, escape de salida, CSP, límites por petición y restricciones de origen/archivos. Defensa básica, no garantía de invulnerabilidad ni pentest completo.
- Las consultas no piden identidad, pero no se promete anonimato absoluto: códigos y registros técnicos del alojamiento requieren cuidado.
- Hay pruebas automatizadas de siete clientes simultáneos y solicitudes reales en procesos aislados. **No son siete equipos físicos** ni una prueba ilimitada de carga. Las conexiones SSE pueden incluir pestañas; el contador no equivale a personas.
- OAuth tiene estado temporal en memoria; un reinicio durante el flujo puede exigir reintentar. Esta arquitectura no anuncia escalado multiinstancia validado.

## 7. Alternativa local y costo cero

Con dependencias y activos ya descargados, `npm start` sirve el portal y API en `0.0.0.0:3000`. En LAN, otros dispositivos abren `http://IP-REAL-DEL-ANFITRION:3000`; no su propio localhost. Requiere firewall privado configurado, misma red y ausencia de aislamiento entre clientes. No exponer el panel por un puerto público sin controles y HTTPS.

Para continuidad sin WAN, preparar el proceso local sin `DATABASE_URL` ni `RENDER=true`, sin modificar ni publicar secretos de producción. Mantener Wi-Fi/LAN activa; crear consulta local, responder en el panel local y recuperarla desde otro dispositivo. Google, páginas oficiales externas y cualquier proveedor remoto no funcionan sin Internet. Los activos locales y el orientador local no implican que todas las integraciones sean offline.

El código usa herramientas sin licencia de pago obligatoria. El equipo debe verificar las condiciones vigentes de los planes gratuitos de alojamiento/base de datos, su consumo y ausencia de facturación habilitada; no se certifican cuentas externas desde este documento ni se promete servicio gratuito permanente.

## 8. Verification & Validation y evidencias

**Verification:** pruebas de software y contratos: formularios, autorización, idempotencia, solicitudes/respuestas, persistencia, activos, seguridad básica y actualización del panel. **Validation:** utilidad y comprensión por beneficiarios reales; sigue pendiente como evaluación formal. La demo comprueba que un caso funciona con visitantes, no impacto clínico.

Comandos reproducibles:

```sh
npm test
npm run test:services
npm run test:security
npm run test:assets
npm run build
npm audit --audit-level=low
# PostgreSQL: solo con base desechable privada y configuración de la guía técnica.
npm run test:postgres
```

`test:postgres` requiere `VITARA_TEST_DATABASE_URL` de una base desechable; no apuntar a la base real. No proyectar valores privados. Los resultados exactos de esta revisión se anotan al terminar en `AUDITORIA-VITARA.md` y en el informe final, sin reutilizar una cifra antigua como si perteneciera al código nuevo.

Evidencias físicas pendientes si el equipo no las realiza: siete dispositivos, caída de WAN con LAN activa, reinicio del servicio público y persistencia remota, cuenta real Google, comprensión con beneficiarios y permisos/licencias de medios aportados. Antes de entregar, reconciliar esta documentación con lo que efectivamente se mostró.
