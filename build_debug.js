import { exec } from 'child_process';
import fs from 'fs';

console.log('Starting build...');
exec('npm run build', (error, stdout, stderr) => {
    console.log('Build finished.');
    const log = `Error: ${error}\nStdout: ${stdout}\nStderr: ${stderr}`;
    fs.writeFileSync('build_debug.txt', log);
});
