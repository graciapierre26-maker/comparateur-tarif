import {spawnSync} from 'node:child_process';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
const run=spawnSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit',env:{...process.env,SUPABASE_URL:'https://security-check.supabase.co',SUPABASE_ANON_KEY:'public-anon-test'}});if(run.status!==0)process.exit(run.status||1);
const walk=d=>readdirSync(d).flatMap(n=>{const p=join(d,n);return statSync(p).isDirectory()?walk(p):[p]});const files=walk('dist'),content=files.map(f=>readFileSync(f,'utf8')).join('\n');
const failures=[];if(content.includes('D8131/E5'))failures.push('Le catalogue tarifaire est présent dans le build sécurisé');if(content.includes('SUPABASE_SERVICE_ROLE_KEY='))failures.push('Une clé service_role semble intégrée au build');if(!content.includes('security-check.supabase.co'))failures.push('La configuration publique Supabase manque');if(failures.length){console.error(failures.join('\n'));process.exit(1)}console.log('Security build check passed: catalogue absent, aucun secret service_role.');
