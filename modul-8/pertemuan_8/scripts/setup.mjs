import { existsSync, copyFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

const [major] = process.versions.node.split('.').map(Number);
if (major < 20) {
  console.error(`Node.js 20+ is required. Current version: ${process.versions.node}`);
  process.exit(1);
}

if (!existsSync(resolve(root, 'node_modules'))) {
  console.error('node_modules is not installed.');
  console.error('Run: npm install');
  process.exit(1);
}

const envPath = resolve(root, '.env');
const examplePath = resolve(root, '.env.example');

if (!existsSync(envPath)) {
  if (!existsSync(examplePath)) {
    console.error('.env.example is missing. Cannot create .env automatically.');
    process.exit(1);
  }
  copyFileSync(examplePath, envPath);
  console.log('Created .env from .env.example');
} else {
  console.log('.env already exists (not overwritten)');
}

const envContent = readFileSync(envPath, 'utf8');
const databaseUrlMatch = envContent.match(/^DATABASE_URL=(.+)$/m);
const rawDatabaseUrl = databaseUrlMatch?.[1]?.trim() ?? '';
const databaseUrl = rawDatabaseUrl.replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');

let connectionSummary = 'DATABASE_URL is not set';
if (databaseUrl) {
  try {
    const url = new URL(databaseUrl);
    const user = decodeURIComponent(url.username || 'root');
    const password = url.password ? '***' : '(empty)';
    const host = url.hostname || '127.0.0.1';
    const port = url.port || '3306';
    const database = url.pathname.replace(/^\//, '') || '(not set)';
    connectionSummary = `user=${user}, password=${password}, host=${host}, port=${port}, database=${database}`;
  } catch {
    connectionSummary = databaseUrl;
  }
}
console.log(`MySQL connection: ${connectionSummary}`);

try {
  const mariadb = await import('mariadb');
  const url = new URL(databaseUrl);
  const user = decodeURIComponent(url.username || 'root');
  const password = decodeURIComponent(url.password || '');
  const host = url.hostname || '127.0.0.1';
  const port = url.port ? Number(url.port) : 3306;
  const database = url.pathname.replace(/^\//, '');

  const connection = await mariadb.default.createConnection({ host, port, user, password });
  if (database) {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database.replace(/`/g, '')}\``);
    console.log(`Database '${database}' is ready (created if missing).`);
  }
  await connection.end();
} catch (error) {
  console.log('Could not auto-create the database (MySQL may be stopped or credentials differ).');
  console.log('Open Laragon, start MySQL, then create the database manually if needed.');
  if (error?.message) console.log(`Detail: ${error.message}`);
}

console.log('');
console.log('Next steps:');
console.log('  1. Start Laragon (MySQL must be running).');
console.log('  2. npm run db:init          (create tables from the Prisma contract)');
console.log('  3. npm run db:status        (optional, check migration state)');
console.log('  4. npm run dev              (start Next.js on http://localhost:3000)');
console.log('');
console.log('If MySQL uses a different port/password, edit .env and re-run npm run setup.');