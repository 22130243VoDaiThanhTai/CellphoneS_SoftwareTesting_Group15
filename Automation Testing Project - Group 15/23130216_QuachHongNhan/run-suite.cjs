const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');

const root = __dirname;
const stamp = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})
  .format(new Date())
  .replace(/[^0-9]/g, '');

const runId = process.env.GROUP15_RUN_ID || `final-${stamp}-${process.pid}`;
const logs = path.resolve(
  root,
  '../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs',
  runId,
  'logs'
);
fs.mkdirSync(logs, { recursive: true });

const command = ['test', ...process.argv.slice(2)];
fs.writeFileSync(
  path.join(logs, 'command.json'),
  JSON.stringify(
    {
      command: ['npx', 'playwright', ...command],
      runId,
      startedAt: new Date().toISOString(),
      node: process.version,
    },
    null,
    2
  )
);

const trackedFiles = [
  'Build PC/BuildPC.spec.mjs',
  'Sforum/Sforum.spec.cjs',
  'Store Locator/StoreLocator.spec.cjs',
  'pages/build-pc.mjs',
  'support/fixtures.cjs',
  'support/site-guard.cjs',
  'support/summary-reporter.cjs',
  'test-data/data.json',
  'playwright.config.js',
  'package.json',
  'run-suite.cjs',
];

const hashes = {};
for (const file of trackedFiles) {
  const fullPath = path.join(root, file);
  if (fs.existsSync(fullPath)) {
    hashes[file] = crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
  }
}
fs.writeFileSync(path.join(logs, 'source-hashes.json'), JSON.stringify(hashes, null, 2));

console.log('Final run:', runId);
const stream = fs.createWriteStream(path.join(logs, 'console.log'));
const cliPath = path.join(root, 'node_modules/@playwright/test/cli.js');
const child = spawn(process.execPath, [cliPath, ...command], {
  cwd: root,
  env: { ...process.env, GROUP15_RUN_ID: runId },
  stdio: ['ignore', 'pipe', 'pipe'],
});

child.stdout.on('data', d => {
  process.stdout.write(d);
  stream.write(d);
});
child.stderr.on('data', d => {
  process.stderr.write(d);
  stream.write(d);
});
child.on('error', e => {
  console.error(e);
  stream.end(String(e));
  process.exitCode = 1;
});
child.on('close', code => {
  stream.end();
  fs.writeFileSync(
    path.join(logs, 'exit.json'),
    JSON.stringify({ code, endedAt: new Date().toISOString() }, null, 2)
  );
  process.exitCode = code === null ? 1 : code;
});
