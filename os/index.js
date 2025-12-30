const os = require('os');
require('dotenv').config();

function getOSInfo() {
    console.log(os.platform());
    console.log(os.freemem());
    console.log(os.homedir());
    console.log(os.hostname());
    console.log(os.networkInterfaces());
}

function checkMemory() {
    const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
    console.log(freeMemGB > 4);
}

function runIfAdmin() {
    const mode = process.env.MODE;
    if (mode === 'admin' || mode === 'user') {
        getOSInfo();
    } else {
        console.log('Access denied');
    }
}

module.exports = { getOSInfo, checkMemory, runIfAdmin };

if (require.main === module) {
    runIfAdmin();
    checkMemory();
}