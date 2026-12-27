// Gera a prévia e envia para a branch gh-pages, que o GitHub Pages publica.
// A branch guarda só a última versão gerada; por isso o envio substitui a anterior.
import { execSync } from 'node:child_process';
import { rmSync, writeFileSync } from 'node:fs';

const pasta = 'dist-previa';
const url = 'https://origungroup.github.io/qea-engenharia-site';
const ler = (c) => execSync(c, { encoding: 'utf8' }).trim();
const rodar = (c, cwd) => execSync(c, { stdio: 'inherit', cwd, env: { ...process.env, PUBLIC_URL: url } });

const repo = ler('git remote get-url origin');
const nome = ler('git config user.name');
const email = ler('git config user.email');

rmSync(pasta, { recursive: true, force: true });
rodar(`npx astro build --outDir ${pasta}`);
writeFileSync(`${pasta}/.nojekyll`, '');
if (process.argv.includes('--so-gerar')) process.exit();

rodar('git init -q -b gh-pages', pasta);
rodar('git add -A', pasta);
rodar(`git -c user.name="${nome}" -c user.email="${email}" commit -q -m "Prévia do site"`, pasta);
rodar(`git push --force "${repo}" gh-pages`, pasta);
console.log(`\nPrévia enviada: ${url}/`);
