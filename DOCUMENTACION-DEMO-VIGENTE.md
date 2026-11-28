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
| Optimización de rutas de distribución | **No hay optimizador de rutas.** Se retiró la calculadora semanal; hay gestiones personales locales y consultas al operador | Despachos, cálculo de recorridos, compras o traslados automáticos |
| Análisis de necesidades comunitarias | Indicadores del reporte y solicitudes recibidas, sin inferir representatividad de una muestra de ensayo | Prevalencia real o cobertura poblacional derivada de siete visitantes |
| Notificaciones centralizadas | Avisos locales y actualizaciones SSE del sistema | Alertas epidemiológicas oficiales actualizadas automáticamente |
| Modelos creados en Blender | Se usan GLB originales de terceros con autoría/licencias indicadas en CREDITOS.txt y la interfaz | Atribuir al equipo autoría de modelos descargados o decir que fueron validados clínicamente |

## 3. Mi próxima gestión — del canal al seguimiento personal

Se eliminó la calculadora «¿Alcanza para esta semana?» y su módulo `abastecimiento.js`. No hay cálculo de existencias ni reposición. La nueva herramienta `gestion-personal.js` está en Inicio para las tres experiencias, después de la guía de áreas:

1. Elegir una gestión sin texto clínico libre: orientación en salud, afiliación SIS, derechos en salud o seguimiento de un recurso.
2. Abrir el canal correspondiente: marcador 113, portal oficial SIS o Solicitudes VITARA. Abrir un canal **no confirma contacto ni atención**.
3. Elegir fecha/hora futura y guardar explícitamente en ese navegador; máximo ocho gestiones, sin duplicar tipo/fecha.
4. Descargar un recordatorio `.ics` e importarlo en el calendario elegido. Fecha/hora local flotante, duración de recordatorio 15 minutos y propuesta de aviso 15 minutos antes; el calendario decide si aplica el aviso. **No es una cita médica, no envía notificaciones desde VITARA ni mensajes a instituciones.**
5. Marcar manualmente Pendiente / Ya contacté-sigo esperando / Resuelto por mí, o borrar. No son estados certificados por un servicio.

Solo se guarda tipo, fecha, identificador aleatorio y estado bajo `vitara.personal.actions.v1`. No se solicitan nombres, síntomas, medicación, documentos ni datos de citas. Es almacenamiento del navegador compartido con quien use ese perfil; no se asocia a Google ni se sincroniza. Borrado individual o mediante Privacidad; borrar aquí no elimina copias ya importadas al calendario. Fallos de almacenamiento se muestran sin fingir guardado.

Esto es seguimiento administrativo personal, no triaje ni recordatorio terapéutico. En una emergencia no completar el formulario: buscar atención y usar 106 según cobertura. Los beneficios de reducir olvidos o facilitar gestiones son hipótesis a validar, no impacto medido.

### ADN y catálogo

Las seis fichas del modelo relacionan cada componente con su función molecular y con genética/salud: complementariedad, transcripción, regulación, variantes, diferencia ADN/ARN y reparación. Se retiraron desvíos a stock, compras y búsqueda de medicamentos; el enlace de lectura lleva al glosario NHGRI. El GLB, sus componentes y controles se conservan. Fuente: https://www.genome.gov/es/genetics-glossary.

La galería pasa de cuatro a ocho tipos de dispositivos. Nuevos: pulsioxímetro, electrocardiógrafo, autoclave y concentrador de oxígeno. Ocho referencias de fabricantes en total; los cuatro añadidos son Nonin, GE HealthCare, Tuttnauer y CAIRE. Las imágenes son ilustraciones IA genéricas y no corresponden a productos comerciales. Véase `assets/devices/README.md` para fuentes y alcance; no se verificó representación ni stock en Perú.

Se mantiene retirado «Tu ruta». Los históricos `vitara.tasks.*` no se usan: las gestiones nuevas se crean explícitamente por la persona y no son una lista de navegación ni un puntaje de salud.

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

## Entrevista profesional y evidencia cualitativa

**Fuentes y método → Escuchar también es construir** incorpora el video y el logo de Socios En Salud aportados por el propietario a GitHub, con acceso desde Inicio. El video dura aproximadamente 1 min 54 s y mantiene sus bytes y audio originales. El logo se usa solo como identificación contextual, no como patrocinador.

La entrevista complementa la exploración del problema; no se presenta como prueba de eficacia, validación formal con usuarios o aval institucional. No se inventan citas, nombre/cargo, fecha de grabación o conclusiones no verificadas. Las preguntas preparatorias de `ENTREVISTA-SOCIOS-EN-SALUD.md` no constituyen una transcripción de lo grabado.

Reproducción voluntaria con controles, pausa al salir y sin servicios de video de terceros. Hay enlace directo alternativo y mensaje de error. El archivo se incluye en la instalación local preparada; subtítulos y transcripción revisados siguen pendientes. Procedencia y permisos a conservar por el equipo: `assets/entrevista/README.md`.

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
