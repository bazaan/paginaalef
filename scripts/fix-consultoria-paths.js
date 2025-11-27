/*
 Post-proceso para hacer que dist/consultoria sea autocontenida.
 - Copia dist/assets y dist/images a dist/consultoria/
 - Reescribe rutas absolutas "/assets/" y "/images/" a rutas relativas "./assets/" y "./images/" en
   dist/consultoria/index.html y en el bundle consultoria-*.js
*/

import fs from 'fs';
import path from 'path';

const root = path.resolve(process.cwd());
const distDir = path.join(root, 'dist');
const consultoriaDir = path.join(distDir, 'consultoria');
const srcConsultoriaDir = path.join(root, 'consultoria');

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function rewriteFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const original = fs.readFileSync(filePath, 'utf8');
  const rewritten = original
    .replaceAll('"/assets/', '"./assets/')
    .replaceAll("'/assets/", "'./assets/")
    .replaceAll('"/images/', '"./images/')
    .replaceAll("'/images/", "'./images/");

  if (rewritten !== original) {
    fs.writeFileSync(filePath, rewritten, 'utf8');
  }
}

function run() {
  if (!fs.existsSync(consultoriaDir)) {
    console.error('No existe dist/consultoria. Ejecuta el build antes.');
    process.exit(1);
  }

  // Copiar assets e images
  copyDir(path.join(distDir, 'assets'), path.join(consultoriaDir, 'assets'));
  copyDir(path.join(distDir, 'images'), path.join(consultoriaDir, 'images'));

  // Copiar imágenes que el bundle referencia sin prefijo (en raíz de consultoria)
  if (fs.existsSync(srcConsultoriaDir)) {
    const imageExt = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg']);
    for (const entry of fs.readdirSync(srcConsultoriaDir, { withFileTypes: true })) {
      if (entry.isFile() && imageExt.has(path.extname(entry.name).toLowerCase())) {
        const srcPath = path.join(srcConsultoriaDir, entry.name);
        const destPath = path.join(consultoriaDir, entry.name);
        try {
          fs.copyFileSync(srcPath, destPath);
        } catch {}
      }
    }
    // Copiar subcarpeta icons si existe
    const srcIcons = path.join(srcConsultoriaDir, 'icons');
    if (fs.existsSync(srcIcons)) {
      copyDir(srcIcons, path.join(consultoriaDir, 'icons'));
    }
  }

  // Reescribir index.html
  rewriteFile(path.join(consultoriaDir, 'index.html'));

  // Reescribir bundles consultoria-*.js en dist/assets y en dist/consultoria/assets
  const assetsDirs = [path.join(distDir, 'assets'), path.join(consultoriaDir, 'assets')];
  for (const dir of assetsDirs) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      if (/^consultoria-.*\.js$/.test(name)) {
        rewriteFile(path.join(dir, name));
      }
    }
  }

  console.log('Rutas de consultoria reescritas a relativas y assets copiados.');
}

run();


