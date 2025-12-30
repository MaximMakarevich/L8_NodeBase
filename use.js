const path = require('path');
const myFS = require('./custom_modules/myFS');
const sortStrings = require('./custom_modules/stringSorter');
const loadData = require('./custom_modules/dataLoader');

async function main() {
    const { data: users, error } = await loadData();
    if (error) return console.error(error);

    const names = users.map(u => u.name);
    
    const sortedNames = sortStrings(names);

    const usersDir = path.join(__dirname, 'users');
    const namesFile = path.join(usersDir, 'names.txt');
    const emailsFile = path.join(usersDir, 'emails.txt');

    await myFS.createDirAsync(usersDir);
    await myFS.writeFileAsync(namesFile, sortedNames.join('\n'));
    
    const emails = users.map(u => u.email).join('\n');
    await myFS.writeFileAsync(emailsFile, emails);
}

main();