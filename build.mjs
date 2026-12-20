// يجمّع اللعبة في dist/game.js و dist/game.css حتى تعمل index.html بلا خادم،
// وينسخ الملفات القابلة للنشر إلى مجلد public (لـ GitHub Pages).
import * as esbuild from 'esbuild';
import fs from 'fs';

const serve = process.argv.includes('--serve');
const opts = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  outfile: 'dist/game.js',
  minify: !serve,
  sourcemap: serve,
  charset: 'utf8',
  target: ['es2020'],
  loader: { '.woff2': 'dataurl', '.woff': 'dataurl' },
  logLevel: 'info',
};

if (serve) {
  const ctx = await esbuild.context(opts);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: '.', port: 5173 });
  console.log('Dev server: http://localhost:' + port);
} else {
  await esbuild.build(opts);
  fs.rmSync('public', { recursive: true, force: true });
  fs.mkdirSync('public/dist', { recursive: true });
  for (const f of ['index.html', 'teacher.html', 'certificate.html']) fs.copyFileSync(f, 'public/' + f);
  for (const f of ['game.js', 'game.css']) fs.copyFileSync('dist/' + f, 'public/dist/' + f);
  fs.cpSync('assets', 'public/assets', { recursive: true });
  fs.writeFileSync('public/.nojekyll', '');
}
