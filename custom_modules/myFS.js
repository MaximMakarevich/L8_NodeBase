const fs = require('fs');
const path = require('path');

const writeFileAsync = (path, data) => fs.promises.writeFile(path, data);
const readFileAsync = (path) => fs.promises.readFile(path, 'utf8');
const updateFileAsync = (path, data) => fs.promises.writeFile(path, data);
const deleteFileAsync = (filePath) => fs.promises.unlink(filePath);

const removeNoiseAsync = async (filePath) => {
    try {
        const data = await readFileAsync(filePath);
        const cleanData = data.replace(/[0-9]/g, '').toLowerCase();
        await writeFileAsync(filePath, cleanData);
    } catch (e) {
        console.error(e);
    }
};

const copyFileAsync = (src, dest) => fs.promises.copyFile(src, dest);
const createDirAsync = (dirPath) => fs.promises.mkdir(dirPath, { recursive: true });
const removeDirAsync = (dirPath) => fs.promises.rm(dirPath, { recursive: true, force: true });

const listFilesAsync = async (dir, fileList = []) => {
    const files = await fs.promises.readdir(dir, { withFileTypes: true });
    for (const file of files) {
        const res = path.resolve(dir, file.name);
        if (file.name === 'node_modules' || file.name === '.git') continue;
        
        if (file.isDirectory()) {
            await listFilesAsync(res, fileList);
        } else {
            fileList.push(res);
        }
    }
    return fileList;
};

module.exports = {
    writeFileAsync, 
    readFileAsync, 
    updateFileAsync, 
    deleteFileAsync,
    removeNoiseAsync, 
    copyFileAsync, 
    createDirAsync, 
    removeDirAsync, 
    listFilesAsync
};