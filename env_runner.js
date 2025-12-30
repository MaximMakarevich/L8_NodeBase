const event = process.env.npm_lifecycle_event;
let envFile = '.env';

if (event === 'build') envFile = '.env.production';
if (event === 'start') envFile = '.env.development';
if (event === 'deploy') envFile = '.env.domain';

require('dotenv').config({ path: envFile });

console.log(process.env.MODE);