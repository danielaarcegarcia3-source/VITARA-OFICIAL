/** Importa un cliente WEB emitido por Google; no crea ni simula credenciales. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export function parseGoogleClient(text, origin) {
  const web = JSON.parse(text).web;
  if (!web || !/^\d+-[a-z\d_-]+\.apps\.googleusercontent\.com$/i.test(web.client_id || '') || typeof web.client_secret !== 'string' || web.client_secret.length < 10 || /[\r\n"\\]/.test(web.client_secret)) throw new Error('Necesitas el JSON de un cliente OAuth web auténtico de Google Cloud.');
  const url = new URL(origin);
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash || !(url.protocol === 'https:' || (url.protocol === 'http:' && ['localhost','127.0.0.1'].includes(url.hostname)))) throw new Error('Usa el origen HTTPS del portal (sin ruta), o localhost para desarrollo.');
  const callback = url.origin + '/api/google/callback';
  if (!web.redirect_uris?.includes(callback)) throw new Error('El JSON de Google no incluye el callback exacto de este dominio. Añádelo al cliente en Google Cloud y descarga de nuevo el archivo.');
  return { GOOGLE_CLIENT_ID:web.client_id, GOOGLE_CLIENT_SECRET:web.client_secret, GOOGLE_REDIRECT_URI:callback };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [file, origin] = process.argv.slice(2);
    if (!file || !origin) throw new Error('Uso: npm run configure:google -- /ruta/privada/cliente-web.json https://tu-dominio');
    const vars = parseGoogleClient(fs.readFileSync(file, 'utf8'), origin);
    const target = new URL('../.env.local', import.meta.url);
    // No sobrescribir otras variables privadas ni imprimir valores.
    fs.writeFileSync(target, Object.entries(vars).map(([k,v]) => `${k}="${v}"`).join('\n') + '\n', { mode:0o600, flag:'wx' });
    console.log('Configuración privada guardada en .env.local (excluida de Git). Inicia localmente con npm run start:local. Para Render, introduce las tres variables en Environment, no publiques este archivo. Todavía debes probar una cuenta real.');
  } catch (error) {
    // Los fallos de JSON nunca deben imprimir el contenido ni el secreto.
    console.error(error.code === 'EEXIST' ? '.env.local ya existe: no se ha sobrescrito. Revisa su configuración en privado.' : error instanceof SyntaxError ? 'El archivo no contiene JSON válido. No se ha guardado nada.' : ['ENOENT','EACCES'].includes(error.code) ? 'No se pudo leer/escribir el archivo privado. Revisa ruta y permisos.' : error.message);
    process.exitCode = 1;
  }
}
