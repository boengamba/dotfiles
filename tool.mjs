import { spawnSync } from 'node:child_process';

export function checkout(directory) {
  const result = spawnSync('git', ['-C', directory, 'status', '--porcelain=v1', '--branch'], { encoding: 'utf8' });
  if (result.error) throw result.error;
  return result.status === 0 ? result.stdout.trimEnd() : '';
}

