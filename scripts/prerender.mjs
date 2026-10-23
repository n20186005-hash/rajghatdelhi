import {build} from 'esbuild';import {rm} from 'node:fs/promises';
const file='dist/prerender.mjs';await build({entryPoints:['scripts/prerender.tsx'],outfile:file,bundle:true,platform:'node',format:'esm',packages:'external',jsx:'automatic'});await import('../'+file);await rm(file);
