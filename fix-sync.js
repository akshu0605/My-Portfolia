const fs = require('fs');
const path = require('path');

function walkSync(dir, filelist = []) {
    const list = fs.readdirSync(dir);
    for (const file of list) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            filelist = walkSync(filePath, filelist);
        } else {
            filelist.push(filePath);
        }
    }
    return filelist;
}

const files = walkSync('./src/components');
let updatedCount = 0;

for (const file of files) {
    if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        const content = fs.readFileSync(file, 'utf8');
        // Regex logic: Find "from 'anything@version'", replace with "from 'anything'"
        // This targets both single quotes and double quotes, and matches the @version suffix pattern
        const newContent = content.replace(/(from\s+['"])([^'"]+?)@[0-9\.\-a-zA-Z]+(['"])/g, '$1$2$3');

        if (content !== newContent) {
            fs.writeFileSync(file, newContent, 'utf8');
            console.log(`Updated: ${file}`);
            updatedCount++;
        }
    }
}

console.log(`Finished. Updated ${updatedCount} files.`);
process.exit(0);
