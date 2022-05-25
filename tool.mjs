import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

export function checkout(directory) {
  const result = spawnSync('git', ['-C', directory, 'status', '--porcelain=v1', '--branch'], { encoding: 'utf8' });
  if (result.error) throw result.error;
  return result.status === 0 ? result.stdout.trimEnd() : '';
}

export function summarize(text) {
  const [heading, ...paths] = text.split(/\r?\n/);
  return { branch: heading.startsWith('## ') ? heading.slice(3) : null, changes: paths.filter(Boolean).length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(summarize(checkout(process.argv[2] || process.cwd())), null, 2));
}
