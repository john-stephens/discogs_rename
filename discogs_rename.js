const path = require('path');

process.loadEnvFile(path.join(__dirname, '.env'));

const { argv } = require('./src/args');
const { main } = require('./src/main');

main(argv);
