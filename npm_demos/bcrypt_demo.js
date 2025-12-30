const bcrypt = require('bcrypt');

const passwords = Array(13).fill('password123');
const saltRounds = 10;

async function encryptPasswords() {
    console.time('Encryption Time');
    
    const promises = passwords.map(async (pw, index) => {
        const start = Date.now();
        await bcrypt.hash(pw, saltRounds);
        console.log(Date.now() - start);
    });

    await Promise.all(promises);
    console.timeEnd('Encryption Time');
}

encryptPasswords();