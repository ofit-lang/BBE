// BBE example: local diagnostics for the project's development environment.
import os from 'node:os';
import { pathToFileURL } from 'node:url';

export function describeWorkspace(runtime=os, versions=process.versions) {
  return {
    platform: runtime.platform(),
    architecture: runtime.arch(),
    node: versions.node,
    logicalCpus: runtime.cpus().length,
    totalMemoryMiB: Math.round(runtime.totalmem() / 1024 / 1024)
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(describeWorkspace(), null, 2));
}
