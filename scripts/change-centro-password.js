#!/usr/bin/env node
/**
 * Cambia la contraseña del Centro de Estrategia SIN que la contraseña
 * quede escrita en ningún archivo. La contraseña solo vive en memoria
 * durante la ejecución; el script guarda el hash y el contenido cifrado.
 *
 * Uso:
 *   node scripts/change-centro-password.js
 *
 * O, para pruebas/CI (la contraseña quedaría en el historial del shell):
 *   node scripts/change-centro-password.js --file api/centro.js --old "..." --new "..."
 */
import fs from 'fs';
import crypto from 'crypto';

const args = process.argv.slice(2);
const arg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

const file = arg('--file') || 'api/centro.js';
const oldArg = arg('--old');
const newArg = arg('--new');

function askHidden(question) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    const stdin = process.stdin;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    let value = '';
    const onData = (char) => {
      if (char === '\n' || char === '\r' || char === '\u0004') {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener('data', onData);
        process.stdout.write('\n');
        resolve(value);
      } else if (char === '\u007f' || char === '\b') {
        value = value.slice(0, -1);
        process.stdout.write('\b \b');
      } else if (char === '\u0003') {
        process.stdout.write('\n');
        process.exit(130);
      } else {
        value += char;
        process.stdout.write('*');
      }
    };
    stdin.on('data', onData);
  });
}

function readConstants(source) {
  const pick = (re, label) => {
    const m = source.match(re);
    if (!m) throw new Error(`No encontré ${label} en ${file}`);
    return m[1];
  };
  return {
    user: pick(/const USER = '([^']*)'/, 'el usuario'),
    hash: pick(/const PASS_HASH = '([^']*)'/, 'el hash'),
    salt: Buffer.from(pick(/const SALT = Buffer\.from\('([^']*)'/, 'el salt'), 'base64'),
    iv: Buffer.from(pick(/const IV = Buffer\.from\('([^']*)'/, 'el IV'), 'base64'),
    tag: Buffer.from(pick(/const TAG = Buffer\.from\('([^']*)'/, 'el tag'), 'base64'),
    ct: Buffer.from(pick(/const CT = Buffer\.from\('([^']*)'/, 'el contenido'), 'base64'),
  };
}

function decrypt(pass, c) {
  const key = crypto.scryptSync(pass, c.salt, 32, { N: 16384, r: 8, p: 1 });
  const d = crypto.createDecipheriv('aes-256-gcm', key, c.iv);
  d.setAuthTag(c.tag);
  return Buffer.concat([d.update(c.ct), d.final()]);
}

function encrypt(pass, html) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.scryptSync(pass, salt, 32, { N: 16384, r: 8, p: 1 });
  const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(html, 'utf8'), c.final()]);
  const tag = c.getAuthTag();
  return {
    hash: crypto.createHash('sha256').update(pass).digest('hex'),
    saltB64: salt.toString('base64'),
    ivB64: iv.toString('base64'),
    tagB64: tag.toString('base64'),
    ctB64: ct.toString('base64'),
  };
}

(async () => {
  const source = fs.readFileSync(file, 'utf8');
  const current = readConstants(source);

  const oldPass = oldArg ?? (await askHidden('Contraseña actual: '));
  if (!oldPass) {
    console.error('No escribiste la contraseña actual.');
    process.exit(1);
  }

  let html;
  try {
    html = decrypt(oldPass, current).toString('utf8');
  } catch {
    console.error('La contraseña actual no es válida.');
    process.exit(1);
  }

  const newPass = newArg ?? (await askHidden('Nueva contraseña: '));
  const confirm = newArg ? newArg : await askHidden('Repite la nueva contraseña: ');

  if (newPass !== confirm) {
    console.error('Las contraseñas no coinciden. No se cambió nada.');
    process.exit(1);
  }
  if (newPass.length < 16) {
    console.error('Usa una nueva contraseña de al menos 16 caracteres. No se cambió nada.');
    process.exit(1);
  }
  if (newPass === oldPass) {
    console.error('La nueva contraseña debe ser distinta de la actual. No se cambió nada.');
    process.exit(1);
  }

  const enc = encrypt(newPass, html);
  const updated = source
    .replace(/const PASS_HASH = '[^']*'/, `const PASS_HASH = '${enc.hash}'`)
    .replace(/const SALT = Buffer\.from\('[^']*'/, `const SALT = Buffer.from('${enc.saltB64}'`)
    .replace(/const IV = Buffer\.from\('[^']*'/, `const IV = Buffer.from('${enc.ivB64}'`)
    .replace(/const TAG = Buffer\.from\('[^']*'/, `const TAG = Buffer.from('${enc.tagB64}'`)
    .replace(/const CT = Buffer\.from\('[^']*'/, `const CT = Buffer.from('${enc.ctB64}'`);

  fs.writeFileSync(file, updated);
  console.log('Listo. El archivo se actualizó con el hash y el contenido cifrado nuevos.');
  console.log('La contraseña nueva NO se guardó en ningún archivo.');
  console.log('');
  console.log('Ahora despliega:');
  console.log('  git add api/centro.js && git commit -m "chore: cambiar contraseña del Centro" && git push');
  console.log('  (o: vercel --prod)');
  console.log('');
  console.log('El usuario sigue siendo: ' + current.user);
})().catch((e) => {
  console.error('Error:', e.message);
  process.exit(1);
});
